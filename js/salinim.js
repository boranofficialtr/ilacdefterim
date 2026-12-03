(function () {
  "use strict";

  const SYSTEMS = window.SALINIM_SISTEMLERI || [];
  const esc = (v) =>
    (v ?? "")
      .toString()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  const norm = (v) =>
    (v || "")
      .toString()
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "");

  const state = { query: "", expanded: new Set() };

  const els = {
    grid: document.getElementById("sysGrid"),
    summary: document.getElementById("resultsSummary"),
    input: document.getElementById("searchInput"),
    clear: document.getElementById("clearSearchBtn"),
    list: document.getElementById("suggestList"),
    pill: document.getElementById("topCountPill"),
    noticeToggle: document.getElementById("noticeToggle"),
    noticeBody: document.getElementById("noticeBody"),
    noticeBanner: document.getElementById("noticeBanner")
  };

  /* ---------- Arama ---------- */
  function haystack(sys) {
    return [
      sys.ad,
      sys.kisaltma,
      sys.acilim,
      sys.ozet,
      ...(sys.ornekler || []).map((o) => o.ad)
    ]
      .map(norm)
      .join(" | ");
  }

  function filtered() {
    const q = norm(state.query.trim());
    return SYSTEMS.filter((s) => !q || haystack(s).includes(q));
  }

  /* ---------- Kartlar ---------- */
  function list(items) {
    return `<ul>${(items || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  }

  function cardHtml(sys) {
    const open = state.expanded.has(sys.id);
    return `
      <article class="drug-card ${open ? "is-open" : ""}" data-card-id="${esc(sys.id)}">
        <div class="drug-card-top">
          <button type="button" class="card-toggle" data-toggle-id="${esc(sys.id)}" aria-expanded="${open}" aria-controls="body-${esc(sys.id)}">
            <span class="card-toggle-text">
              <span class="drug-title">${esc(sys.ad)}</span>
              <span class="drug-substance">${esc(sys.kisaltma)}</span>
            </span>
            <svg class="card-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </button>
        </div>

        <div class="card-body" id="body-${esc(sys.id)}" ${open ? "" : "hidden"}>
          <p class="drug-company">${esc(sys.acilim)}</p>
          <p class="card-toggle-sub" style="margin:0;"><strong>${esc(sys.ozet)}</strong></p>

          <div class="sys-sections">
            <div class="sys-sec"><h3>Ne demek?</h3><p>${esc(sys.nedir)}</p></div>
            <div class="sys-sec"><h3>İlaç bunu nasıl yapıyor?</h3><p>${esc(sys.nasil)}</p></div>
            <div class="sys-sec"><h3>Ne sağlar?</h3>${list(sys.saglar)}</div>
            <div class="sys-sec sys-sec--warn"><h3>Dikkat edilecekler</h3>${list(sys.dikkat)}</div>
            <div class="sys-sec">
              <h3>Bu sistemi kullanan ilaçlar</h3>
              <div class="sys-examples">
                ${(sys.ornekler || [])
                  .map((o) => `<a class="badge badge-verified" href="ilac.html?id=${encodeURIComponent(o.id)}">${esc(o.ad)} &rarr;</a>`)
                  .join("")}
              </div>
            </div>
            <div class="sys-sec">
              <h3>Kaynaklar</h3>
              <ul class="sys-sources">
                ${(sys.kaynaklar || [])
                  .map((k) => `<li><a href="${esc(k.u)}" target="_blank" rel="noopener noreferrer">${esc(k.t)} &nearr;</a></li>`)
                  .join("")}
              </ul>
            </div>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const rows = filtered();
    els.summary.innerHTML = `<span>Gösterilen sistem: <strong>${rows.length}</strong> / ${SYSTEMS.length}</span>`;
    if (!rows.length) {
      els.grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>Eşleşen sistem bulunamadı</h3><p>Aramayı değiştirerek yeniden deneyebilirsiniz.</p></div>`;
      return;
    }
    els.grid.innerHTML = rows.map(cardHtml).join("");
  }

  /* ---------- Kaydırma: sığıyorsa ortala, sığmıyorsa başlıktan başlat ---------- */
  function scrollCardIntoView(id, delay) {
    const run = () => {
      const card = els.grid.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
      if (!card) return;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const rect = card.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const y = rect.height <= vh - 16 ? top - (vh - rect.height) / 2 : top - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    };
    window.requestAnimationFrame(() => window.setTimeout(run, delay || 0));
  }

  function toggleCard(id) {
    const card = els.grid.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
    if (!card) return;
    const willOpen = !state.expanded.has(id);
    if (willOpen) state.expanded.add(id);
    else state.expanded.delete(id);
    card.classList.toggle("is-open", willOpen);
    const body = card.querySelector(".card-body");
    if (body) body.hidden = !willOpen;
    card.querySelector("[data-toggle-id]").setAttribute("aria-expanded", String(willOpen));
    if (willOpen) scrollCardIntoView(id, 60);
  }

  /* ---------- Öneriler (otomatik tamamlama) ---------- */
  let items = [];
  let active = -1;

  function buildSuggestions(raw) {
    const q = norm(raw.trim());
    if (!q) return [];
    const found = new Map();
    const add = (label, sub, sysId, rank) => {
      const key = norm(label) + "|" + sysId;
      if (!found.has(key)) found.set(key, { label, sub, sysId, rank });
    };
    for (const s of SYSTEMS) {
      if (norm(s.ad).startsWith(q) || norm(s.kisaltma).split(/[\s/]+/).some((w) => w && w.startsWith(q))) {
        add(s.ad, s.kisaltma, s.id, 0);
      }
      for (const o of s.ornekler || []) {
        if (norm(o.ad).startsWith(q)) add(o.ad, s.ad, s.id, 1);
      }
    }
    return Array.from(found.values())
      .sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label, "tr"))
      .slice(0, 8);
  }

  function hide() {
    items = [];
    active = -1;
    els.list.hidden = true;
    els.list.innerHTML = "";
    els.input.setAttribute("aria-expanded", "false");
    els.input.removeAttribute("aria-activedescendant");
  }

  function showSuggestions() {
    items = buildSuggestions(state.query);
    active = -1;
    if (!items.length) return hide();
    els.list.innerHTML = items
      .map(
        (it, i) => `
        <li role="option" id="sg-${i}" class="suggest-item" data-suggest-index="${i}">
          <span class="suggest-label">${esc(it.label)}</span>
          <span class="suggest-sub">${esc(it.sub)}</span>
        </li>`
      )
      .join("");
    els.list.hidden = false;
    els.input.setAttribute("aria-expanded", "true");
  }

  function setActive(idx) {
    const nodes = els.list.querySelectorAll(".suggest-item");
    nodes.forEach((n) => n.classList.remove("active"));
    active = idx;
    if (idx >= 0 && nodes[idx]) {
      nodes[idx].classList.add("active");
      nodes[idx].scrollIntoView({ block: "nearest" });
      els.input.setAttribute("aria-activedescendant", nodes[idx].id);
    }
  }

  function choose(idx) {
    const it = items[idx];
    if (!it) return;
    state.query = it.label;
    els.input.value = it.label;
    els.clear.classList.add("visible");
    hide();
    state.expanded.add(it.sysId);
    render();
    els.input.blur(); // telefonda klavye kapansın
    scrollCardIntoView(it.sysId, 320);
  }

  /* ---------- Olaylar ---------- */
  els.input.addEventListener("input", (e) => {
    state.query = e.target.value;
    els.clear.classList.toggle("visible", state.query.length > 0);
    showSuggestions();
    render();
  });

  els.input.addEventListener("keydown", (e) => {
    if (els.list.hidden || !items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((active + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((active - 1 + items.length) % items.length);
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape") {
      hide();
    }
  });

  els.input.addEventListener("focus", () => {
    if (state.query.trim()) showSuggestions();
  });

  els.list.addEventListener("mousedown", (e) => {
    const li = e.target.closest("[data-suggest-index]");
    if (!li) return;
    e.preventDefault();
    choose(Number(li.getAttribute("data-suggest-index")));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-input-wrap")) hide();
  });

  els.clear.addEventListener("click", () => {
    state.query = "";
    els.input.value = "";
    els.clear.classList.remove("visible");
    hide();
    els.input.focus();
    render();
  });

  els.grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle-id]");
    if (btn) toggleCard(btn.getAttribute("data-toggle-id"));
  });

  const toggleNotice = () => {
    const open = els.noticeBody.hidden;
    els.noticeBody.hidden = !open;
    els.noticeBanner.classList.toggle("is-open", open);
    els.noticeToggle.setAttribute("aria-expanded", String(open));
  };
  els.noticeToggle.addEventListener("click", toggleNotice);
  els.noticeBanner.querySelector("h2").addEventListener("click", toggleNotice);

  els.pill.textContent = `${SYSTEMS.length} Sistem`;
  render();
})();
