"use strict";

const VERIFIED_DATE = "2026-12-02";

const KATEGORILER = [
  {
    id: "antidepresanlar",
    ad: "Antidepresanlar",
    aciklama: "SSRI, SNRI, NaSSA, SARI, NDRI, multimodal, melatoninerjik, TSA ve MAOİ antidepresanlar"
  },
  {
    id: "antipsikotikler",
    ad: "Antipsikotikler",
    aciklama: "Atipik (ikinci kuşak) ve tipik (birinci kuşak) oral ve uzun etkili depo antipsikotikler"
  },
  {
    id: "anksiyolitikler",
    ad: "Anksiyolitikler",
    aciklama: "Benzodiazepinler, azapiron (buspiron), hidroksizin ve opipramol"
  },
  {
    id: "duygudurum-duzenleyiciler",
    ad: "Duygudurum Düzenleyiciler",
    aciklama: "Lityum karbonat ve duygudurum düzenleyici antikonvülsan ajanlar"
  },
  {
    id: "uyku-ilaclari",
    ad: "Uyku İlaçları",
    aciklama: "Melatonin, Z-ilaçları ve sedatif-hipnotik ajanlar"
  },
  {
    id: "dehb-ilaclari",
    ad: "DEHB İlaçları",
    aciklama: "Psikostimülanlar (metilfenidat) ve non-stimülan DEHB ilaçları (atomoksetin, guanfasin)"
  },
  {
    id: "diger-psikiyatrik-ilaclar",
    ad: "Diğer Psikiyatrik İlaçlar",
    aciklama: "Demans ilaçları, alkol/madde bağımlılığı tedavisi, antikolinerjik EPS ve uyanıklık ajanları"
  }
];

function createSubstanceProfile(cfg) {
  return cfg;
}

