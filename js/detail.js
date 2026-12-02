(function () {
  "use strict";

  const {
    loadDatabase,
    isFavorite,
    toggleFavorite,
    formatDateTR,
    escapeHtml
  } = window.PsikiDB;

  const root = document.getElementById("detailRoot");
  const printDetailBtn = document.getElementById("printDetailBtn");
  const favDetailBtn = document.getElementById("favDetailBtn");

  function getDrugIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
  }

  function updateFavoriteButton(drugId) {
    if (!favDetailBtn) return;
    const fav = isFavorite(drugId);
    favDetailBtn.classList.toggle("is-favorite", fav);
    favDetailBtn.setAttribute("aria-pressed", String(fav));
    favDetailBtn.innerHTML = `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="${fav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
      <span>${fav ? "Favorilerde Kayıtlı" : "Favorilere Ekle"}</span>
    `;
  }

  function renderSourceBox(src, defaultBadgeClass) {
    const status = src.dogrulanmaDurumu || "";
    let badgeClass = defaultBadgeClass || "badge-blue";
    if (status === "Doğrulandı") badgeClass = "badge-verified";
    else if (status.includes("Kısmi")) badgeClass = "badge-partial";
    else if (status.includes("Kapsam Dışı")) badgeClass = "badge-blue";

    const linkHtml = src.url
      ? `<p style="margin-top: 6px;"><a href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">Kaynağa Git &nearr;</a></p>`
      : "";

    return `
      <div class="source-box">
        <div style="display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
          <strong>${escapeHtml(src.baslik)}</strong>
          <span class="badge ${badgeClass}">${escapeHtml(status)}</span>
        </div>
        <p>${escapeHtml(src.tur)}${src.dogrulamaNotu ? " — " + escapeHtml(src.dogrulamaNotu) : ""}</p>
        ${linkHtml}
      </div>
    `;
  }

  function buildDrugDetailHtml(db, drug) {
    const groupInfo = db.etkenMaddeGruplari && db.etkenMaddeGruplari[drug.etkenMaddeId];
    const relatedRecords = (groupInfo && groupInfo.bilinenTurkiyePreperatlari) || [];

    const severityBadgeClass = (severity) => {
      const lower = (severity || "").toLowerCase();
      if (lower.includes("kontrendike") || lower.includes("kritik") || lower.includes("ciddi") || lower.includes("yüksek")) {
        return "badge-danger";
      }
      if (lower.includes("önemli") || lower.includes("orta")) {
        return "badge-partial";
      }
      return "badge-blue";
    };

    const marketBanner = drug.piyasaDurumuNotu
      ? `
        <div class="notice-banner notice-banner--warning" style="border-left-color: #dc2626; background: var(--danger-bg); border-color: var(--danger-border);">
          <div>
            <h3 style="color: var(--danger-text);">Türkiye Piyasa / Tedarik Durumu Uyarısı</h3>
            <p>${escapeHtml(drug.piyasaDurumuNotu)}</p>
          </div>
        </div>
      `
      : "";

    return `
      <section class="detail-hero">
        <div class="detail-hero-top">
          <div>
            <h1>${escapeHtml(drug.ticariAd)}</h1>
            <p class="detail-hero-sub">Etken Madde: ${escapeHtml(drug.etkenMadde)} &bull; ${escapeHtml(drug.ruhsatSahibi)}</p>
          </div>
          <div class="badge-row">
            <span class="badge badge-blue">ATC: ${escapeHtml(drug.atcKodu.kod)}</span>
            <span class="badge badge-blue">${escapeHtml(drug.farmakolojikGrup)}</span>
          </div>
        </div>
        <div class="badge-row">
          <span class="badge badge-blue">Alt Grup: ${escapeHtml(drug.altIlacGrubu)}</span>
          <span class="badge badge-blue">Form: ${escapeHtml(drug.farmasotikForm.ozet)}</span>
          <span class="badge badge-blue">Reçete: ${escapeHtml(drug.receteTuru)}</span>
        </div>
      </section>

      ${marketBanner}

      <div class="notice-banner notice-banner--warning">
        <div class="notice-banner-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
        </div>
        <div>
          <h3>Klinik Sorumluluk ve Veri Doğruluk Uyarısı</h3>
          <p>${escapeHtml(db.meta.yasalUyari)}</p>
        </div>
      </div>

      <div class="detail-layout">
        <aside class="detail-toc" aria-label="Bölüm içi gezinme">
          <h2>Bölümler</h2>
          <ul class="toc-list">
            <li><a href="#kimlik">1. İlaç Kimliği &amp; ATC</a></li>
            <li><a href="#iliskili-urunler">2. Aynı Etken Maddeli Ürünler</a></li>
            <li><a href="#form-doz">3. Form &amp; Doz Seçenekleri</a></li>
            <li><a href="#kullanim-alanlari">4. Kullanım Alanları</a></li>
            <li><a href="#etki-mekanizmasi">5. Etki Mekanizması</a></li>
            <li><a href="#yaygin-yan-etkiler">6. Yaygın Yan Etkiler</a></li>
            <li><a href="#ciddi-uyarilar">7. Ciddi Yan Etkiler &amp; Uyarılar</a></li>
            <li><a href="#etkilesimler">8. İlaç Etkileşimleri</a></li>
            <li><a href="#kontrendikasyonlar">9. Kontrendikasyonlar</a></li>
            <li><a href="#hemsirelik">10. Hemşirelik Bakımı</a></li>
            <li><a href="#hasta-izlemi">11. Hasta İzlemi</a></li>
            <li><a href="#kaynaklar">12. Kaynaklar &amp; Doğrulama</a></li>
          </ul>
        </aside>

        <div class="detail-sections">
          <!-- 1. Temel Kimlik -->
          <section class="detail-section" id="kimlik">
            <div class="detail-section-header">
              <h2>1. Temel İlaç Kimliği ve WHO ATC Sınıflandırması</h2>
              <span class="badge badge-verified">Doğrulandı</span>
            </div>
            <div class="table-responsive">
              <table class="clinical-table">
                <tbody>
                  <tr>
                    <td class="key-col">Ticari İlaç Adı</td>
                    <td><strong>${escapeHtml(drug.ticariAd)}</strong></td>
                  </tr>
                  <tr>
                    <td class="key-col">Etken Madde</td>
                    <td>${escapeHtml(drug.etkenMadde)}</td>
                  </tr>
                  <tr>
                    <td class="key-col">Ruhsat Sahibi / Firma</td>
                    <td>${escapeHtml(drug.ruhsatSahibi)}</td>
                  </tr>
                  <tr>
                    <td class="key-col">Diğer Ticari İsimler</td>
                    <td>${escapeHtml((drug.digerTicariIsimler || []).map((x) => x.ad).join(", ") || "Kayıtlı ek marka yok")}</td>
                  </tr>
                  <tr>
                    <td class="key-col">Farmakolojik Grup</td>
                    <td>${escapeHtml(drug.farmakolojikGrup)}</td>
                  </tr>
                  <tr>
                    <td class="key-col">Alt İlaç Grubu</td>
                    <td>${escapeHtml(drug.altIlacGrubu)}</td>
                  </tr>
                  <tr>
                    <td class="key-col">WHO ATC Kodu ve Hiyerarşisi</td>
                    <td>
                      <strong>${escapeHtml(drug.atcKodu.kod)}</strong>
                      ${drug.atcKodu.url ? `(<a href="${escapeHtml(drug.atcKodu.url)}" target="_blank" rel="noopener noreferrer">WHO ATC/DDD &nearr;</a>)` : ""}
                      <br>
                      <small style="color: var(--text-secondary);">
                        ${(drug.atcKodu.hiyerarsi || []).map((step) => escapeHtml(step)).join(" &rarr; ")}
                      </small><br>
                      <small style="color: var(--text-muted);">WHO DDD: ${escapeHtml(drug.atcKodu.whoDdd)}</small>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: TİTCK KÜB/KT &amp; ${escapeHtml(drug.atcKodu.kaynak)}</span>
            </div>
          </section>

          <!-- 2. İlişkili Ticari Ürünler -->
          <section class="detail-section" id="iliskili-urunler">
            <div class="detail-section-header">
              <h2>2. Aynı Etken Maddeye Sahip İlişkili Ticari Ürünler</h2>
              <span class="badge badge-blue">Etken Madde: ${escapeHtml(groupInfo ? groupInfo.etkenMaddeAd : drug.etkenMadde)}</span>
            </div>
            <p style="margin-top: 0; color: var(--text-secondary);">
              Aşağıdaki tablo aynı etken maddeyi (${escapeHtml(groupInfo ? groupInfo.etkenMaddeAd : drug.etkenMadde)}) içeren Türkiye müstahzarlarını ayrı kayıtlar olarak ilişkilendirir.
            </p>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Ticari Ad</th>
                    <th>Firma</th>
                    <th>İlişkili Kayıt / Doğrulama Notu</th>
                  </tr>
                </thead>
                <tbody>
                  ${relatedRecords
                    .map((rel) => {
                      const isCurrent = rel.kayitId === drug.id;
                      const badge = isCurrent
                        ? '<span class="badge badge-navy">Görüntülenen Kayıt</span>'
                        : rel.kayitId
                          ? `<a class="badge badge-verified" href="ilac.html?id=${encodeURIComponent(rel.kayitId)}">Ayrı Kayda Git &rarr;</a>`
                          : `<span class="badge ${rel.durum.includes("Doğrulanmamış") ? "badge-partial" : "badge-blue"}">${escapeHtml(rel.durum)}</span>`;

                      return `
                        <tr>
                          <td><strong>${escapeHtml(rel.ticariAd)}</strong></td>
                          <td>${escapeHtml(rel.ruhsatSahibi)}</td>
                          <td>${badge}</td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>

          <!-- 3. Form ve Doz Seçenekleri -->
          <section class="detail-section" id="form-doz">
            <div class="detail-section-header">
              <h2>3. Farmasötik Form ve Doz Seçenekleri</h2>
              <span class="badge badge-verified">TİTCK KÜB/KT</span>
            </div>
            <p style="margin-top: 0;"><strong>Farmasötik Form:</strong> ${escapeHtml(drug.farmasotikForm.ozet)} — ${escapeHtml(drug.farmasotikForm.detay)}</p>
            ${
              drug.farmasotikForm.ekNot
                ? `<p style="color: var(--warning-text); background: var(--warning-bg); border: 1px solid var(--warning-border); padding: 9px 12px; border-radius: 8px; font-size: 0.88rem;"><strong>Doğrulama Notu:</strong> ${escapeHtml(drug.farmasotikForm.ekNot)}</p>`
                : ""
            }

            <h3 style="margin: 16px 0 8px; font-size: 1rem; color: var(--navy-800);">Ruhsatlı Birim Doz Seçenekleri</h3>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Doz / Form</th>
                    <th>Etken Madde Bileşimi</th>
                    <th>Ambalaj Seçenekleri</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.dozSecenekleri.mevcutBirimDozlar || [])
                    .map(
                      (d) => `
                        <tr>
                          <td><strong>${escapeHtml(d.etiket)}</strong></td>
                          <td>${escapeHtml(d.bilesim)}</td>
                          <td>${escapeHtml(d.ambalaj)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>

            <div class="notice-banner notice-banner--warning" style="margin: 16px 0 12px;">
              <div>
                <h3>Tedavi Önerisi Değildir — Resmi TİTCK KÜB/KT Pozoloji Özeti</h3>
                <p>${escapeHtml(drug.dozSecenekleri.uyariNotu)}</p>
              </div>
            </div>

            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Endikasyon / Popülasyon</th>
                    <th>TİTCK KÜB/KT'de Kayıtlı Pozoloji Bilgisi</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.dozSecenekleri.kubPozolojiOzeti || [])
                    .map(
                      (row) => `
                        <tr>
                          <td class="key-col">${escapeHtml(row.durum)}</td>
                          <td>${escapeHtml(row.kubBilgisi)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: TİTCK onaylı ${escapeHtml(drug.ticariAd)} KÜB/KT özeti</span>
            </div>
          </section>

          <!-- 4. Kullanım Alanları -->
          <section class="detail-section" id="kullanim-alanlari">
            <div class="detail-section-header">
              <h2>4. Kullanım Alanları (Endikasyonlar)</h2>
              <span class="badge badge-verified">TİTCK KÜB/KT Onaylı</span>
            </div>
            <p style="margin-top: 0; color: var(--text-secondary);">${escapeHtml(drug.kullanimAlanlari.baslikNotu)}</p>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Endikasyon</th>
                    <th>Klinik Kapsam</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.kullanimAlanlari.maddeler || [])
                    .map(
                      (ind) => `
                        <tr>
                          <td class="key-col">${escapeHtml(ind.ad)}</td>
                          <td>${escapeHtml(ind.aciklama)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.kullanimAlanlari.kaynak)}</span>
            </div>
          </section>

          <!-- 5. Etki Mekanizması -->
          <section class="detail-section" id="etki-mekanizmasi">
            <div class="detail-section-header">
              <h2>5. Etki Mekanizması ve Farmakokinetik Özellikler</h2>
              <span class="badge badge-verified">Doğrulandı</span>
            </div>
            <p style="margin-top: 0;">${escapeHtml(drug.etkiMekanizmasi.ozet)}</p>
            <ul class="clinical-list">
              ${(drug.etkiMekanizmasi.farmakokinetikNotlar || [])
                .map((note) => `<li>${escapeHtml(note)}</li>`)
                .join("")}
            </ul>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.etkiMekanizmasi.kaynak)}</span>
            </div>
          </section>

          <!-- 6. Yaygın Yan Etkiler -->
          <section class="detail-section" id="yaygin-yan-etkiler">
            <div class="detail-section-header">
              <h2>6. Yaygın Yan Etkiler</h2>
              <span class="badge badge-verified">TİTCK KÜB/KT</span>
            </div>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Organ / Sistem</th>
                    <th>Sık Bildirilen Yan Etkiler</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.yayginYanEtkiler.maddeler || [])
                    .map(
                      (se) => `
                        <tr>
                          <td class="key-col">${escapeHtml(se.sistem)}</td>
                          <td>${escapeHtml(se.etkiler)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.yayginYanEtkiler.kaynak)}</span>
            </div>
          </section>

          <!-- 7. Ciddi Yan Etkiler ve Uyarılar -->
          <section class="detail-section" id="ciddi-uyarilar">
            <div class="detail-section-header">
              <h2>7. Ciddi Yan Etkiler ve Önemli Uyarılar</h2>
              <span class="badge badge-danger">Klinik Güvenlik</span>
            </div>
            <div class="warning-stack">
              ${(drug.ciddiYanEtkilerVeUyarilar.uyarilar || [])
                .map(
                  (w) => `
                    <article class="warning-card ${escapeHtml(w.onem)}">
                      <h3>${escapeHtml(w.baslik)}</h3>
                      <p>${escapeHtml(w.aciklama)}</p>
                    </article>
                  `
                )
                .join("")}
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.ciddiYanEtkilerVeUyarilar.kaynak)}</span>
            </div>
          </section>

          <!-- 8. İlaç Etkileşimleri -->
          <section class="detail-section" id="etkilesimler">
            <div class="detail-section-header">
              <h2>8. İlaç Etkileşimleri</h2>
              <span class="badge badge-partial">Klinik Etkileşim Tablosu</span>
            </div>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>Etkileşen İlaç / Grup</th>
                    <th>Risk Düzeyi</th>
                    <th>Mekanizma ve Klinik Etki</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.ilacEtkilesimleri.maddeler || [])
                    .map(
                      (intItem) => `
                        <tr>
                          <td><strong>${escapeHtml(intItem.grup)}</strong></td>
                          <td><span class="badge ${severityBadgeClass(intItem.siddet)}">${escapeHtml(intItem.siddet)}</span></td>
                          <td>${escapeHtml(intItem.mekanizmaVeEtki)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.ilacEtkilesimleri.kaynak)}</span>
            </div>
          </section>

          <!-- 9. Kontrendikasyonlar -->
          <section class="detail-section" id="kontrendikasyonlar">
            <div class="detail-section-header">
              <h2>9. Kontrendikasyonlar</h2>
              <span class="badge badge-danger">Kullanılmaması Gereken Durumlar</span>
            </div>
            <ul class="clinical-list">
              ${(drug.kontrendikasyonlar.maddeler || [])
                .map((c) => `<li>${escapeHtml(c)}</li>`)
                .join("")}
            </ul>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.kontrendikasyonlar.kaynak)}</span>
            </div>
          </section>

          <!-- 10. Hemşirelik Bakımı -->
          <section class="detail-section" id="hemsirelik">
            <div class="detail-section-header">
              <h2>10. Hemşirelik Bakımında Dikkat Edilecekler</h2>
              <span class="badge badge-blue">Hemşirelik Uygulamaları</span>
            </div>
            <div class="nursing-grid">
              ${(drug.hemsirelikBakimi.maddeler || [])
                .map(
                  (n) => `
                    <article class="nursing-item">
                      <h3>${escapeHtml(n.baslik)}</h3>
                      <p>${escapeHtml(n.detay)}</p>
                    </article>
                  `
                )
                .join("")}
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.hemsirelikBakimi.kaynak)}</span>
            </div>
          </section>

          <!-- 11. Hasta İzlemi -->
          <section class="detail-section" id="hasta-izlemi">
            <div class="detail-section-header">
              <h2>11. Hasta İzlemi</h2>
              <span class="badge badge-verified">Klinik İzlem Parametreleri</span>
            </div>
            <div class="table-responsive">
              <table class="clinical-table">
                <thead>
                  <tr>
                    <th>İzlem Parametresi</th>
                    <th>İzlem Zamanlaması</th>
                    <th>Dikkat Edilecek Klinik Bulgular</th>
                  </tr>
                </thead>
                <tbody>
                  ${(drug.hastaIzlemi.parametreler || [])
                    .map(
                      (p) => `
                        <tr>
                          <td class="key-col">${escapeHtml(p.parametre)}</td>
                          <td>${escapeHtml(p.zamanlama)}</td>
                          <td>${escapeHtml(p.dikkatEdilecekler)}</td>
                        </tr>
                      `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
            <div class="section-source-note">
              <span>Kaynak: ${escapeHtml(drug.hastaIzlemi.kaynak)}</span>
            </div>
          </section>

          <!-- 12. Kaynak Belgeler ve Doğrulanmamış Alanlar -->
          <section class="detail-section" id="kaynaklar">
            <div class="detail-section-header">
              <h2>12. Kaynak Belgeler ve Doğrulama Şeffaflığı</h2>
            </div>

            <div class="source-group">
              <h3>TİTCK KÜB/KT Belgeleri (Birincil Ulusal Kaynak)</h3>
              ${(drug.kaynakBelgeler.titckKubKt || []).map((src) => renderSourceBox(src, "badge-partial")).join("")}
            </div>

            <div class="source-group">
              <h3>WHO ATC / DDD Sınıflandırma Kaynağı</h3>
              ${(drug.kaynakBelgeler.whoAtc || []).map((src) => renderSourceBox(src, "badge-verified")).join("")}
            </div>

            <div class="source-group">
              <h3>Bilimsel ve Klinik Referans Kaynakları (DailyMed &amp; PubMed)</h3>
              ${(drug.kaynakBelgeler.bilimselKaynaklar || []).map((src) => renderSourceBox(src, "badge-verified")).join("")}
            </div>

            <div class="source-group">
              <h3>Doğrulanmamış / Tam Teyit Bekleyen Bilgiler</h3>
              <div class="warning-card yuksek">
                <ul class="clinical-list">
                  ${(drug.dogrulanmamisAlanlar || [])
                    .map((item) => `<li>${escapeHtml(item)}</li>`)
                    .join("")}
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function renderDrugDetail(db, drug) {
    document.title = `${drug.ticariAd} (${drug.etkenMadde}) — Psikiyatrik İlaçlar Dijital El Kitabı`;
    updateFavoriteButton(drug.id);
    root.innerHTML = buildDrugDetailHtml(db, drug);
  }

  // ?print=id1,id2,... : seçilen ilaçların tam bilgi sayfaları art arda
  function renderPrintMode(db, ids) {
    const drugs = ids.map((id) => db.ilaclar.find((d) => d.id === id)).filter(Boolean);
    document.body.classList.add("print-mode");
    document.title = `Tam Bilgi Sayfaları (${drugs.length} ilaç) — Psikiyatrik İlaçlar Dijital El Kitabı`;

    const bar = document.querySelector(".breadcrumb-bar");
    if (bar) bar.style.display = "none";

    root.innerHTML = `
      <div class="print-toolbar no-print">
        <a href="index.html" class="breadcrumb-link">&larr; Ana sayfaya dön</a>
        <span class="print-toolbar-info">${drugs.length} ilacın tam bilgi sayfası</span>
        <button type="button" id="printAllBtn" class="btn btn-primary">Yazdır / PDF Olarak Kaydet</button>
      </div>
      ${drugs.map((d) => `<div class="print-drug">${buildDrugDetailHtml(db, d)}</div>`).join("")}
    `;
    document.getElementById("printAllBtn").addEventListener("click", () => window.print());
  }

  async function init() {
    try {
      const { data } = await loadDatabase();
      const printParam = new URLSearchParams(window.location.search).get("print");
      if (printParam) {
        renderPrintMode(data, printParam.split(",").map(decodeURIComponent).filter(Boolean));
        return;
      }
      const requestedId = getDrugIdFromUrl();
      const drug =
        (requestedId && data.ilaclar.find((d) => d.id === requestedId)) ||
        data.ilaclar[0];

      if (!drug) {
        root.innerHTML = `
          <div class="empty-state">
            <h2>İlaç kaydı bulunamadı</h2>
            <p>İstenen ilaç kaydı veri tabanında mevcut değil.</p>
            <a class="btn btn-primary" href="index.html">Ana Listeye Dön</a>
          </div>
        `;
        return;
      }

      renderDrugDetail(data, drug);

      if (favDetailBtn) {
        favDetailBtn.addEventListener("click", () => {
          toggleFavorite(drug.id);
          updateFavoriteButton(drug.id);
        });
      }

      if (printDetailBtn) {
        printDetailBtn.addEventListener("click", () => {
          window.print();
        });
      }
    } catch (err) {
      root.innerHTML = `
        <div class="empty-state">
          <h2>Detay sayfası yüklenemedi</h2>
          <p>Veri okuma hatası: ${escapeHtml(err.message)}</p>
          <a class="btn btn-primary" href="index.html">Ana Listeye Dön</a>
        </div>
      `;
    }
  }

  init();
})();
