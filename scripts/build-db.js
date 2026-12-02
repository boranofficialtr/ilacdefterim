"use strict";

const fs = require("fs");
const path = require("path");

const { VERIFIED_DATE, KATEGORILER } = require("./data-helpers");
const { getAntidepresanRecords } = require("./cat-antidepresanlar");
const { getAntipsikotikRecords } = require("./cat-antipsikotikler");
const { getAnksiyolitikVeDuygudurumRecords } = require("./cat-anksiyolitik-dd");
const { getUykuDehbDigerRecords } = require("./cat-uyku-dehb-diger");
const { getOzetBilgi } = require("./ozet-bilgiler");

const ROOT_DIR = path.resolve(__dirname, "..");

function buildSubstanceGroups(allDrugs) {
  const groups = {};

  for (const drug of allDrugs) {
    if (!groups[drug.etkenMaddeId]) {
      groups[drug.etkenMaddeId] = {
        etkenMaddeAd: drug.etkenMadde,
        atcKodu: drug.atcKodu.kod,
        bilinenTurkiyePreperatlari: []
      };
    }

    groups[drug.etkenMaddeId].bilinenTurkiyePreperatlari.push({
      ticariAd: drug.ticariAd,
      ruhsatSahibi: drug.ruhsatSahibi,
      kayitId: drug.id,
      durum: drug.piyasaDurumuNotu ? "Aktif Kayıt (Piyasa Uyarılı)" : "Aktif Kayıt"
    });
  }

  for (const drug of allDrugs) {
    const grp = groups[drug.etkenMaddeId];
    for (const other of drug.digerTicariIsimler || []) {
      const exists = grp.bilinenTurkiyePreperatlari.some(
        (p) => p.ticariAd.toLowerCase() === other.ad.toLowerCase() || (other.kayitId && p.kayitId === other.kayitId)
      );
      if (!exists) {
        grp.bilinenTurkiyePreperatlari.push({
          ticariAd: other.ad,
          ruhsatSahibi: other.firma || "TİTCK kaydı teyit edilmeli",
          kayitId: other.kayitId || null,
          durum: other.ad.toLowerCase().includes("teyit") ? "Doğrulanmamış — Piyasa durumu teyit edilmeli" : "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        });
      }
    }
  }

  return groups;
}

function validateRecords(allDrugs) {
  const requiredFields = [
    "ticariAd",
    "etkenMadde",
    "digerTicariIsimler",
    "farmakolojikGrup",
    "altIlacGrubu",
    "atcKodu",
    "farmasotikForm",
    "dozSecenekleri",
    "kullanimAlanlari",
    "etkiMekanizmasi",
    "yayginYanEtkiler",
    "ciddiYanEtkilerVeUyarilar",
    "ilacEtkilesimleri",
    "kontrendikasyonlar",
    "hemsirelikBakimi",
    "hastaIzlemi",
    "kaynakBelgeler",
    "sonDogrulanmaTarihi",
    "ozetBilgi"
  ];

  const seenIds = new Set();
  for (const drug of allDrugs) {
    if (seenIds.has(drug.id)) {
      throw new Error(`Duplicate drug id: ${drug.id}`);
    }
    seenIds.add(drug.id);

    for (const field of requiredFields) {
      if (!(field in drug) || drug[field] === undefined || drug[field] === null) {
        throw new Error(`Missing required field '${field}' in drug '${drug.id}'`);
      }
    }
  }
}

function main() {
  const ilaclar = [
    ...getAntidepresanRecords(),
    ...getAntipsikotikRecords(),
    ...getAnksiyolitikVeDuygudurumRecords(),
    ...getUykuDehbDigerRecords()
  ];

  for (const drug of ilaclar) {
    drug.ozetBilgi = getOzetBilgi(drug);
  }

  validateRecords(ilaclar);
  const etkenMaddeGruplari = buildSubstanceGroups(ilaclar);

  const db = {
    meta: {
      projeAdi: "Psikiyatrik İlaçlar Dijital El Kitabı",
      surum: "1.0.0",
      sonGuncelleme: VERIFIED_DATE,
      toplamKayit: ilaclar.length,
      toplamEtkenMadde: Object.keys(etkenMaddeGruplari).length,
      kapsam: "Türkiye'de kullanılan psikiyatrik ilaçlar için TİTCK KÜB/KT, WHO ATC, PubMed ve DailyMed esaslı dijital başvuru kaynağı",
      yasalUyari: "Bu platformdaki bilgiler yalnızca sağlık profesyonelleri için başvuru ve eğitim amaçlıdır. Doz ve endikasyon bilgileri tanı veya tedavi önerisi niteliği taşımaz; klinik kararlar ve reçeteleme yalnızca yetkili hekimin değerlendirmesi ve güncel resmi TİTCK KÜB/KT belgeleri doğrultusunda yapılmalıdır."
    },
    kategoriler: KATEGORILER,
    etkenMaddeGruplari,
    ilaclar
  };

  const jsonPath = path.join(ROOT_DIR, "data", "ilaclar.json");
  const fallbackPath = path.join(ROOT_DIR, "data", "ilaclar-fallback.js");

  const jsonContent = JSON.stringify(db, null, 2) + "\n";
  fs.writeFileSync(jsonPath, jsonContent, "utf8");

  const fallbackHeader =
    "// Doğrudan file:// protokolü ile açıldığında CORS engelini aşmak için yedek veri yükleyicisi.\n" +
    "// Sunucu (http://) üzerinden çalışırken uygulama öncelikle data/ilaclar.json dosyasını okur.\n" +
    "window.__PSIKI_ILAC_FALLBACK__ = ";
  fs.writeFileSync(fallbackPath, fallbackHeader + jsonContent.trim() + ";\n", "utf8");

  const counts = {};
  for (const cat of KATEGORILER) {
    counts[cat.ad] = ilaclar.filter((d) => d.kategoriId === cat.id).length;
  }

  console.log(`Build OK! Toplam kayıt: ${ilaclar.length}, Etken madde: ${Object.keys(etkenMaddeGruplari).length}`);
  console.log("Kategori dağılımı:", counts);
}

main();