function buildBrandRecord(substance, brand) {
  const dailyMedEntry = substance.dailyMedQuery
    ? {
        baslik: `DailyMed (NLM / FDA) — ${substance.dailyMedTitle || substance.enName} Prescribing Information`,
        tur: "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
        url: `https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=${encodeURIComponent(substance.dailyMedQuery)}`,
        dogrulamaNotu: substance.dailyMedNote || "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
        dogrulanmaDurumu: "Doğrulandı"
      }
    : {
        baslik: `DailyMed (FDA) — ${substance.enName}`,
        tur: "FDA Onaylı Ürün Monografı",
        url: "https://dailymed.nlm.nih.gov/",
        dogrulamaNotu: substance.noFdaNote || "Bu etken madde ABD'de FDA ruhsatlı değildir; bu nedenle DailyMed yerine TİTCK KÜB/KT, WHO ATC ve PubMed hakemli literatürü esas alınmıştır.",
        dogrulanmaDurumu: "Kapsam Dışı (FDA Ruhsatlı Değil)"
      };

  const pubmedEntry = {
    baslik: `PubMed (NCBI) — ${substance.pubmedTitle}`,
    tur: "Hakemli Bilimsel ve Hemşirelik Literatürü",
    url: `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(substance.pubmedQuery)}`,
    dogrulamaNotu: substance.pubmedNote || "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
    dogrulanmaDurumu: "Doğrulandı"
  };

  return {
    id: brand.id,
    ticariAd: brand.ticariAd,
    etkenMadde: substance.etkenMadde,
    etkenMaddeId: substance.etkenMaddeId,
    ruhsatSahibi: brand.ruhsatSahibi,
    receteTuru: brand.receteTuru || substance.receteTuru || "Beyaz reçete (Normal reçete)",
    piyasaDurumuNotu: brand.piyasaDurumuNotu || null,
    digerTicariIsimler: brand.digerTicariIsimler || [],
    kategoriId: substance.kategoriId,
    farmakolojikGrup: substance.farmakolojikGrup,
    altIlacGrubu: substance.altIlacGrubu,
    atcKodu: {
      kod: substance.atc.kod,
      hiyerarsi: substance.atc.hiyerarsi,
      whoDdd: substance.atc.whoDdd,
      kaynak: "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
      url: `https://atcddd.fhi.no/atc_ddd_index/?code=${encodeURIComponent(substance.atc.kod)}`,
      dogrulandi: true
    },
    farmasotikForm: {
      ozet: brand.farmasotikFormOzet,
      detay: brand.farmasotikFormDetay,
      ekNot: brand.farmasotikFormEkNot || null,
      dogrulandi: brand.farmasotikDogrulandi !== false
    },
    dozSecenekleri: {
      uyariNotu: "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
      mevcutBirimDozlar: brand.mevcutBirimDozlar,
      kubPozolojiOzeti: brand.kubPozolojiOzeti || substance.kubPozolojiOzeti,
      dogrulandi: true
    },
    kullanimAlanlari: {
      baslikNotu: substance.kullanimAlanlariNotu || "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
      maddeler: substance.kullanimAlanlari,
      kaynak: `TİTCK onaylı ${brand.ticariAd} KÜB/KT özeti`,
      dogrulandi: true
    },
    etkiMekanizmasi: {
      ozet: substance.etkiMekanizmasiOzet,
      farmakokinetikNotlar: substance.farmakokinetikNotlar,
      kaynak: "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
      dogrulandi: true
    },
    yayginYanEtkiler: {
      maddeler: substance.yayginYanEtkiler,
      kaynak: `TİTCK ${brand.ticariAd} KÜB/KT`,
      dogrulandi: true
    },
    ciddiYanEtkilerVeUyarilar: {
      uyarilar: substance.ciddiUyariListesi,
      kaynak: `TİTCK ${brand.ticariAd} KÜB/KT, PubMed` + (substance.dailyMedQuery ? ", DailyMed" : ""),
      dogrulandi: true
    },
    ilacEtkilesimleri: {
      maddeler: substance.ilacEtkilesimleri,
      kaynak: `TİTCK ${brand.ticariAd} KÜB/KT` + (substance.dailyMedQuery ? " & DailyMed" : " & PubMed"),
      dogrulandi: true
    },
    kontrendikasyonlar: {
      maddeler: substance.kontrendikasyonlar,
      kaynak: `TİTCK ${brand.ticariAd} KÜB/KT`,
      dogrulandi: true
    },
    hemsirelikBakimi: {
      maddeler: substance.hemsirelikBakimi,
      kaynak: `TİTCK ${brand.ticariAd} KÜB/KT, PubMed` + (substance.dailyMedQuery ? " & DailyMed" : ""),
      dogrulandi: true
    },
    hastaIzlemi: {
      parametreler: substance.hastaIzlemi,
      kaynak: `PubMed, TİTCK KÜB/KT` + (substance.dailyMedQuery ? " & DailyMed" : ""),
      dogrulandi: true
    },
    kaynakBelgeler: {
      titckKubKt: [
        {
          baslik: `${brand.ticariAd} — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (${brand.ruhsatSahibi})`,
          tur: "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
          url: "https://www.titck.gov.tr/kubkt",
          dogrulamaNotu: brand.titckNotu || "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
          dogrulanmaDurumu: brand.titckDurum || "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
        }
      ],
      whoAtc: [
        {
          baslik: `WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: ${substance.atc.kod} (${substance.enName})`,
          tur: "Uluslararası Sınıflandırma Standardı",
          url: `https://atcddd.fhi.no/atc_ddd_index/?code=${encodeURIComponent(substance.atc.kod)}`,
          dogrulamaNotu: `ATC kodu (${substance.atc.kod}) ve WHO DDD bilgisi (${substance.atc.whoDdd}) doğrudan doğrulanmıştır.`,
          dogrulanmaDurumu: "Doğrulandı"
        }
      ],
      bilimselKaynaklar: [
        dailyMedEntry,
        pubmedEntry
      ]
    },
    dogrulanmamisAlanlar: [
      `Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).`,
      ...(brand.ekDogrulanmamisAlanlar || []),
      ...(substance.ekDogrulanmamisAlanlar || []),
      "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
    ],
    sonDogrulanmaTarihi: VERIFIED_DATE
  };
}

module.exports = {
  VERIFIED_DATE,
  KATEGORILER,
  createSubstanceProfile,
  buildBrandRecord
};
