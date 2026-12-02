(function () {
  "use strict";

  const {
    loadDatabase,
    normalizeText,
    getFavorites,
    isFavorite,
    toggleFavorite,
    formatDateTR,
    escapeHtml
  } = window.PsikiDB;

  const state = {
    db: null,
    searchQuery: "",
    activeCategory: "all",
    onlyFavorites: false,
    expanded: new Set()
  };

  const els = {
    topCountPill: document.getElementById("topCountPill"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryPills: document.getElementById("categoryPills"),
    favFilterBtn: document.getElementById("favFilterBtn"),
    favCountBadge: document.getElementById("favCountBadge"),
    resultsSummary: document.getElementById("resultsSummary"),
    drugGrid: document.getElementById("drugGrid"),
    equivalentsBox: document.getElementById("equivalentsBox"),
    printListBtn: document.getElementById("printListBtn"),
    footerMeta: document.getElementById("footerMeta"),
    noticeToggle: document.getElementById("noticeToggle"),
    noticeBody: document.getElementById("noticeBody"),
    noticeBanner: document.getElementById("noticeBanner"),
    printModal: document.getElementById("printModal"),
    printModalClose: document.getElementById("printModalClose"),
    printCancel: document.getElementById("printCancel"),
    printGo: document.getElementById("printGo"),
    printCount: document.getElementById("printCount"),
    printList: document.getElementById("printList"),
    printFilter: document.getElementById("printFilter"),
    printSheet: document.getElementById("printSheet"),
    suggestList: document.getElementById("suggestList")
  };

  function matchesQuery(drug, rawQuery) {
    const q = normalizeText(rawQuery.trim());
    if (!q) return true;

    const haystacks = [
      drug.ticariAd,
      drug.etkenMadde,
      drug.ruhsatSahibi,
      drug.farmakolojikGrup,
      drug.altIlacGrubu,
      drug.receteTuru,
      drug.atcKodu && drug.atcKodu.kod,
      ...(drug.digerTicariIsimler || []).map((item) => item.ad),
      ...((drug.kullanimAlanlari && drug.kullanimAlanlari.maddeler) || []).map((m) => m.ad)
    ];

    return haystacks.some((text) => normalizeText(text).includes(q));
  }

  function getFilteredDrugs() {
    if (!state.db) return [];
    const favs = getFavorites();

    return state.db.ilaclar.filter((drug) => {
      if (state.activeCategory !== "all" && drug.kategoriId !== state.activeCategory) {
        return false;
      }
      if (state.onlyFavorites && !favs.includes(drug.id)) {
        return false;
      }
      return matchesQuery(drug, state.searchQuery);
    });
  }

  function renderCategoryPills() {
    const categories = state.db.kategoriler || [];
    const drugs = state.db.ilaclar || [];

    const pills = [
      { id: "all", ad: "Tüm Kategoriler", count: drugs.length },
      ...categories.map((cat) => ({
        id: cat.id,
        ad: cat.ad,
        count: drugs.filter((d) => d.kategoriId === cat.id).length
      }))
    ];

    els.categoryPills.innerHTML = pills
      .map(
        (pill) => `
          <button
            type="button"
            class="cat-pill ${state.activeCategory === pill.id ? "active" : ""}"
            data-category="${escapeHtml(pill.id)}"
          >
            <span>${escapeHtml(pill.ad)}</span>
            <span class="cat-count">${pill.count}</span>
          </button>
        `
      )
      .join("");
  }

  function renderFavoritesButton() {
    const favs = getFavorites();
    els.favCountBadge.textContent = String(favs.length);
    els.favFilterBtn.classList.toggle("active", state.onlyFavorites);
    els.favFilterBtn.setAttribute("aria-pressed", String(state.onlyFavorites));
  }

  function cardHtml(drug, opts) {
    const open = Boolean(opts && opts.open);
      const fav = isFavorite(drug.id);
      const otherBrands = (drug.digerTicariIsimler || []).map((b) => b.ad).join(", ");
      const unitDoses = ((drug.dozSecenekleri && drug.dozSecenekleri.mevcutBirimDozlar) || [])
        .map((d) => d.etiket)
        .join(" • ");
      const hasMarketNote = Boolean(drug.piyasaDurumuNotu);
      const oz = drug.ozetBilgi;
      const doseHtml = oz
        ? `
          <div class="card-dose">
            <div class="dose-row">
              <span class="dose-label">Yetişkin maks. günlük doz</span>
              <span class="dose-value">${escapeHtml(oz.yetiskinMaksDoz)}</span>
            </div>
            <div class="dose-row">
              <span class="dose-label">Çocuk maks. günlük doz</span>
              <span class="dose-value">${escapeHtml(oz.cocukMaksDoz)}</span>
            </div>
            <div class="dose-row">
              <span class="dose-label">Gün içinde ne zaman?</span>
              <span class="dose-value">${escapeHtml(oz.kullanimSaati)}</span>
            </div>
            <div class="dose-row dose-row--se">
              <span class="dose-label">En sık yan etki</span>
              <span class="dose-value">${(oz.enSikYanEtkiler || []).map((x) => `<span class="se-chip">${escapeHtml(x)}</span>`).join("")}</span>
            </div>
            <p class="dose-note">TİTCK KÜB/KT özetidir; tedavi önerisi değildir.</p>
          </div>
        `
        : "";

      return `
        <article class="drug-card ${open ? "is-open" : ""}" data-card-id="${escapeHtml(drug.id)}">
          <div class="drug-card-top">
            <button
              type="button"
              class="card-toggle"
              data-toggle-id="${escapeHtml(drug.id)}"
              aria-expanded="${open}"
              aria-controls="body-${escapeHtml(drug.id)}"
            >
              <span class="card-toggle-text">
                <span class="drug-title">${escapeHtml(drug.ticariAd)}</span>
                <span class="drug-substance">${escapeHtml(drug.etkenMadde.replace(/\s*\(.*?\)/g, ""))}</span>
              </span>
              <svg class="card-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <button
              type="button"
              class="icon-fav-btn ${fav ? "is-favorite" : ""}"
              data-fav-id="${escapeHtml(drug.id)}"
              title="${fav ? "Favorilerden çıkar" : "Favorilere ekle"}"
              aria-label="${fav ? "Favorilerden çıkar" : "Favorilere ekle"}"
              aria-pressed="${fav}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${fav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </button>
          </div>

          <div class="card-body" id="body-${escapeHtml(drug.id)}" ${open ? "" : "hidden"}>
          <p class="drug-company">${escapeHtml(drug.ruhsatSahibi)}</p>

          <div class="badge-row">
            <span class="badge badge-navy">ATC: ${escapeHtml(drug.atcKodu.kod)}</span>
            <span class="badge badge-blue">${escapeHtml(drug.farmakolojikGrup)}</span>
            <span class="badge badge-blue">${escapeHtml(drug.altIlacGrubu)}</span>
            <span class="badge badge-verified">Kaynak: TİTCK KÜB/KT • WHO ATC • PubMed • DailyMed</span>
            ${hasMarketNote ? '<span class="badge badge-danger">Piyasa / Tedarik Uyarısı</span>' : ""}
          </div>

          <div class="card-specs">
            <div class="card-spec-item">
              <strong>Form &amp; Birim Doz:</strong> ${escapeHtml(drug.farmasotikForm.ozet)} (${escapeHtml(unitDoses)})
            </div>
            <div class="card-spec-item">
              <strong>Kullanım Alanları:</strong> ${escapeHtml((drug.kullanimAlanlari.maddeler || []).map((m) => m.ad).join(" • "))}
            </div>
            <div class="card-spec-item">
              <strong>Reçete:</strong> ${escapeHtml(drug.receteTuru)}
            </div>
          </div>

          ${doseHtml}

          <div class="card-equivalents">
            <strong>Aynı etken maddeli diğer ticari isimler:</strong> ${escapeHtml(otherBrands || "Ayrı marka kaydı yok / tek orijinal ürün")}
          </div>

          <div class="card-footer">
            <a class="btn btn-primary" href="ilac.html?id=${encodeURIComponent(drug.id)}">
              Detay Sayfasını Aç &rarr;
            </a>
          </div>
          </div>
        </article>
      `;
  }

  function renderCards() {
    const filtered = getFilteredDrugs();
    const total = state.db.ilaclar.length;

    els.resultsSummary.innerHTML = `
      <span>Gösterilen kayıt: <strong>${filtered.length}</strong> / ${total} toplam ticari kayıt</span>
    `;

    if (filtered.length === 0) {
      let messageTitle = "Eşleşen ilaç kaydı bulunamadı";
      let messageBody = "Arama terimini veya kategori filtresini değiştirerek yeniden deneyebilirsiniz.";

      if (state.onlyFavorites && getFavorites().length === 0) {
        messageTitle = "Henüz favorilere eklenmiş bir ilaç yok";
        messageBody = "İlaç kartlarındaki veya detay sayfasındaki yıldız butonunu kullanarak sık kullandığınız ilaçları favorilerinize ekleyebilirsiniz.";
      }

      els.drugGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>${escapeHtml(messageTitle)}</h3>
          <p>${escapeHtml(messageBody)}</p>
        </div>
      `;
      return;
    }

    els.drugGrid.innerHTML = filtered
      .map((drug) => cardHtml(drug, { open: state.expanded.has(drug.id) }))
      .join("");
  }

  function renderEquivalentsBox() {
    const groups = state.db.etkenMaddeGruplari || {};
    const multiGroups = Object.keys(groups)
      .map((key) => groups[key])
      .filter((grp) => (grp.bilinenTurkiyePreperatlari || []).filter((p) => p.kayitId).length >= 2);

    if (!multiGroups.length) return;

    const rows = multiGroups
      .map((grp) => {
        const linkedHtml = grp.bilinenTurkiyePreperatlari
          .map((prep) =>
            prep.kayitId
              ? `<a class="badge badge-verified" style="margin: 2px 4px 2px 0;" href="ilac.html?id=${encodeURIComponent(prep.kayitId)}">${escapeHtml(prep.ticariAd)}</a>`
              : `<span class="badge badge-blue" style="margin: 2px 4px 2px 0;">${escapeHtml(prep.ticariAd)}</span>`
          )
          .join("");

        return `
          <tr>
            <td><strong>${escapeHtml(grp.etkenMaddeAd)}</strong><br><small style="color: var(--text-muted);">ATC: ${escapeHtml(grp.atcKodu)}</small></td>
            <td>${linkedHtml}</td>
          </tr>
        `;
      })
      .join("");

    els.equivalentsBox.innerHTML = `
      <div class="section-card-title">
        <span>Aynı Etken Maddeye Sahip İlişkili Ticari Kayıtlar (${multiGroups.length} Eşdeğer Grup)</span>
        <span class="badge badge-blue">Ayrı Kayıt Mimarisi</span>
      </div>
      <p style="margin: 0 0 12px; color: var(--text-secondary); font-size: 0.92rem;">
        Aynı etken maddeyi paylaşan ticari müstahzarlar kendi form, doz ve ruhsat bilgileriyle ayrı kayıtlar olarak tutulur ve etken madde üzerinden birbirine bağlanır.
      </p>
      <div class="table-responsive">
        <table class="clinical-table">
          <thead>
            <tr>
              <th>Etken Madde &amp; ATC</th>
              <th>İlişkili Ticari Kayıtlar (Yeşil rozetler tıklanabilir ayrı kayıtlardır)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ---------- Yazdır / PDF penceresi ---------- */
  const printState = { selected: new Set(), mode: "ozet", filter: "" };

  function updatePrintCount() {
    const n = printState.selected.size;
    els.printCount.textContent = `${n} ilaç seçildi`;
    els.printGo.disabled = n === 0;
  }

  function renderPrintList() {
    const q = normalizeText(printState.filter.trim());
    const rows = state.db.ilaclar.filter(
      (d) => !q || normalizeText(d.ticariAd).includes(q) || normalizeText(d.etkenMadde).includes(q)
    );
    els.printList.innerHTML = rows.length
      ? rows
          .map(
            (d) => `
              <label class="print-row">
                <input type="checkbox" data-print-id="${escapeHtml(d.id)}" ${printState.selected.has(d.id) ? "checked" : ""}>
                <span class="print-row-text">
                  <strong>${escapeHtml(d.ticariAd)}</strong>
                  <small>${escapeHtml(d.etkenMadde.replace(/\s*\(.*?\)/g, ""))}</small>
                </span>
              </label>`
          )
          .join("")
      : '<p class="print-empty">Eşleşen ilaç yok.</p>';
    updatePrintCount();
  }

  function openPrintModal() {
    // Başlangıç seçimi: açık kartlar; yoksa favoriler
    printState.selected = new Set(state.expanded);
    if (!printState.selected.size) getFavorites().forEach((id) => printState.selected.add(id));
    printState.filter = "";
    els.printFilter.value = "";
    els.printModal.hidden = false;
    document.body.classList.add("modal-open");
    renderPrintList();
    els.printModalClose.focus();
  }

  function closePrintModal() {
    els.printModal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function runPrint() {
    const ids = state.db.ilaclar.map((d) => d.id).filter((id) => printState.selected.has(id));
    if (!ids.length) return;

    if (printState.mode === "tam") {
      const url = "ilac.html?print=" + ids.map(encodeURIComponent).join(",");
      closePrintModal();
      const w = window.open(url, "_blank");
      if (!w) window.location.href = url;
      return;
    }

    const cards = ids
      .map((id) => state.db.ilaclar.find((d) => d.id === id))
      .map((d) => cardHtml(d, { open: true }).replace(/ id="body-[^"]*"/g, ""))
      .join("");
    els.printSheet.innerHTML = `
      <h1 class="print-sheet-title">Psikiyatrik İlaçlar Dijital El Kitabı — Özet Kartlar</h1>
      <p class="print-sheet-sub">${ids.length} ilaç • TİTCK KÜB/KT özetidir; tedavi önerisi değildir.</p>
      <div class="print-sheet-grid">${cards}</div>
    `;
    closePrintModal();
    document.body.classList.add("printing-summary");
    window.print();
  }

  /* ---------- Arama önerileri (otomatik tamamlama) ---------- */
  let suggestItems = [];
  let suggestActive = -1;

  function startsWithMatch(label, q) {
    return normalizeText(label).startsWith(q);
  }

  function buildSuggestions(rawQuery) {
    const q = normalizeText(rawQuery.trim());
    if (!q || !state.db) return [];
    const found = new Map(); // anahtar: normalize edilmiş etiket

    const add = (label, sub, drugId, rank, kind) => {
      const key = normalizeText(label);
      if (!label || found.has(key)) return;
      found.set(key, { label, sub, drugId, rank, kind });
    };

    const ownNames = state.db.ilaclar.map((d) => normalizeText(d.ticariAd));

    for (const drug of state.db.ilaclar) {
      if (startsWithMatch(drug.ticariAd, q)) add(drug.ticariAd, drug.etkenMadde, drug.id, 0, "ticari");

      for (const other of drug.digerTicariIsimler || []) {
        const name = (other.ad || "").replace(/\s*\(.*?\)\s*$/, "").trim();
        // "Depakin / Depakin Chrono" kaydı varken tekrar "Depakin" önerme
        const nn = normalizeText(name);
        if (ownNames.some((own) => own === nn || own.startsWith(nn + " "))) continue;
        if (startsWithMatch(name, q)) add(name, `${drug.etkenMadde} • ticari isim`, other.kayitId || drug.id, 0, "ticari");
      }

      if (startsWithMatch(drug.etkenMadde, q)) add(drug.etkenMadde, "Etken madde", drug.id, 1, "etken");
    }

    return Array.from(found.values())
      .sort((a, b) => a.rank - b.rank || a.label.localeCompare(b.label, "tr"))
      .slice(0, 8);
  }

  function hideSuggestions() {
    suggestItems = [];
    suggestActive = -1;
    els.suggestList.hidden = true;
    els.suggestList.innerHTML = "";
    els.searchInput.setAttribute("aria-expanded", "false");
  }

  function renderSuggestions() {
    suggestItems = buildSuggestions(state.searchQuery);
    suggestActive = -1;
    if (!suggestItems.length) {
      hideSuggestions();
      return;
    }
    els.suggestList.innerHTML = suggestItems
      .map(
        (it, i) => `
          <li role="option" id="sg-${i}" class="suggest-item" data-suggest-index="${i}">
            <span class="suggest-label">${escapeHtml(it.label)}</span>
            <span class="suggest-sub">${escapeHtml(it.sub)}</span>
          </li>`
      )
      .join("");
    els.suggestList.hidden = false;
    els.searchInput.setAttribute("aria-expanded", "true");
  }

  function setActiveSuggestion(idx) {
    const nodes = els.suggestList.querySelectorAll(".suggest-item");
    nodes.forEach((n) => n.classList.remove("active"));
    suggestActive = idx;
    if (idx >= 0 && nodes[idx]) {
      nodes[idx].classList.add("active");
      nodes[idx].scrollIntoView({ block: "nearest" });
      els.searchInput.setAttribute("aria-activedescendant", nodes[idx].id);
    } else {
      els.searchInput.removeAttribute("aria-activedescendant");
    }
  }

  function chooseSuggestion(idx) {
    const it = suggestItems[idx];
    if (!it) return;
    state.searchQuery = it.label;
    els.searchInput.value = it.label;
    els.clearSearchBtn.classList.add("visible");
    state.activeCategory = "all";
    state.onlyFavorites = false;
    hideSuggestions();
    renderCategoryPills();
    renderFavoritesButton();

    const results = getFilteredDrugs();
    if (it.kind === "ticari" && it.drugId) {
      state.expanded.add(it.drugId);
    } else if (results.length === 1) {
      state.expanded.add(results[0].id);
    }
    renderCards();

    // Telefonda klavye kapansın
    els.searchInput.blur();
    if (it.drugId) scrollCardIntoView(it.drugId, 320);
  }

  // Kart ekrana sığıyorsa ortala; sığmıyorsa kartın başlığından başlat
  function scrollCardIntoView(id, delay) {
    const run = () => {
      const card = els.drugGrid.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
      if (!card) return;
      const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      const rect = card.getBoundingClientRect();
      const top = window.scrollY + rect.top;
      const y = rect.height <= vh - 16 ? top - (vh - rect.height) / 2 : top - 8;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    };
    // klavyenin kapanıp ekran yüksekliğinin oturması için kısa bekleme
    window.requestAnimationFrame(() => window.setTimeout(run, delay || 0));
  }

  function toggleCard(id) {
    const card = els.drugGrid.querySelector(`[data-card-id="${CSS.escape(id)}"]`);
    if (!card) return;
    const willOpen = !state.expanded.has(id);
    if (willOpen) state.expanded.add(id);
    else state.expanded.delete(id);
    card.classList.toggle("is-open", willOpen);
    const body = card.querySelector(".card-body");
    if (body) body.hidden = !willOpen;
    const btn = card.querySelector("[data-toggle-id]");
    if (btn) btn.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) scrollCardIntoView(id, 60);
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      els.clearSearchBtn.classList.toggle("visible", state.searchQuery.length > 0);
      renderSuggestions();
      renderCards();
    });

    els.searchInput.addEventListener("keydown", (e) => {
      if (els.suggestList.hidden || !suggestItems.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveSuggestion((suggestActive + 1) % suggestItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveSuggestion((suggestActive - 1 + suggestItems.length) % suggestItems.length);
      } else if (e.key === "Enter" && suggestActive >= 0) {
        e.preventDefault();
        chooseSuggestion(suggestActive);
      } else if (e.key === "Escape") {
        hideSuggestions();
      }
    });

    els.searchInput.addEventListener("focus", () => {
      if (state.searchQuery.trim()) renderSuggestions();
    });

    // mousedown: input blur olmadan seçimi yakalar (mobilde dokunma dahil)
    els.suggestList.addEventListener("mousedown", (e) => {
      const li = e.target.closest("[data-suggest-index]");
      if (!li) return;
      e.preventDefault();
      chooseSuggestion(Number(li.getAttribute("data-suggest-index")));
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-input-wrap")) hideSuggestions();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.clearSearchBtn.classList.remove("visible");
      hideSuggestions();
      els.searchInput.focus();
      renderCards();
    });

    els.categoryPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.getAttribute("data-category");
      renderCategoryPills();
      renderCards();
    });

    els.favFilterBtn.addEventListener("click", () => {
      state.onlyFavorites = !state.onlyFavorites;
      renderFavoritesButton();
      renderCards();
    });

    els.drugGrid.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest("[data-toggle-id]");
      if (toggleBtn) {
        toggleCard(toggleBtn.getAttribute("data-toggle-id"));
        return;
      }
      const favBtn = e.target.closest("[data-fav-id]");
      if (!favBtn) return;
      const id = favBtn.getAttribute("data-fav-id");
      toggleFavorite(id);
      renderFavoritesButton();
      renderCards();
    });

    els.printListBtn.addEventListener("click", openPrintModal);
    els.printModalClose.addEventListener("click", closePrintModal);
    els.printCancel.addEventListener("click", closePrintModal);
    els.printModal.addEventListener("click", (e) => {
      if (e.target === els.printModal) closePrintModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.printModal.hidden) closePrintModal();
    });
    els.printGo.addEventListener("click", runPrint);
    els.printFilter.addEventListener("input", (e) => {
      printState.filter = e.target.value;
      renderPrintList();
    });
    els.printList.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-print-id]");
      if (!cb) return;
      const id = cb.getAttribute("data-print-id");
      if (cb.checked) printState.selected.add(id);
      else printState.selected.delete(id);
      updatePrintCount();
    });
    els.printModal.querySelectorAll('input[name="printMode"]').forEach((r) => {
      r.addEventListener("change", () => {
        printState.mode = r.value;
      });
    });
    els.printModal.querySelector("[data-print-quick]")?.parentElement.addEventListener("click", (e) => {
      const b = e.target.closest("[data-print-quick]");
      if (!b) return;
      const kind = b.getAttribute("data-print-quick");
      if (kind === "favs") printState.selected = new Set(getFavorites());
      if (kind === "listed") printState.selected = new Set(getFilteredDrugs().map((d) => d.id));
      if (kind === "none") printState.selected = new Set();
      renderPrintList();
    });
    window.addEventListener("afterprint", () => {
      document.body.classList.remove("printing-summary");
    });

    // Bilgi (i) düğmesi: açıklama metni yalnızca basınca görünür
    const toggleNotice = () => {
      const open = els.noticeBody.hidden;
      els.noticeBody.hidden = !open;
      els.noticeBanner.classList.toggle("is-open", open);
      els.noticeToggle.setAttribute("aria-expanded", String(open));
    };
    els.noticeToggle.addEventListener("click", toggleNotice);
    els.noticeBanner.querySelector("h2").addEventListener("click", toggleNotice);
  }

  async function init() {
    try {
      const { data } = await loadDatabase();
      state.db = data;

      if (els.topCountPill && data.meta) {
        els.topCountPill.textContent = `${data.kategoriler.length} Kategori • ${data.ilaclar.length} Kayıt • ${Object.keys(data.etkenMaddeGruplari || {}).length} Etken Madde`;
      }

      if (els.footerMeta && data.meta) {
        els.footerMeta.textContent = `${data.meta.projeAdi} • Sürüm ${data.meta.surum} • Son Güncelleme: ${formatDateTR(data.meta.sonGuncelleme)}`;
      }

      renderCategoryPills();
      renderFavoritesButton();
      renderCards();
      renderEquivalentsBox();
      bindEvents();
    } catch (err) {
      els.drugGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>Veri tabanı yüklenemedi</h3>
          <p><code>data/ilaclar.json</code> dosyasına erişilemedi (${escapeHtml(err.message)}).</p>
        </div>
      `;
    }
  }

  init();
})();
