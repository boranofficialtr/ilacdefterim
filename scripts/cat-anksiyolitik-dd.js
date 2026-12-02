"use strict";

const { createSubstanceProfile, buildBrandRecord } = require("./data-helpers");

const SUBSTANCES = [
  // ================= ANKSİYOLİTİKLER =================
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "alprazolam",
      etkenMadde: "Alprazolam",
      enName: "Alprazolam",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Benzodiazepinler (Kısa-Orta Etkili)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05BA12",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BA — Benzodiazepin Türevleri", "N05BA12 — Alprazolam"],
        whoDdd: "1 mg (Oral)"
      },
      dailyMedQuery: "alprazolam",
      pubmedQuery: "alprazolam dependence withdrawal opioid respiratory depression nursing",
      pubmedTitle: "Alprazolam Dependence, Withdrawal and Respiratory Safety",
      kubPozolojiOzeti: [
        { durum: "Anksiyete Bozuklukları ve Panik Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de kısa süreli kullanım önerilir; anksiyetede genellikle 0.25–0.5 mg günde 3 kez başlangıç, panikte bölünmüş dozlarda kademeli ayarlama." }
      ],
      kullanimAlanlari: [
        { ad: "Anksiyete Bozuklukları (Kısa Süreli)", aciklama: "Şiddetli ve yaşamı kısıtlayan anksiyete belirtilerinin kısa süreli giderilmesi.", dogrulandi: true },
        { ad: "Panik Bozukluk", aciklama: "Agorafobili veya agorafobisiz panik bozukluk.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptör kompleksindeki benzodiazepin bağlanma bölgesine bağlanarak klorür iyon kanalı açılma sıklığını ve GABAerjik inhibisyonu artırır.",
      farmakokinetikNotlar: ["Yüksek potensli, hızlı başlangıçlı ve görece kısa yarılanma ömürlü (~11 saat) olduğu için rebound anksiyete ve bağımlılık riski yüksektir.", "CYP3A4 üzerinden metabolize olur."],
      yayginYanEtkiler: [
        { sistem: "MSS", etkiler: "Sedasyon, sersemlik, bellek bozukluğu (anterograd amnezi), ataksi, koordinasyon bozukluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Opioidlerle Birlikte Solunum Depresyonu ve Koma (Kutu Uyarısı)", onem: "kritik", aciklama: "Opioidler veya alkolle eşzamanlı kullanım derin sedasyon, solunum depresyonu ve ölüme yol açabilir." },
        { baslik: "Fiziksel Bağımlılık ve Ani Kesilmede Nöbet/Yoksunluk", onem: "kritik", aciklama: "Uzun süreli kullanımda tolerans ve bağımlılık gelişir; ani kesilmede rebound anksiyete, deliryum ve epileptik nöbet riski vardır." },
        { baslik: "Yaşlılarda Düşme ve Kalça Kırığı Riski", onem: "yuksek", aciklama: "Sedasyon ve denge kaybına bağlı düşmeler." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, İtrakonazol)", siddet: "Kontrendike", mekanizmaVeEtki: "Alprazolam klirensini belirgin azaltarak ağır toksisite yapar." },
        { grup: "Opioidler, Alkol ve Diğer SSS Depresanları", siddet: "Kontrendike / Kritik", mekanizmaVeEtki: "Fatal solunum depresyonu riski." }
      ],
      kontrendikasyonlar: ["Benzodiazepinlere aşırı duyarlılık.", "Miyastenia gravis, ağır solunum yetmezliği, uyku apne sendromu, ağır karaciğer yetmezliği.", "Ketokonazol/itrakonazol ile eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Kademeli Azaltma ve Kısıtlı Süre Eğitimi", detay: "Hastaya ilacın kısa süreli olduğu, dozun kendi başına artırılmaması ve aniden kesilmemesi gerektiği öğretilir." },
        { baslik: "Solunum ve Düşme Güvenliği", detay: "Yatan hastalarda özellikle gece düşme önlemleri alınır; eşzamanlı opioid/alkol varlığı sorgulanır." }
      ],
      hastaIzlemi: [
        { parametre: "Sedasyon Düzeyi, Solunum, Denge ve Kötüye Kullanım Riski", zamanlama: "Her vizitte", dikkatEdilecekler: "Konuşma bozukluğu, ataksi, doz artırma talebi." }
      ]
    }),
    brands: [
      {
        id: "xanax-alprazolam",
        ticariAd: "Xanax",
        ruhsatSahibi: "Viatris İlaçları Limited Şirketi",
        farmasotikFormOzet: "Tablet (0.5 mg ve 1 mg)",
        farmasotikFormDetay: "0.5 mg ve 1 mg alprazolam içeren çentikli tablet formları.",
        mevcutBirimDozlar: [{ etiket: "0.5 mg / 1 mg Tablet", bilesim: "0.5 mg veya 1 mg alprazolam", ambalaj: "30 / 50 tablet blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "diazepam",
      etkenMadde: "Diazepam",
      enName: "Diazepam",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Benzodiazepinler (Uzun Etkili)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05BA01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BA — Benzodiazepin Türevleri", "N05BA01 — Diazepam"],
        whoDdd: "10 mg (Oral / Parenteral / Rektal)"
      },
      dailyMedQuery: "diazepam",
      pubmedQuery: "diazepam alcohol withdrawal status epilepticus respiratory depression elderly",
      pubmedTitle: "Diazepam Long Half-Life, Accumulation and Nursing Safety",
      kubPozolojiOzeti: [
        { durum: "Anksiyete, Alkol Yoksunluğu ve Akut Nöbet/Ajitasyon", kubBilgisi: "KÜB'de oral genellikle 2–10 mg günde 2–4 kez (yaşlılarda 2–2.5 mg); akut durumlarda yavaş IV/derin IM uygulama." }
      ],
      kullanimAlanlari: [
        { ad: "Anksiyete ve Ajitasyon Durumları", aciklama: "Kısa süreli anksiyete kontrolü.", dogrulandi: true },
        { ad: "Alkol Yoksunluk Sendromu", aciklama: "Deliryum tremens ve yoksunluk ajitasyonunun kontrolü.", dogrulandi: true },
        { ad: "Status Epileptikus ve Kas Spazmları", aciklama: "Akut nöbet kontrolü ve santral kas gevşetme.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptör allosterik modülatörüdür; anksiyolitik, antikonvülzan, kas gevşetici ve sedatif etki sağlar.",
      farmakokinetikNotlar: ["Aktif metaboliti desmetildiazepam ile yarılanma ömrü 100 saate kadar uzar; yaşlılarda ve karaciğer yetmezliğinde birikim riski çok yüksektir."],
      yayginYanEtkiler: [
        { sistem: "MSS", etkiler: "Gündüz uyku hali, kas güçsüzlüğü, ataksi, konfüzyon, anterograd amnezi" }
      ],
      ciddiUyariListesi: [
        { baslik: "IV Uygulamada Solunum Arresti ve Hipotansiyon", onem: "kritik", aciklama: "IV enjeksiyon yavaş (erişkinde maks. 5 mg/dk) yapılmalı ve solunum desteği hazır bulundurulmalıdır." },
        { baslik: "Yaşlılarda Uzun Yarılanma Ömrüne Bağlı Birikim & Opioid Riski", onem: "kritik", aciklama: "Günler içinde artan sedasyon ve düşme riski; opioidlerle ölümcül solunum depresyonu." }
      ],
      ilacEtkilesimleri: [
        { grup: "Opioidler, Alkol ve SSS Depresanları", siddet: "Kontrendike / Kritik", mekanizmaVeEtki: "Koma ve solunum durması riski." }
      ],
      kontrendikasyonlar: ["Miyastenia gravis, ağır solunum yetmezliği, uyku apnesi, ağır karaciğer yetmezliği.", "Dar açılı glokom (KÜB)."],
      hemsirelikBakimi: [
        { baslik: "IV Uygulama Hızı ve Resüsitasyon Hazırlığı", detay: "IV uygulamada geniş ven tercih edilir (flebit riski), başka solüsyonlarla karıştırılmaz, yavaş infüze edilir ve SpO2/solunum yakından izlenir." }
      ],
      hastaIzlemi: [
        { parametre: "Solunum Hızı, SpO2, Sedasyon Skoru ve Düşme Riski", zamanlama: "Parenteral uygulamada sürekli/sık; oralde düzenli", dikkatEdilecekler: "Bradipne, desatürasyon, birikime bağlı konfüzyon." }
      ]
    }),
    brands: [
      {
        id: "diazem-diazepam",
        ticariAd: "Diazem",
        ruhsatSahibi: "DEVA Holding A.Ş.",
        farmasotikFormOzet: "Kapsül (2, 5, 10 mg — form kontrolü) ve Ampul (10 mg/2 ml)",
        farmasotikFormDetay: "2 mg (ve TİTCK listelerinde 5/10 mg) kapsül ile 10 mg/2 ml IM/IV ampul formları.",
        mevcutBirimDozlar: [
          { etiket: "2 mg Kapsül (diğer mg güçleri TİTCK KÜB'ten teyit edilmeli)", bilesim: "Diazepam", ambalaj: "Blister ambalaj" },
          { etiket: "10 mg / 2 ml IM/IV Ampul", bilesim: "2 ml'de 10 mg diazepam", ambalaj: "Ampul" }
        ],
        ekDogrulanmamisAlanlar: ["Diazem 5 mg/10 mg oral kapsül güçlerinin güncel aktif satış durumu TİTCK listesinden teyit edilmelidir."],
        digerTicariIsimler: [{ ad: "Nervium", firma: "Saba İlaç", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "lorazepam",
      etkenMadde: "Lorazepam",
      enName: "Lorazepam",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Benzodiazepinler (Orta Etkili — Karaciğer Dostu Glukuronidasyon)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05BA06",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BA — Benzodiazepin Türevleri", "N05BA06 — Lorazepam"],
        whoDdd: "2.5 mg (Oral / Parenteral / Sublingual)"
      },
      dailyMedQuery: "lorazepam",
      pubmedQuery: "lorazepam catatonia liver disease glucuronidation elderly monitoring",
      pubmedTitle: "Lorazepam in Catatonia, Agitation and Hepatic Safety",
      kubPozolojiOzeti: [
        { durum: "Anksiyete Bozuklukları ve Premedikasyon (Yetişkin)", kubBilgisi: "KÜB'de genellikle bölünmüş dozlarda günde 1–4 mg (kısa süreli kullanım); yaşlılarda başlangıç daha düşüktür." }
      ],
      kullanimAlanlari: [
        { ad: "Anksiyete Bozuklukları ve Anksiyete İlişkili Uykusuzluk", aciklama: "Kısa süreli anksiyete ve gerilim tedavisi.", dogrulandi: true },
        { ad: "Katatoni ve Akut Ajitasyon (Klinik Pratik)", aciklama: "Psikiyatri kliniklerinde katatoni değerlendirme/tedavisinde sık kullanılır.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptörüne bağlanarak hızlı anksiyolitik ve sedatif etki oluşturur.",
      farmakokinetikNotlar: ["CYP450 oksidasyonuna uğramaz, doğrudan glukuronidasyonla atılır ve aktif metaboliti yoktur (karaciğer hastalığı ve yaşlılarda diazepama göre birikim riski daha düşüktür)."],
      yayginYanEtkiler: [
        { sistem: "MSS", etkiler: "Sedasyon, baş dönmesi, kas güçsüzlüğü, dengesizlik" }
      ],
      ciddiUyariListesi: [
        { baslik: "Opioidlerle Solunum Depresyonu, Bağımlılık ve Yoksunluk", onem: "kritik", aciklama: "Benzodiazepin sınıf kutu uyarısı geçerlidir; ani kesilmemelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Opioidler, Alkol, Klozapin (Parenteral/Başlangıç) ve Valproat", siddet: "Yüksek", mekanizmaVeEtki: "Solunum depresyonu; valproat lorazepam glukuronidasyonunu inhibe ederek düzeyi artırır." }
      ],
      kontrendikasyonlar: ["Benzodiazepinlere aşırı duyarlılık.", "Miyastenia gravis, ağır solunum yetmezliği, uyku apnesi, ağır karaciğer yetmezliği."],
      hemsirelikBakimi: [
        { baslik: "Expidet (Ağızda Çözünür) Form Tekniği", detay: "Ativan Expidet tablet dil üzerine veya altına yerleştirildiğinde hızla dağılır; hastanın tükürmemesi ve su gerekmeden emilimin sağlandığı izlenir." }
      ],
      hastaIzlemi: [
        { parametre: "Solunum, Sedasyon ve Düşme Riski", zamanlama: "Uygulama sonrası ve düzenli vizitlerde", dikkatEdilecekler: "Aşırı uyku hali, ataksi." }
      ]
    }),
    brands: [
      {
        id: "ativan-expidet-lorazepam",
        ticariAd: "Ativan Expidet",
        ruhsatSahibi: "Pfizer PFE İlaçları A.Ş.",
        farmasotikFormOzet: "Ağızda hızla çözünür tablet (1 mg ve 2.5 mg)",
        farmasotikFormDetay: "Dil üzerinde hızla dağılan 1 mg ve 2.5 mg Expidet tabletler.",
        mevcutBirimDozlar: [{ etiket: "1 mg / 2.5 mg Expidet Tablet", bilesim: "1 mg veya 2.5 mg lorazepam", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "klonazepam",
      etkenMadde: "Klonazepam",
      enName: "Clonazepam",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Benzodiazepinler (Yüksek Potensli / Uzun Etkili)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N03AE01",
        hiyerarsi: ["N — Sinir Sistemi", "N03 — Antiepileptikler", "N03AE — Benzodiazepin Türevleri", "N03AE01 — Klonazepam (WHO ATC'de Antiepileptik grubunda; psikiyatride panik/anksiyete kullanımı yaygın)"],
        whoDdd: "8 mg (Oral — antiepileptik DDD)"
      },
      dailyMedQuery: "clonazepam",
      pubmedQuery: "clonazepam panic disorder dependence withdrawal respiratory depression",
      pubmedTitle: "Clonazepam Dependence, Fall Risk and Psychiatric Monitoring",
      kubPozolojiOzeti: [
        { durum: "Epilepsi / Panik Bozukluk (Klinik Kullanım)", kubBilgisi: "KÜB'de epilepsi odaklı düşük doz başlangıç (0.5–1 mg/gün bölünmüş) ve yavaş artış; psikiyatride panik/anksiyetede düşük dozlarda kısa-orta süreli kullanım." }
      ],
      kullanimAlanlari: [
        { ad: "Epilepsi (TİTCK KÜB Ana Endikasyonu)", aciklama: "Absans ve diğer nöbet türleri.", dogrulandi: true },
        { ad: "Panik Bozukluk / Dirençli Anksiyete ve Akatizi", aciklama: "Uluslararası kılavuzlarda (FDA/DailyMed) ve Türkiye psikiyatri pratiğinde panik bozuklukta sık kullanılır.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptör aktivitesini güçlendiren yüksek potensli uzun etkili benzodiazepindir.",
      farmakokinetikNotlar: ["Yarılanma ömrü 30–40 saattir; yüksek potensli olduğu için ani kesilmede ağır yoksunluk ve nöbet riski taşır."],
      yayginYanEtkiler: [
        { sistem: "MSS", etkiler: "Somnolans, ataksi, baş dönmesi, hipersalivasyon/bronşiyal sekresyon artışı (özellikle çocuk/yaşlılarda)" }
      ],
      ciddiUyariListesi: [
        { baslik: "Opioidlerle Solunum Depresyonu, Bağımlılık ve Ani Kesilmede Nöbet", onem: "kritik", aciklama: "Antiepileptik/benzodiazepin olması nedeniyle aniden kesilmesi status epileptikus veya şiddetli yoksunluğu tetikleyebilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Opioidler, Alkol, Valproat (Absans Status Riski) ve SSS Depresanları", siddet: "Yüksek", mekanizmaVeEtki: "Solunum depresyonu ve sedasyon artışı." }
      ],
      kontrendikasyonlar: ["Benzodiazepinlere aşırı duyarlılık.", "Ağır solunum yetmezliği, ağır karaciğer yetmezliği."],
      hemsirelikBakimi: [
        { baslik: "Oral Damla Ölçüm Doğruluğu", detay: "2.5 mg/ml damla formunda (1 damla ≈ 0.1 mg) damla sayısı kaşıkta su ile dikkatle sayılmalıdır; şişeden doğrudan ağza damlatılmamalıdır." }
      ],
      hastaIzlemi: [
        { parametre: "Solunum, Sekresyon, Denge ve Yoksunluk Bulguları", zamanlama: "Başlangıçta ve doz azaltımında", dikkatEdilecekler: "Ataksi, aşırı sedasyon, sekresyon birikimi." }
      ]
    }),
    brands: [
      {
        id: "rivotril-klonazepam",
        ticariAd: "Rivotril",
        ruhsatSahibi: "DEVA Holding A.Ş. (F. Hoffmann-La Roche Ltd. lisansı ile)",
        farmasotikFormOzet: "Tablet (2 mg) ve Oral damla çözeltisi (2.5 mg/ml)",
        farmasotikFormDetay: "Çentikli 2 mg tablet ve 2.5 mg/ml oral damla formları.",
        mevcutBirimDozlar: [
          { etiket: "2 mg Tablet", bilesim: "2 mg klonazepam", ambalaj: "Blister ambalaj" },
          { etiket: "2.5 mg/ml Oral Damla", bilesim: "1 ml (25 damla) = 2.5 mg klonazepam", ambalaj: "10 ml şişe" }
        ],
        digerTicariIsimler: [{ ad: "Rivoclon", firma: "Saba İlaç", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "klorazepat",
      etkenMadde: "Klorazepat dipotasyum",
      enName: "Clorazepate",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Benzodiazepinler (Uzun Etkili Öni̇laç)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05BA05",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BA — Benzodiazepin Türevleri", "N05BA05 — Klorazepat potasyum"],
        whoDdd: "20 mg (Oral)"
      },
      dailyMedQuery: "clorazepate",
      pubmedQuery: "clorazepate nordiazepam anxiety withdrawal elderly safety",
      pubmedTitle: "Clorazepate Prodrug Pharmacokinetics and Benzodiazepine Safety",
      kubPozolojiOzeti: [
        { durum: "Anksiyete ve Alkol Yoksunluğu (Yetişkin)", kubBilgisi: "KÜB'de kısa süreli kullanım olarak genellikle 5–30 mg/gün aralığı kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Anksiyete Bozuklukları ve Akut Alkol Yoksunluğu", aciklama: "Şiddetli anksiyete ve ajitasyonun kısa süreli giderilmesi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Mide asidi ortamında hızla aktif metaboliti nordiazepama (desmetildiazepam) dönüşerek GABA-A reseptörlerini modüle eder.",
      farmakokinetikNotlar: ["Aktif metabolit nordiazepamın yarılanma ömrü uzundur (40–100+ saat); antiasitler mide pH'sını değiştirerek aktivasyonu yavaşlatabilir."],
      yayginYanEtkiler: [{ sistem: "MSS", etkiler: "Uyku hali, sersemlik, kas güçsüzlüğü, baş dönmesi" }],
      ciddiUyariListesi: [{ baslik: "Bağımlılık, Opioid Etkileşimi ve Yaşlılarda Birikim", onem: "kritik", aciklama: "Uzun yarılanma ömrü nedeniyle yaşlılarda birikim, düşme ve opioidlerle solunum depresyonu riski." }],
      ilacEtkilesimleri: [{ grup: "Opioidler, Alkol, SSS Depresanları", siddet: "Kontrendike / Kritik", mekanizmaVeEtki: "Solunum depresyonu ve aşırı sedasyon." }],
      kontrendikasyonlar: ["Benzodiazepin aşırı duyarlılığı.", "Miyastenia gravis, ağır solunum yetmezliği, uyku apne sendromu, ağır karaciğer yetmezliği."],
      hemsirelikBakimi: [{ baslik: "Kısa Süreli Kullanım ve Düşme Önlemi", detay: "Kademeli bırakma ve araç/makine kullanmama uyarıları yapılır." }],
      hastaIzlemi: [{ parametre: "Sedasyon ve Denge", zamanlama: "İlk hafta ve yaşlılarda düzenli", dikkatEdilecekler: "Gündüz uykululuğu, ataksi." }]
    }),
    brands: [
      {
        id: "tranxilene-klorazepat",
        ticariAd: "Tranxilene",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti.",
        farmasotikFormOzet: "Kapsül (5 mg ve 10 mg)",
        farmasotikFormDetay: "5 mg ve 10 mg klorazepat dipotasyum içeren sert kapsül formları.",
        mevcutBirimDozlar: [{ etiket: "5 mg / 10 mg Kapsül", bilesim: "5 mg veya 10 mg klorazepat dipotasyum", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "hidroksizin",
      etkenMadde: "Hidroksizin (Hidroksizin dihidroklorür)",
      enName: "Hydroxyzine",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Difenilmetan Türevi Antihistaminik Anksiyolitikler",
      atc: {
        kod: "N05BB01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BB — Difenilmetan Türevleri", "N05BB01 — Hidroksizin"],
        whoDdd: "75 mg (Oral / Parenteral)"
      },
      dailyMedQuery: "hydroxyzine",
      pubmedQuery: "hydroxyzine QT prolongation Torsades de Pointes elderly anticholinergic",
      pubmedTitle: "Hydroxyzine QTc Risk and Anticholinergic Precautions",
      kubPozolojiOzeti: [
        { durum: "Anksiyete Belirtileri (Yetişkin)", kubBilgisi: "KÜB'de QT uzaması riski nedeniyle en düşük etkili dozda (genellikle 50 mg/gün bölünmüş) ve yetişkinlerde maksimum 100 mg/gün (yaşlılarda 50 mg/gün) sınırıyla kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Anksiyete Belirtilerinin Semptomatik Tedavisi", aciklama: "Bağımlılık potansiyeli olmaksızın kısa süreli anksiyete/gerilim giderici.", dogrulandi: true },
        { ad: "Kaşıntı (Ürtiker) ve Preoperatif Sedasyon", aciklama: "Antihistaminik ve sedatif endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Santral ve periferik H1 histamin reseptörlerini bloke eder; hafif antikolinerjik ve subkortikal sedatif etkiye sahiptir.",
      farmakokinetikNotlar: ["Benzodiazepinler gibi bağımlılık yapmaz ancak QTc aralığını uzatabilir."],
      yayginYanEtkiler: [{ sistem: "MSS / Antikolinerjik", etkiler: "Uyku hali, ağız kuruluğu, baş ağrısı, yorgunluk" }],
      ciddiUyariListesi: [
        { baslik: "QTc Uzaması ve Torsades de Pointes (TİTCK / EMA Güvenlik Kısıtlaması)", onem: "kritik", aciklama: "Yetişkinlerde maksimum 100 mg/gün, yaşlılarda 50 mg/gün aşılmamalı; QT uzatan ilaçlarla birlikte kullanılmamalıdır." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Aralığını Uzatan İlaçlar & SSS Depresanları", siddet: "Kontrendike / Yüksek", mekanizmaVeEtki: "Ventriküler aritmi ve aşırı sedasyon riski." }
      ],
      kontrendikasyonlar: ["Hidroksizine veya setirizine aşırı duyarlılık.", "Bilinen QT uzaması veya QT uzatan ilaç kullanımı.", "Porfiri, gebelik ve emzirme."],
      hemsirelikBakimi: [
        { baslik: "Maksimum Günlük Doz ve Yaşlı Güvenliği", detay: "Yaşlılarda 50 mg/gün, yetişkinlerde 100 mg/gün üst sınırı ile antikolinerjik deliryum/düşme riski kontrol edilir." }
      ],
      hastaIzlemi: [{ parametre: "Sedasyon, Kardiyak Belirtiler / EKG", zamanlama: "Riskli olgularda başlangıçta", dikkatEdilecekler: "Çarpıntı, senkop, antikolinerjik konfüzyon." }]
    }),
    brands: [
      {
        id: "atarax-hidroksizin",
        ticariAd: "Atarax",
        ruhsatSahibi: "Recordati İlaç San. ve Tic. A.Ş. / Avixa İlaç (güncel ruhsat devri TİTCK'ten teyit edilmeli)",
        farmasotikFormOzet: "Film tablet (25 mg) ve Şurup (2 mg/ml)",
        farmasotikFormDetay: "25 mg film kaplı tablet ve 2 mg/ml 200 ml şurup formları.",
        mevcutBirimDozlar: [
          { etiket: "25 mg Film Tablet", bilesim: "25 mg hidroksizin dihidroklorür", ambalaj: "30 tablet blister" },
          { etiket: "2 mg/ml Şurup", bilesim: "1 ml'de 2 mg hidroksizin dihidroklorür", ambalaj: "200 ml şişe" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "buspiron",
      etkenMadde: "Buspiron (Buspiron hidroklorür)",
      enName: "Buspirone",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Azapironlar (5-HT1A Parsiyel Agonisti)",
      atc: {
        kod: "N05BE01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05B — Anksiyolitikler", "N05BE — Azaspirodekanedion Türevleri", "N05BE01 — Buspiron"],
        whoDdd: "30 mg (Oral)"
      },
      dailyMedQuery: "buspirone",
      pubmedQuery: "buspirone generalized anxiety 5-HT1A delayed onset serotonin syndrome",
      pubmedTitle: "Buspirone Non-Benzodiazepine Anxiolytic Pharmacology",
      kubPozolojiOzeti: [
        { durum: "Yaygın Anksiyete Bozukluğu (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde 15 mg (bölünmüş 5 mg x 3) başlangıç; yanıt göre kademeli olarak 20–30 mg/gün (maks. 60 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Yaygın Anksiyete Bozukluğu (YAB)", aciklama: "Bağımlılık ve sedasyon riski olmadan anksiyete tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "5-HT1A serotonin reseptörlerinde parsiyel agonist etki gösterir; GABA reseptörleri üzerinden etki etmez, bu nedenle bağımlılık ve benzodiazepin yoksunluğunu önleme özelliği yoktur.",
      farmakokinetikNotlar: ["Anksiyolitik etkinin ortaya çıkması 2–4 hafta sürer (akut panik/prn için uygun değildir).", "CYP3A4 ile metabolize olur; greyfurt suyundan kaçınılmalıdır."],
      yayginYanEtkiler: [{ sistem: "MSS", etkiler: "Baş dönmesi, baş ağrısı, sersemlik, bulantı, sinirlilik" }],
      ciddiUyariListesi: [
        { baslik: "Serotonin Sendromu ve Benzodiazepin Yoksunluğunu Önleyememe", onem: "yuksek", aciklama: "MAOİ'ler veya SSRI'larla serotonerjik toksisite riski; benzodiazepinden geçişte benzodiazepin kademeli azaltılmalıdır." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Hipertansif kriz ve serotonin sendromu." },
        { grup: "Güçlü CYP3A4 İnhibitörleri (İtrakonazol, Eritromisin, Greyfurt Suyu)", siddet: "Yüksek", mekanizmaVeEtki: "Buspiron düzeyini belirgin artırır." }
      ],
      kontrendikasyonlar: ["Buspirona aşırı duyarlılık.", "MAOİ'lerle eşzamanlı kullanım.", "Ağır karaciğer ve böbrek yetmezliği."],
      hemsirelikBakimi: [
        { baslik: "Etkinin Gecikmeli Başlayacağı Eğitimi", detay: "Hastaya benzodiazepinler gibi anında etki göstermeyeceği, düzenli kullanımda 2–4 haftada yarar sağlanacağı açıklanır." },
        { baslik: "Greyfurt Suyu Uyarısı", detay: "Düzenli yüksek miktarda greyfurt suyundan kaçınılması önerilir." }
      ],
      hastaIzlemi: [{ parametre: "Anksiyete Yanıtı ve Baş Dönmesi", zamanlama: "İlk 2–4 hafta", dikkatEdilecekler: "Tedavi uyumu, serotonerjik ek ilaç kullanımı." }]
    }),
    brands: [
      {
        id: "buspon-buspiron",
        ticariAd: "Buspon",
        ruhsatSahibi: "DEVA Holding A.Ş.",
        farmasotikFormOzet: "Kapsül (5 mg)",
        farmasotikFormDetay: "5 mg buspiron hidroklorür içeren sert kapsül.",
        mevcutBirimDozlar: [{ etiket: "5 mg Kapsül", bilesim: "5 mg buspiron HCl", ambalaj: "50 kapsül şişe/blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "opipramol",
      etkenMadde: "Opipramol (Opipramol dihidroklorür)",
      enName: "Opipramol",
      kategoriId: "anksiyolitikler",
      farmakolojikGrup: "Anksiyolitikler",
      altIlacGrubu: "Sigma Agonisti / Trisiklik Yapılı Anksiyolitik (WHO ATC: N06AA05)",
      atc: {
        kod: "N06AA05",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri", "N06AA05 — Opipramol"],
        whoDdd: "150 mg (0.15 g, Oral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Opipramol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "opipramol generalized anxiety somatoform sigma receptor safety",
      pubmedTitle: "Opipramol Anxiolytic Profile and Safety Considerations",
      kubPozolojiOzeti: [
        { durum: "Yaygın Anksiyete ve Somatoform Bozukluklar (Yetişkin)", kubBilgisi: "KÜB'de genellikle akşam 50 mg ile başlanıp günde 150–200 mg (bölünmüş dozlarda) aralığında kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Yaygın Anksiyete Bozukluğu ve Somatoform Bozukluklar", aciklama: "Gerilim, huzursuzluk ve psikosomatik yakınmaların eşlik ettiği durumlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Yapısal olarak trisikliklere benzese de serotonin/noradrenalin geri alımını inhibe etmez; güçlü sigma-1/sigma-2 reseptör agonizması ve H1 antagonizması gösterir.",
      farmakokinetikNotlar: ["WHO ATC sınıflandırmasında N06AA05 altında yer almakla birlikte Türkiye klinik pratiğinde başlıca anksiyolitik/somatoform endikasyonda kullanılır."],
      yayginYanEtkiler: [{ sistem: "MSS / Antikolinerjik", etkiler: "Yorgunluk, ağız kuruluğu, burun tıkanıklığı, baş dönmesi, hafif hipotansiyon" }],
      ciddiUyariListesi: [{ baslik: "Kardiyak İletim ve Antikolinerjik Riskler", onem: "yuksek", aciklama: "İletim kusurları, dar açılı glokom ve prostat hipertrofisinde dikkat gerektirir." }],
      ilacEtkilesimleri: [{ grup: "MAOİ'ler ve SSS Depresanları / Alkol", siddet: "Yüksek", mekanizmaVeEtki: "Sedasyon ve antikolinerjik/kardiyak etki artışı." }],
      kontrendikasyonlar: ["Opipramole veya dibenzazepinlere aşırı duyarlılık.", "Akut alkol/hipnotik zehirlenmesi, akut deliryum, dar açılı glokom, paralitik ileus, yüksek dereceli AV blok.", "MAOİ kullanımı."],
      hemsirelikBakimi: [{ baslik: "Sedasyon ve Araç Kullanımı Uyarısı", detay: "Özellikle başlangıçta yorgunluk ve reaksiyon yavaşlaması olabileceği hastaya anlatılır." }],
      hastaIzlemi: [{ parametre: "Sedasyon, Kan Basıncı ve Antikolinerjik Bulgular", zamanlama: "Başlangıç ve doz artışında", dikkatEdilecekler: "Baş dönmesi, üriner retansiyon, çarpıntı." }]
    }),
    brands: [
      {
        id: "insidon-opipramol",
        ticariAd: "Insidon",
        ruhsatSahibi: "EİP Eczacıbaşı İlaç Pazarlama A.Ş.",
        farmasotikFormOzet: "Kaplı tablet / Draje (50 mg)",
        farmasotikFormDetay: "50 mg opipramol dihidroklorür içeren kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "50 mg Kaplı Tablet", bilesim: "50 mg opipramol dihidroklorür", ambalaj: "30 kaplı tablet blister" }],
        digerTicariIsimler: []
      }
    ]
  },

  // ================= DUYGUDURUM DÜZENLEYİCİLER =================
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "lityum",
      etkenMadde: "Lityum karbonat",
      enName: "Lithium",
      kategoriId: "duygudurum-duzenleyiciler",
      farmakolojikGrup: "Duygudurum Düzenleyiciler",
      altIlacGrubu: "Klasik Duygudurum Düzenleyici (WHO ATC: N05AN01)",
      atc: {
        kod: "N05AN01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AN — Lityum", "N05AN01 — Lityum"],
        whoDdd: "24 mmol (Oral)"
      },
      dailyMedQuery: "lithium carbonate",
      pubmedQuery: "lithium toxicity therapeutic level monitoring renal thyroid nursing",
      pubmedTitle: "Lithium Narrow Therapeutic Index, Toxicity and Monitoring",
      kubPozolojiOzeti: [
        { durum: "Bipolar Bozukluk Mani ve İdame (Yetişkin)", kubBilgisi: "KÜB'de doz bireysel serum lityum düzeyine göre belirlenir (idame hedef genellikle 0.6–1.0/1.2 mEq/L; akut manide genellikle 900–1800 mg/gün aralığına kadar bölünmüş/tek doz)." }
      ],
      kullanimAlanlari: [
        { ad: "Bipolar Bozukluk (Akut Mani ve Koruyucu İdame)", aciklama: "Duygudurum epizodlarını ve intihar riskini azaltmada temel ajan.", dogrulandi: true },
        { ad: "Dirençli Majör Depresyonda Güçlendirme", aciklama: "Antidepresan tedaviye ek güçlendirme stratejisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "İntraselüler ikincil haberci yolaklarını (inozitol monofosfataz, GSK-3beta) modüle ederek nöroprotektif ve duygudurum dengeleyici etki gösterir.",
      farmakokinetikNotlar: ["Tamamen böbreklerden sodyuma benzer şekilde atılır; terapötik aralığı çok dardır (0.6–1.2 mEq/L). Dehidratasyon veya sodyum kaybı hızla toksisiteye yol açar."],
      yayginYanEtkiler: [
        { sistem: "Renal / Endokrin", etkiler: "Poliüri, polidipsi (nefrojenik diabetes insipidus), hipotiroidizm, kilo alımı" },
        { sistem: "Nörolojik / GİS", etkiler: "İnce el tremoru, hafif bulantı/ishal, lökositoz (benign)" }
      ],
      ciddiUyariListesi: [
        { baslik: "Dar Terapötik İndeks ve Lityum Toksisitesi (>1.5 mEq/L)", onem: "kritik", aciklama: "Kaba tremor, inatçı kusma/ishal, ataksi, dizartri, konfüzyon, nöbet ve böbrek yetmezliği gelişebilir; >2.0–2.5 mEq/L acil hemodiyaliz gerektirebilir." },
        { baslik: "Böbrek Fonksiyon Bozukluğu ve Teratojenite (Ebstein Anomalisi)", onem: "yuksek", aciklama: "Uzun dönemde eGFR düşüşü ve ilk trimesterde kardiyak anomali riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "NSAİİ'ler (İbuprofen, Diklofenak vb.), Tiyazid Diüretikler ve ACEİ/ARB'ler", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Renal lityum klirensini azaltarak serum lityum düzeyini toksik seviyelere yükseltir." },
        { grup: "SSRI'lar / Haloperidol / Karbamazepin", siddet: "Yüksek", mekanizmaVeEtki: "Serotonin sendromu ve nörotoksisite riski." }
      ],
      kontrendikasyonlar: ["Ağır böbrek yetmezliği, ciddi kardiyovasküler hastalık, Brugada sendromu.", "Belirgin sodyum eksikliği/dehidratasyon, Addison hastalığı.", "Emzirme."],
      hemsirelikBakimi: [
        { baslik: "12 Saatlik Çukur (Trough) Kan Alma Kuralı", detay: "Serum lityum düzeyi son dozdan tam 8–12 saat sonra (sabah dozundan hemen önce) alınmalıdır." },
        { baslik: "Sıvı, Tuz Dengesi ve Reçetesiz Ağrı Kesici Uyarısı", detay: "Hastaya yeterli su içmesi, tuz kısıtlaması yapmaması, ateş/kusma/ishalde ve NSAİİ (ağrı kesici) almadan önce hekime başvurması öğretilir." }
      ],
      hastaIzlemi: [
        { parametre: "Serum Lityum Düzeyi (12 saat çukur)", zamanlama: "Başlangıçta haftalık, dengede 3–6 ayda bir ve her doz/ilaç değişikliğinde", dikkatEdilecekler: "Hedef: ~0.6–1.2 mEq/L; >1.5 mEq/L toksisite." },
        { parametre: "Böbrek (Üre/Kreatinin/eGFR), Tiroid (TSH) ve Kalsiyum", zamanlama: "Başlangıçta ve 6 ayda bir", dikkatEdilecekler: "Hipotiroidizm, hiperkalsemi, eGFR düşüşü, poliüri." }
      ]
    }),
    brands: [
      {
        id: "lithuril-lityum-karbonat",
        ticariAd: "Lithuril",
        ruhsatSahibi: "Koçak Farma İlaç ve Kimya San. A.Ş.",
        farmasotikFormOzet: "Kapsül (300 mg)",
        farmasotikFormDetay: "300 mg lityum karbonat (yaklaşık 8.1 mmol Li+) içeren sert kapsül.",
        mevcutBirimDozlar: [{ etiket: "300 mg Kapsül", bilesim: "300 mg lityum karbonat", ambalaj: "100 kapsül şişe/blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "valproat",
      etkenMadde: "Valproik asit / Sodyum valproat",
      enName: "Valproic acid",
      kategoriId: "duygudurum-duzenleyiciler",
      farmakolojikGrup: "Duygudurum Düzenleyiciler",
      altIlacGrubu: "Antiepileptik Kökenli Duygudurum Düzenleyici",
      atc: {
        kod: "N03AG01",
        hiyerarsi: ["N — Sinir Sistemi", "N03 — Antiepileptikler", "N03AG — Yağ Asidi Türevleri", "N03AG01 — Valproik Asit"],
        whoDdd: "1500 mg (1.5 g, Oral / Parenteral / Rektal)"
      },
      dailyMedQuery: "valproic acid",
      pubmedQuery: "valproate teratogenicity hepatotoxicity pancreatitis hyperammonemia monitoring",
      pubmedTitle: "Valproate Teratogenicity, Hepatotoxicity and Clinical Monitoring",
      kubPozolojiOzeti: [
        { durum: "Bipolar Bozukluk Manik Epizodları (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde 750 mg başlangıç; serum düzeyi (50–100/125 mcg/ml) ve yanıta göre titre edilir." }
      ],
      kullanimAlanlari: [
        { ad: "Bipolar Bozukluk Manik Epizodları ve İdame", aciklama: "Akut mani ve duygudurum stabilizasyonu.", dogrulandi: true },
        { ad: "Epilepsi ve Migren Profilaksisi (Form/KÜB'e Göre)", aciklama: "Nörolojik ana endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA transaminazı inhibe ederek beyin GABA düzeylerini artırır ve voltaj kapılı sodyum/T-tipi kalsiyum kanallarını bloke eder.",
      farmakokinetikNotlar: ["Geniş spektrumlu enzim inhibitörüdür; özellikle lamotrijinin glukuronidasyonunu belirgin inhibe ederek lamotrijin düzeyini iki katına çıkarır."],
      yayginYanEtkiler: [
        { sistem: "Metabolik / GİS / Dermatolojik", etkiler: "Kilo alımı, bulantı/dispepsi, saç dökülmesi (alopesi), tremor, trombositopeni" }
      ],
      ciddiUyariListesi: [
        { baslik: "Yüksek Teratojenite ve Gebelik Önleme Programı (TİTCK Kısıtlaması)", onem: "kritik", aciklama: "Nöral tüp defektleri (spina bifida) ve nörogelişimsel bozukluk (otizm/düşük IQ) riski çok yüksektir; doğurganlık çağındaki kadınlarda gebelikte kontrendikedir ve özel risk onay formu gerektirir." },
        { baslik: "Fatal Hepatotoksisite ve Akut Pankreatit", onem: "kritik", aciklama: "Özellikle ilk 6 ayda karaciğer yetmezliği ve şiddetli karın ağrısı/kusma ile giden pankreatit." },
        { baslik: "Hiperamonyemik Ensefalopati", onem: "yuksek", aciklama: "Normal KCFT varlığında bile konfüzyon, letarji ve kusma gelişebilir (serum amonyak bakılmalıdır)." }
      ],
      ilacEtkilesimleri: [
        { grup: "Lamotrijin", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Lamotrijin düzeyini yükselterek Stevens-Johnson sendromu riskini katlar (özel düşük titrasyon gerekir)." },
        { grup: "Karbapenem Antibiyotikler (Meropenem vb.)", siddet: "Kontrendike / Yüksek", mekanizmaVeEtki: "Valproat kan düzeyini hızla %60–100 düşürür." }
      ],
      kontrendikasyonlar: ["Akut veya kronik hepatit, ağır karaciğer hastalığı öyküsü, üre döngüsü bozuklukları, mitokondriyal bozukluklar.", "Bipolar bozuklukta gebelik (ve etkili kontrasepsiyon olmayan doğurgan çağ kadınları)."],
      hemsirelikBakimi: [
        { baslik: "Doğurganlık Çağı ve Risk Bilgilendirmesi", detay: "Üreme çağındaki kadın hastalarda gebelik testi ve güvenilir doğum kontrolü sorgulaması yapılır." },
        { baslik: "Chrono / Enterik Tablet Bütünlüğü", detay: "Uzatılmış salımlı (Chrono) ve enterik kaplı formlar çiğnenmeden yutulur." }
      ],
      hastaIzlemi: [
        { parametre: "KCFT (ALT/AST), Hemogram (Trombosit), Amonyak ve Serum Valproat", zamanlama: "Başlangıçta, ilk 6 ayda sık ve sonra periyodik", dikkatEdilecekler: "Sarılık, kolay morarma, şiddetli karın ağrısı, açıklanamayan letarji." }
      ]
    }),
    brands: [
      {
        id: "depakin-valproik-asit",
        ticariAd: "Depakin / Depakin Chrono",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti.",
        farmasotikFormOzet: "Chrono uzun etkili tablet (300, 500 mg), Enterik tablet (500 mg), Oral çözelti (%20) ve IV flakon (400 mg)",
        farmasotikFormDetay: "Çoklu oral ve parenteral formlara sahip referans sodyum valproat/valproik asit ürünü.",
        mevcutBirimDozlar: [
          { etiket: "Chrono BT 300 mg / 500 mg Tablet", bilesim: "Sodyum valproat + valproik asit (uzun etkili)", ambalaj: "30 tablet şişe/blister" },
          { etiket: "500 mg Enterik Tablet & %20 Oral Çözelti & 400 mg IV", bilesim: "Sodyum valproat", ambalaj: "Blister / Şişe / Flakon" }
        ],
        digerTicariIsimler: [{ ad: "Convulex", firma: "Liba Laboratuarları", kayitId: "convulex-valproik-asit" }]
      },
      {
        id: "convulex-valproik-asit",
        ticariAd: "Convulex",
        ruhsatSahibi: "Liba Laboratuarları A.Ş.",
        farmasotikFormOzet: "Enterik/CR tablet veya kapsül (300, 500 mg) ve Şurup (50 mg/ml)",
        farmasotikFormDetay: "Eşdeğer valproat oral katı ve pediyatrik şurup formları.",
        mevcutBirimDozlar: [
          { etiket: "300 mg / 500 mg Tablet-Kapsül (CR/Enterik)", bilesim: "Sodyum valproat / valproik asit", ambalaj: "Blister ambalaj" },
          { etiket: "50 mg/ml Şurup", bilesim: "Sodyum valproat", ambalaj: "Şişe" }
        ],
        digerTicariIsimler: [{ ad: "Depakin", firma: "Sanofi", kayitId: "depakin-valproik-asit" }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "lamotrijin",
      etkenMadde: "Lamotrijin",
      enName: "Lamotrigine",
      kategoriId: "duygudurum-duzenleyiciler",
      farmakolojikGrup: "Duygudurum Düzenleyiciler",
      altIlacGrubu: "Bipolar Depresyon / İdame Antikonvülsan",
      atc: {
        kod: "N03AX09",
        hiyerarsi: ["N — Sinir Sistemi", "N03 — Antiepileptikler", "N03AX — Diğer Antiepileptikler", "N03AX09 — Lamotrijin"],
        whoDdd: "300 mg (0.3 g, Oral)"
      },
      dailyMedQuery: "lamotrigine",
      pubmedQuery: "lamotrigine Stevens-Johnson syndrome titration valproate nursing",
      pubmedTitle: "Lamotrigine Rash Prevention, Slow Titration and Safety",
      kubPozolojiOzeti: [
        { durum: "Bipolar Bozukluk Depresif Epizod Önleme (Yetişkin)", kubBilgisi: "KÜB'de SJS riski nedeniyle zorunlu yavaş titrasyon uygulanır (monoterapide 1–2. hafta 25 mg/gün, hedef genellikle 200 mg/gün; valproat ile birlikte yarı doz 12.5 mg/gün veya gün aşırı 25 mg başlangıç!)." }
      ],
      kullanimAlanlari: [
        { ad: "Bipolar I Bozukluk (Depresif Epizodların Önlenmesi)", aciklama: "Özellikle bipolar depresyon ağırlıklı seyirde idame tedavisi.", dogrulandi: true },
        { ad: "Epilepsi", aciklama: "Fokal ve jeneralize nöbetler.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Voltaj kapılı sodyum kanallarını stabilize ederek aşırı glutamat ve aspartat salımını azaltır.",
      farmakokinetikNotlar: ["Valproat lamotrijin klirensini yarıya indirirken, karbamazepin ve östrojen içeren oral kontraseptifler klirensi artırarak düzeyi düşürür."],
      yayginYanEtkiler: [{ sistem: "MSS / Deri", etkiler: "Baş ağrısı, baş dönmesi, çift görme, uykusuzluk, benign döküntü, bulantı" }],
      ciddiUyariListesi: [
        { baslik: "Stevens-Johnson Sendromu (SJS) / Toksik Epidermal Nekroliz (TEN) — Kutu Uyarısı", onem: "kritik", aciklama: "İlk 2–8 haftada hızlı doz artışında veya valproatla birlikte kullanımda ölümcül cilt reaksiyonları gelişebilir; her yeni döküntü acil değerlendirilmeli ve aksi kanıtlanmadıkça ilaç kesilmelidir." },
        { baslik: "Hemofagositik Lenfohistiyositoz (HLH) ve Aseptik Menenjit", onem: "yuksek", aciklama: "Ateş, lenfadenopati, organomegali veya ense sertliği halinde acil değerlendirme gerekir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Valproat", siddet: "Ciddi Etkileşim (Doz Yarıya İndirilmeli)", mekanizmaVeEtki: "SJS/TEN riskini dramatik artırır; titrasyon şeması mutlaka valproat uyumlu olmalıdır." },
        { grup: "Östrojen İçeren Oral Kontraseptifler & Karbamazepin", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Lamotrijin düzeyini %50'ye kadar düşürebilir." }
      ],
      kontrendikasyonlar: ["Lamotrijine aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Yavaş Titrasyon ve 5 Gün Kesinti Kuralı", detay: "Başlangıç doz şeması sıkı takip edilir; ilaç >5 gün kesildiyse aynı yüksek dozdan devam edilmez, yeniden 25 mg titrasyonuna dönülmesi hekime sorulur." },
        { baslik: "Döküntü Acil Eylem Eğitimi", detay: "Hastaya ateş, ağız/göz mukozasında yara veya herhangi bir cilt döküntüsü gelişirse ilacı alıp beklememesi, derhal doktora başvurması öğretilir." }
      ],
      hastaIzlemi: [{ parametre: "Cilt/Mukoza Muayenesi ve Ateş/Lenfadenopati", zamanlama: "İlk 8 haftada her vizitte", dikkatEdilecekler: "Eritematöz/veziküler döküntü, oral aft, konjunktivit." }]
    }),
    brands: [
      {
        id: "lamictal-lamotrijin",
        ticariAd: "Lamictal / Lamictal DC",
        ruhsatSahibi: "GlaxoSmithKline (GSK) İlaçları San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Çözünür/çiğneme tableti (2, 5, 25, 50, 100, 200 mg)",
        farmasotikFormDetay: "Düşük doz titrasyon basamaklarını (2, 5, 25 mg) da içeren Lamictal DC tabletler.",
        mevcutBirimDozlar: [{ etiket: "2 / 5 / 25 / 50 / 100 / 200 mg DC Tablet", bilesim: "Belirtilen güçte lamotrijin", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: [{ ad: "Lamotrin", firma: "ilgili jenerik", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "karbamazepin",
      etkenMadde: "Karbamazepin",
      enName: "Carbamazepine",
      kategoriId: "duygudurum-duzenleyiciler",
      farmakolojikGrup: "Duygudurum Düzenleyiciler",
      altIlacGrubu: "Karboksamid Türevi Antikonvülsan / Duygudurum Düzenleyici",
      atc: {
        kod: "N03AF01",
        hiyerarsi: ["N — Sinir Sistemi", "N03 — Antiepileptikler", "N03AF — Karboksamid Türevleri", "N03AF01 — Karbamazepin"],
        whoDdd: "1000 mg (1 g, Oral / Rektal)"
      },
      dailyMedQuery: "carbamazepine",
      pubmedQuery: "carbamazepine HLA-B 1502 aplastic anemia agranulocytosis autoinduction hyponatremia",
      pubmedTitle: "Carbamazepine Autoinduction, Hematologic Toxicity and SJS",
      kubPozolojiOzeti: [
        { durum: "Bipolar Bozukluk ve Akut Mani (Yetişkin)", kubBilgisi: "KÜB'de genellikle 400 mg/gün bölünmüş başlangıç; otoindüksiyon sonrası 400–1200 mg/gün (maks. 1600 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Bipolar Bozukluk (Akut Mani ve İdame)", aciklama: "Lityuma yanıt vermeyen veya tolere edemeyen olgularda.", dogrulandi: true },
        { ad: "Epilepsi ve Trigeminal Nevralji", aciklama: "KÜB onaylı nörolojik endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Voltaj kapılı sodyum kanallarını inaktif durumda stabilize ederek nöronal tekrarlayan ateşlemeyi baskılar.",
      farmakokinetikNotlar: ["Kendi metabolizmasını indükler (otoindüksiyon — ilk 3–5 haftada yarılanma ömrü kısalır ve doz ayarı gerekir).", "Çok güçlü pan-CYP indükleyicisidir (CYP3A4, 1A2, 2C9, 2C19); onlarca ilacın düzeyini düşürür."],
      yayginYanEtkiler: [{ sistem: "MSS / GİS", etkiler: "Baş dönmesi, diplopi (çift görme), ataksi, uyku hali, bulantı, hiponatremi" }],
      ciddiUyariListesi: [
        { baslik: "Aplastik Anemi ve Agranülositoz (Kutu Uyarısı)", onem: "kritik", aciklama: "Kemik iliği baskılanması nedeniyle başlangıçta ve düzenli tam kan sayımı izlemi gerekir." },
        { baslik: "SJS / TEN (HLA-B*1502 Riski) & Hiponatremi", onem: "kritik", aciklama: "Riskli etnik kökenlerde genotipleme; SIADH'a bağlı hiponatremi ve AV blok riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "Oral Kontraseptifler, Ketiapin, Risperidon, Aripiprazol, Klozapin, Varfarin", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Güçlü CYP indüksiyonu ile eşzamanlı ilaçların etkinliğini ciddi oranda azaltır; klozapinle kemik iliği riski nedeniyle kontrendikedir." },
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "14 gün arındırma süresi gerektirir." }
      ],
      kontrendikasyonlar: ["Karbamazepine veya TSA'lara aşırı duyarlılık.", "Atriyoventriküler (AV) blok.", "Kemik iliği depresyonu veya hepatik porfiri öyküsü.", "MAOİ ve vorikonazol ile eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Eşzamanlı İlaç ve Doğum Kontrolü Uyarısı", detay: "Doğum kontrol haplarının etkinliğini azaltabileceği ve greyfurt suyunun karbamazepin düzeyini artıracağı hastaya anlatılır." },
        { baslik: "CR Divitab Uygulaması", detay: "Tegretol CR tabletler çentikten bölünebilir ancak ezilmemeli ve çiğnenmemelidir." }
      ],
      hastaIzlemi: [
        { parametre: "CBC (Hemogram), KCFT, Serum Sodyum ve İlaç Düzeyi (4–12 mcg/ml)", zamanlama: "Başlangıçta, ilk aylarda sık ve sonra 3–6 ayda bir", dikkatEdilecekler: "Ateş, boğaz ağrısı, peteşi, çift görme, konfüzyon." }
      ]
    }),
    brands: [
      {
        id: "tegretol-karbamazepin",
        ticariAd: "Tegretol / Tegretol CR",
        ruhsatSahibi: "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (200 mg), CR Divitab (200, 400 mg) ve Süspansiyon (100 mg/5 ml)",
        farmasotikFormDetay: "Anlık salımlı tablet, değiştirilmiş salımlı CR Divitab ve oral süspansiyon formları.",
        mevcutBirimDozlar: [
          { etiket: "200 mg Tablet / CR 200–400 mg Divitab", bilesim: "200 mg veya 400 mg karbamazepin", ambalaj: "Blister ambalaj" },
          { etiket: "100 mg/5 ml Oral Süspansiyon", bilesim: "5 ml'de 100 mg karbamazepin", ambalaj: "Şişe" }
        ],
        digerTicariIsimler: [{ ad: "Karbalex", firma: "Gerot / ilgili jenerik", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "okskarbazepin",
      etkenMadde: "Okskarbazepin",
      enName: "Oxcarbazepine",
      kategoriId: "duygudurum-duzenleyiciler",
      farmakolojikGrup: "Duygudurum Düzenleyiciler",
      altIlacGrubu: "Karboksamid Türevi (Karbamazepin Keton Analoğu)",
      atc: {
        kod: "N03AF02",
        hiyerarsi: ["N — Sinir Sistemi", "N03 — Antiepileptikler", "N03AF — Karboksamid Türevleri", "N03AF02 — Okskarbazepin"],
        whoDdd: "1000 mg (1 g, Oral)"
      },
      dailyMedQuery: "oxcarbazepine",
      pubmedQuery: "oxcarbazepine hyponatremia cross hypersensitivity carbamazepine monitoring",
      pubmedTitle: "Oxcarbazepine Hyponatremia and Tolerability Profile",
      kubPozolojiOzeti: [
        { durum: "Epilepsi (TİTCK KÜB) / Bipolar Alternatif Kullanım", kubBilgisi: "KÜB'de epilepside günde 600 mg (300 mg x 2) başlangıç; idame 600–2400 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Fokal Nöbetler (TİTCK KÜB Onaylı)", aciklama: "Monoterapi veya ek tedavi.", dogrulandi: true },
        { ad: "Bipolar Bozukluk (Klinik Pratik / Off-Label Alternatif)", aciklama: "Karbamazepini tolere edemeyenlerde daha az ilaç etkileşimi nedeniyle tercih edilebilir (KÜB dışı durum not edilir).", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Aktif monohidroksi türevine (MHD) dönüşerek voltaj kapılı sodyum kanallarını bloke eder.",
      farmakokinetikNotlar: ["Otoindüksiyon yapmaz ve CYP indüksiyonu karbamazepinden çok daha azdır; ancak hiponatremi riski karbamazepinden bile daha yüksek olabilir."],
      yayginYanEtkiler: [{ sistem: "MSS / Elektrolit", etkiler: "Baş dönmesi, somnolans, diplopi, yorgunluk, bulantı, hiponatremi" }],
      ciddiUyariListesi: [
        { baslik: "Klinik Olarak Belirgin Hiponatremi (<125 mmol/L)", onem: "kritik", aciklama: "Özellikle ilk 3 ayda, yaşlılarda ve diüretik/SSRI kullananlarda ağır hiponatremi gelişebilir." },
        { baslik: "Karbamazepin ile Çapraz Aşırı Duyarlılık (%25–30) ve SJS/TEN", onem: "yuksek", aciklama: "Karbamazepine alerjisi olanlarda dikkatle değerlendirilmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Oral Kontraseptifler & Diüretikler / SSRI'lar", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Hormonal kontrasepsiyon etkinliğini azaltabilir; diüretik/SSRI ile hiponatremi artar." }
      ],
      kontrendikasyonlar: ["Okskarbazepine veya eslikarbazepine aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Hiponatremi Belirtileri İzlemi", detay: "İlk 3 ayda baş ağrısı, bulantı, letarji, konfüzyon ve denge bozukluğu hiponatremi açısından izlenir." }
      ],
      hastaIzlemi: [{ parametre: "Serum Sodyum Düzeyi", zamanlama: "Başlangıçta, 2. haftada ve ilk 3 ayda aylık", dikkatEdilecekler: "Na+ <125 mmol/L, nörolojik kötüleşme." }]
    }),
    brands: [
      {
        id: "trileptal-okskarbazepin",
        ticariAd: "Trileptal",
        ruhsatSahibi: "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Film tablet (150, 300, 600 mg) ve Oral süspansiyon (60 mg/ml)",
        farmasotikFormDetay: "150, 300, 600 mg film kaplı tablet ve 60 mg/ml oral süspansiyon.",
        mevcutBirimDozlar: [
          { etiket: "150 / 300 / 600 mg Film Tablet", bilesim: "Belirtilen güçte okskarbazepin", ambalaj: "50 tablet blister" },
          { etiket: "60 mg/ml Oral Süspansiyon", bilesim: "1 ml'de 60 mg okskarbazepin", ambalaj: "250 ml şişe" }
        ],
        digerTicariIsimler: []
      }
    ]
  }
];

function getAnksiyolitikVeDuygudurumRecords() {
  const records = [];
  for (const item of SUBSTANCES) {
    for (const brand of item.brands) {
      records.push(buildBrandRecord(item.profile, brand));
    }
  }
  return records;
}

module.exports = { getAnksiyolitikVeDuygudurumRecords };
