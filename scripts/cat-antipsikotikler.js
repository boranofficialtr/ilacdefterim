"use strict";

const { createSubstanceProfile, buildBrandRecord } = require("./data-helpers");

// Türkiye'de ketiapin içeren ticari isimler (TİTCK kayıtlı ürünlerin ilaç veri siteleriyle çapraz kontrolü).
// XR = uzatılmış salımlı form; yalnızca birden fazla kaynakta XR formu görülenlere XR eklenmiştir.
const KETIAPIN_MARKALARI = [
  { ad: "Seroquel", firma: "AstraZeneca İlaç", kayitId: "seroquel-ketiapin" },
  { ad: "Seroquel XR", firma: "AstraZeneca İlaç", kayitId: null },
  { ad: "Cedrina", firma: "Sanovel İlaç", kayitId: "cedrina-ketiapin" },
  { ad: "Cedrina XR", firma: "Sanovel İlaç", kayitId: null },
  { ad: "Ketilept", firma: "Farma-Tek İlaç", kayitId: null },
  { ad: "Gyrex", firma: "Santa Farma İlaç", kayitId: null },
  { ad: "Ankep", firma: "Angelini İlaç", kayitId: null },
  { ad: "Ketap", firma: "Helba İlaç", kayitId: null },
  { ad: "Ketya", firma: "Abdi İbrahim İlaç", kayitId: null },
  { ad: "Ketya XR", firma: "Abdi İbrahim İlaç", kayitId: null },
  { ad: "Quelept", firma: "İlko İlaç", kayitId: null },
  { ad: "Quelept XR", firma: "İlko İlaç", kayitId: null },
  { ad: "Quet", firma: "Deva Holding", kayitId: null },
  { ad: "Quet XR", firma: "Deva Holding", kayitId: null },
  { ad: "Sequa", firma: "Neutec İlaç", kayitId: null },
  { ad: "Serex", firma: "Gensenta İlaç", kayitId: null },
  { ad: "Keday XR", firma: "Nobel İlaç", kayitId: null },
  { ad: "Quetamin", firma: "Humanis Sağlık", kayitId: null }
];

function ketiapinMuadilleri(haricAdlar) {
  return KETIAPIN_MARKALARI.filter((m) => !haricAdlar.includes(m.ad)).map((m) => ({ ...m }));
}


const SUBSTANCES = [
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "risperidon",
      etkenMadde: "Risperidon",
      enName: "Risperidone",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik (İkinci Kuşak) Antipsikotikler",
      atc: {
        kod: "N05AX08",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AX — Diğer Antipsikotikler", "N05AX08 — Risperidon"],
        whoDdd: "5 mg (Oral), 2.7 mg (Parenteral depo)"
      },
      dailyMedQuery: "risperidone",
      pubmedQuery: "risperidone hyperprolactinemia EPS metabolic monitoring",
      pubmedTitle: "Risperidone Metabolic, Endocrine and EPS Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve Bipolar Mani (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde 2 mg başlangıç, yanıt göre günde 4–6 mg olağan idame aralığı kayıtlıdır (yaşlılarda daha düşük başlangıç)." },
        { durum: "Demanslı Hastalarda İnatçı Agresyon / Otizm İrritabilitesi", kubBilgisi: "KÜB'de kısa süreli ve düşük doz sınırlarıyla tanımlıdır; demans ilişkili psikozda mortalite riski uyarısı mevcuttur." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Akut ve idame şizofreni tedavisi.", dogrulandi: true },
        { ad: "Bipolar Bozukluk Manik Epizodları", aciklama: "Orta-şiddetli manik dönemler.", dogrulandi: true },
        { ad: "Demanslı Hastalarda Agresyon / Çocuk-Ergen Davranım Bozukluğu", aciklama: "KÜB kapsamındaki kısa süreli/seçili endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Güçlü serotonin 5-HT2A ve dopamin D2 reseptör antagonistidir; alfa-1, alfa-2 adrenerjik ve H1 reseptörlerine de afinite gösterir.",
      farmakokinetikNotlar: ["CYP2D6 üzerinden aktif metaboliti 9-hidroksirisperidona (paliperidon) dönüşür.", "Atipik antipsikotikler arasında hiperprolaktinemi ve doza bağımlı EPS riski görece yüksektir."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik", etkiler: "Parkinsonizm, akatizi, sedasyon, baş ağrısı, uykusuzluk" },
        { sistem: "Endokrin / Metabolik", etkiler: "Prolaktin artışı (galaktore, amenore, jinekomasti), kilo alımı, iştah artışı" },
        { sistem: "KVS", etkiler: "Ortostatik hipotansiyon, taşikardi" }
      ],
      ciddiUyariListesi: [
        { baslik: "Demans İlişkili Psikozlu Yaşlılarda Mortalite Artışı", onem: "kritik", aciklama: "Serebrovasküler olaylar ve ani kardiyak/enfeksiyöz ölüm riskinde artış nedeniyle demanslı yaşlılarda dikkatle sınırlandırılır." },
        { baslik: "Nöroleptik Malign Sendrom (NMS) ve Tardif Diskinezi", onem: "kritik", aciklama: "Hipertermi, kas rijiditesi, otonomik dengesizlik ve CK artışı halinde ilaç derhal kesilir." },
        { baslik: "Hiperprolaktinemi, Metabolik Sendrom ve QTc", onem: "yuksek", aciklama: "Glukoz/lipid artışı, amenore/osteopeni ve nadiren priapizm veya QT uzaması." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin)", siddet: "Yüksek", mekanizmaVeEtki: "Aktif antipsikotik fraksiyonu artırarak EPS riskini yükseltir." },
        { grup: "Karbamazepin (CYP3A4 İndükleyici) & Levodopa/Dopamin Agonistleri", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Karbamazepin risperidon düzeyini düşürür; dopamin agonistlerinin etkisini antagonize eder." }
      ],
      kontrendikasyonlar: ["Risperidon, paliperidon veya yardımcı maddelere aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Ortostatik Hipotansiyon Önlemi", detay: "İlk dozlarda ve doz artışlarında yatar-oturur-ayakta tansiyon ölçülerek düşme önlenir." },
        { baslik: "Oral Çözelti Karıştırma Kuralı", detay: "Risperidon oral solüsyon su, portakal suyu veya sütle karıştırılabilir; çay veya kola ile karıştırılmamalıdır (çökelme yapabilir)." }
      ],
      hastaIzlemi: [
        { parametre: "EPS / AIMS, Kilo, Açlık Glukoz ve Lipid", zamanlama: "Başlangıçta, 3. ayda ve yıllık", dikkatEdilecekler: "İstemsiz ağız-dil hareketleri, katılık, hızlı kilo artışı, polidipsi." },
        { parametre: "Prolaktin İlişkili Bulgular", zamanlama: "İzlem vizitlerinde", dikkatEdilecekler: "Adet düzensizliği, galaktore, cinsel işlev bozukluğu." }
      ]
    }),
    brands: [
      {
        id: "risperdal-risperidon",
        ticariAd: "Risperdal",
        ruhsatSahibi: "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film tablet (1, 2, 3, 4 mg) ve Oral çözelti (1 mg/ml)",
        farmasotikFormDetay: "Oral tablet ve 1 mg/ml pipetli oral çözelti formları (uzun etkili Risperdal Consta flakon formu da TİTCK geçmiş kayıtlarında yer alır).",
        mevcutBirimDozlar: [
          { etiket: "1 mg / 2 mg / 3 mg / 4 mg Tablet", bilesim: "Belirtilen güçte risperidon", ambalaj: "Blister ambalaj" },
          { etiket: "1 mg/ml Oral Çözelti", bilesim: "1 ml'de 1 mg risperidon", ambalaj: "30 ml / 100 ml şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Rileptid", firma: "ilgili jenerik", kayitId: null },
          { ad: "Ricus", firma: "ilgili jenerik", kayitId: null },
          { ad: "Restela", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "paliperidon",
      etkenMadde: "Paliperidon / Paliperidon palmitat",
      enName: "Paliperidone",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik (İkinci Kuşak) Antipsikotikler",
      atc: {
        kod: "N05AX13",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AX — Diğer", "N05AX13 — Paliperidon"],
        whoDdd: "6 mg (Oral), 2.5 mg (Parenteral depo)"
      },
      dailyMedQuery: "paliperidone",
      pubmedQuery: "paliperidone palmitate long-acting injectable nursing administration",
      pubmedTitle: "Paliperidone Oral ER and Long-Acting Injectable Safety",
      kubPozolojiOzeti: [
        { durum: "Şizofreni / Şizoaffektif Bozukluk (Oral ER)", kubBilgisi: "KÜB'de genellikle sabahları günde 1 kez 6 mg (3–12 mg/gün aralığı)." },
        { durum: "Şizofreni İdame (Depo IM - Xeplion)", kubBilgisi: "KÜB'de 1. gün 150 mg ve 8. gün 100 mg deltoid yükleme sonrası aylık (25–150 mg) deltoid veya gluteal IM enjeksiyon." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Yetişkinlerde akut ve idame şizofreni tedavisi.", dogrulandi: true },
        { ad: "Şizoaffektif Bozukluk (Oral ER)", aciklama: "Monoterapi veya duygudurum düzenleyici/antidepresana ek olarak.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Risperidonun birincil aktif metaboliti (9-hidroksirisperidon) olup D2 ve 5-HT2A reseptör antagonizması ile etki gösterir.",
      farmakokinetikNotlar: ["Büyük oranda değişmeden böbrekler yoluyla atılır (karaciğer CYP450 etkileşimleri minimaldir; böbrek fonksiyonu kritiktir).", "OROS (Invega) tabletler dışkıda boş kabuk olarak atılabilir."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik / Endokrin", etkiler: "Akatizi, parkinsonizm, sedasyon, hiperprolaktinemi, kilo alımı" },
        { sistem: "Lokal (Depo)", etkiler: "Enjeksiyon bölgesinde ağrı veya endürasyon" }
      ],
      ciddiUyariListesi: [
        { baslik: "Demanslı Yaşlılarda Mortalite Artışı & NMS", onem: "kritik", aciklama: "Serebrovasküler olay, NMS ve tardif diskinezi riski." },
        { baslik: "Oral Tolerabilite Testi (Depo Öncesi)", onem: "yuksek", aciklama: "Daha önce oral risperidon veya paliperidon kullanmamış hastalarda depo enjeksiyon öncesi oral toleransın değerlendirilmesi gerekir." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Uzatan İlaçlar ve Santral Depresanlar", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Aditif QTc uzaması ve sedasyon/ortostatik hipotansiyon." },
        { grup: "Karbamazepin", siddet: "Orta", mekanizmaVeEtki: "P-gp indüksiyonu ile paliperidon klirensini artırabilir." }
      ],
      kontrendikasyonlar: ["Paliperidon veya risperidona aşırı duyarlılık.", "Oral ER formu için ciddi gastrointestinal darlık (özofagus/barsak obstrüksiyonu) öyküsü."],
      hemsirelikBakimi: [
        { baslik: "Depo Enjeksiyon Uygulama Tekniği", detay: "Xeplion kullanıma hazır enjektör enjeksiyon öncesi en az 10 saniye kuvvetlice çalkalanmalı, yalnızca derin IM (deltoid veya gluteal; yükleme deltoide) uygulanmalı ve kesinlikle IV/SC verilmemelidir." },
        { baslik: "Oral ER Tablet Bütünlüğü", detay: "Invega tabletler ezilmemeli, bölünmemeli, bütün yutulmalıdır; boş tablet kabuğunun dışkıda görülmesi normaldir." }
      ],
      hastaIzlemi: [
        { parametre: "Böbrek Fonksiyonu (CrCl/eGFR) ve Enjeksiyon Takvimi", zamanlama: "Başlangıçta ve aylık enjeksiyon öncesi", dikkatEdilecekler: "CrCl <50 ml/dk ise depo kontrendike/doz ayarı gerekir." },
        { parametre: "Metabolik Panel, Prolaktin ve EPS", zamanlama: "Periyodik", dikkatEdilecekler: "Akatizi, kilo artışı, galaktore." }
      ]
    }),
    brands: [
      {
        id: "invega-paliperidon",
        ticariAd: "Invega",
        ruhsatSahibi: "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Uzatılmış salımlı tablet (3, 6, 9, 12 mg)",
        farmasotikFormDetay: "OROS ozmotik salım teknolojili uzatılmış salımlı tablet.",
        mevcutBirimDozlar: [{ etiket: "3 mg / 6 mg / 9 mg / 12 mg ER Tablet", bilesim: "3, 6, 9 veya 12 mg paliperidon", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [{ ad: "Xeplion (depo IM formu)", firma: "Johnson & Johnson", kayitId: "xeplion-paliperidon-palmitat" }]
      },
      {
        id: "xeplion-paliperidon-palmitat",
        ticariAd: "Xeplion",
        ruhsatSahibi: "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Uzun salımlı IM enjeksiyonluk süspansiyon (25–150 mg)",
        farmasotikFormDetay: "Ayda 1 kez uygulanan kullanıma hazır enjektör içinde depo IM süspansiyon (Türkiye'de 3 aylık Trevicta formu da bulunabilmektedir).",
        mevcutBirimDozlar: [{ etiket: "25 / 50 / 75 / 100 / 150 mg Kullanıma Hazır Enjektör", bilesim: "Paliperidona eşdeğer paliperidon palmitat", ambalaj: "1 kullanıma hazır enjektör + 2 iğne" }],
        digerTicariIsimler: [
          { ad: "Invega (oral ER)", firma: "Johnson & Johnson", kayitId: "invega-paliperidon" },
          { ad: "Trevicta (3 aylık depo formu)", firma: "Johnson & Johnson", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "olanzapin",
      etkenMadde: "Olanzapin",
      enName: "Olanzapine",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik (İkinci Kuşak) Antipsikotikler",
      atc: {
        kod: "N05AH03",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AH — Diazepinler, Oksazepinler, Tiyazepinler", "N05AH03 — Olanzapin"],
        whoDdd: "10 mg (Oral / Parenteral / Depo)"
      },
      dailyMedQuery: "olanzapine",
      pubmedQuery: "olanzapine metabolic syndrome weight gain diabetes monitoring",
      pubmedTitle: "Olanzapine Metabolic Toxicity, Post-Injection Syndrome and Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve Bipolar Mani / İdame (Yetişkin)", kubBilgisi: "KÜB'de şizofreni için genellikle günde 10 mg, akut mani için günde 15 mg (veya kombinasyonda 10 mg) başlangıç; olağan aralık 5–20 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Akut ve uzun süreli idame tedavi.", dogrulandi: true },
        { ad: "Bipolar Bozukluk", aciklama: "Orta-şiddetli manik epizodlar ve rekürrens önleme.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin 5-HT2A/2C, dopamin D1–D4, histamin H1 ve muskarinik reseptör antagonisti olan tiyenobenzodiazepin türevidir.",
      farmakokinetikNotlar: ["Ağırlıklı CYP1A2 üzerinden metabolize olur; sigara içimi CYP1A2'yi indükleyerek olanzapin düzeyini düşürür, sigaranın bırakılması düzeyi yükseltebilir."],
      yayginYanEtkiler: [
        { sistem: "Metabolik", etkiler: "Belirgin kilo alımı, iştah artışı, hiperglisemi, dislipidemi (en yüksek metabolik riskli ajanlardandır)" },
        { sistem: "MSS / Antikolinerjik", etkiler: "Somnolans, ağız kuruluğu, kabızlık, ortostatik hipotansiyon, geçici ALT/AST yükselmesi" }
      ],
      ciddiUyariListesi: [
        { baslik: "Ağır Metabolik Sendrom ve Diyabetik Ketoasidoz", onem: "kritik", aciklama: "Hızlı kilo artışı, insülin direnci, yeni başlangıçlı diyabet ve hipertrigliseridemi gelişebilir." },
        { baslik: "Demanslı Yaşlılarda Mortalite & DRESS Sendromu", onem: "kritik", aciklama: "Demans psikozunda kontrendike/yüksek risk; nadir eozinofili ve sistemik semptomlarla ilaç reaksiyonu (DRESS)." },
        { baslik: "Parenteral Benzodiazepin Etkileşimi", onem: "yuksek", aciklama: "IM olanzapin ile parenteral benzodiazepinin eşzamanlı verilmesi ağır kardiyorespiratuvar depresyona yol açabilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)", siddet: "Yüksek", mekanizmaVeEtki: "Olanzapin kan düzeyini belirgin artırır." },
        { grup: "Sigara / Karbamazepin", siddet: "Orta", mekanizmaVeEtki: "CYP1A2 indüksiyonu ile olanzapin düzeyini düşürür." },
        { grup: "Parenteral Benzodiazepinler", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Aşırı sedasyon ve solunum/dolaşım depresyonu riski." }
      ],
      kontrendikasyonlar: ["Olanzapine aşırı duyarlılık.", "Bilinen dar açılı glokom riski (KÜB)."],
      hemsirelikBakimi: [
        { baslik: "Metabolik İzlem ve Diyet Danışmanlığı", detay: "Tedavi başlangıcında kilo, bel çevresi ve açlık kan şekeri kaydedilir; hastaya yüksek kalorili atıştırmalıklardan kaçınma ve fiziksel aktivite eğitimi verilir." },
        { baslik: "Sigara Değişikliği Sorgulaması", detay: "Yatan hastada sigaranın aniden kesilmesi olanzapin sedasyonunu/toksisitesini artırabileceğinden gözlem sıklaştırılır." }
      ],
      hastaIzlemi: [
        { parametre: "Kilo, BKİ, Bel Çevresi, Açlık Glukoz/HbA1c ve Lipid Paneli", zamanlama: "Başlangıçta, 4., 8., 12. haftalarda ve sonra 3–6 ayda bir", dikkatEdilecekler: "Başlangıca göre >%7 kilo artışı, poliüri/polidipsi." }
      ]
    }),
    brands: [
      {
        id: "zyprexa-olanzapin",
        ticariAd: "Zyprexa",
        ruhsatSahibi: "Lilly İlaç Ticaret Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı / ağızda dağılan tablet (2.5, 5, 10, 15, 20 mg)",
        farmasotikFormDetay: "Referans olanzapin müstahzarıdır; oral tablet ve Velotab formları bulunur.",
        mevcutBirimDozlar: [{ etiket: "2.5 / 5 / 10 / 15 / 20 mg Tablet", bilesim: "Belirtilen güçte olanzapin", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [
          { ad: "Rexapin", firma: "Abdi İbrahim", kayitId: "rexapin-olanzapin" },
          { ad: "Ozaprin", firma: "ilgili jenerik", kayitId: null },
          { ad: "Oferta", firma: "ilgili jenerik", kayitId: null }
        ]
      },
      {
        id: "rexapin-olanzapin",
        ticariAd: "Rexapin",
        ruhsatSahibi: "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (2.5, 5, 10, 15, 20 mg)",
        farmasotikFormDetay: "Türkiye'de yaygın kullanılan eşdeğer olanzapin tablet formları (ayrıca Rexapin Pro fluoksetin kombinasyonu da mevcuttur).",
        mevcutBirimDozlar: [{ etiket: "2.5 / 5 / 10 / 15 / 20 mg Film Tablet", bilesim: "Belirtilen güçte olanzapin", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [
          { ad: "Zyprexa", firma: "Lilly İlaç", kayitId: "zyprexa-olanzapin" },
          { ad: "Ozaprin", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "ketiapin",
      etkenMadde: "Ketiapin (Ketiapin fumarat)",
      enName: "Quetiapine",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik (İkinci Kuşak) Antipsikotikler",
      atc: {
        kod: "N05AH04",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AH — Diazepinler/Oksazepinler/Tiyazepinler", "N05AH04 — Ketiapin"],
        whoDdd: "400 mg (0.4 g, Oral)"
      },
      dailyMedQuery: "quetiapine",
      pubmedQuery: "quetiapine sedation orthostatic hypotension metabolic cataracts",
      pubmedTitle: "Quetiapine Dose-Dependent Pharmacology and Safety Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve Bipolar Mani (Yetişkin)", kubBilgisi: "KÜB'de kademeli titrasyonla genellikle 300–800 mg/gün." },
        { durum: "Bipolar Depresyon ve Majör Depresyonda Ek Tedavi (XR)", kubBilgisi: "KÜB'de gece 50–300 mg aralığı kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Yetişkinlerde akut ve idame tedavi.", dogrulandi: true },
        { ad: "Bipolar Bozukluk (Mani, Depresyon ve İdame)", aciklama: "Hem manik hem depresif dönemlerde endike.", dogrulandi: true },
        { ad: "Majör Depresif Bozuklukta Ek Tedavi (XR)", aciklama: "Monoterapiye yetersiz yanıt veren hastalarda.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Düşük dozlarda güçlü H1 ve alfa-1 blokajı (sedasyon), orta dozlarda aktif metaboliti norketiapin üzerinden noradrenalin geri alım inhibisyonu ve 5-HT2A blokajı, yüksek dozlarda D2 antagonizması gösterir.",
      farmakokinetikNotlar: ["CYP3A4 üzerinden metabolize olur.", "EPS riski en düşük atipik antipsikotiklerden biridir (Parkinson psikozunda da tercih edilebilir)."],
      yayginYanEtkiler: [
        { sistem: "MSS / KVS", etkiler: "Yoğun somnolans/uyku hali, baş dönmesi, ortostatik hipotansiyon, ağız kuruluğu" },
        { sistem: "Metabolik", etkiler: "Kilo artışı, trigliserid/kolesterol yükselmesi, kan şekeri artışı" }
      ],
      ciddiUyariListesi: [
        { baslik: "Demanslı Yaşlılarda Mortalite & İntihar Riski (Depresyon Endikasyonunda)", onem: "kritik", aciklama: "Antidepresan ek kullanımında ≤24 yaş intihar uyarısı ve yaşlı demans hastalarında ölüm riski." },
        { baslik: "Metabolik Sendrom, Hipotiroidizm ve Lens Değişiklikleri", onem: "yuksek", aciklama: "Serbest T4 düşüşü ve uzun süreli kullanımda nadir katarakt/lens değişikliği." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, Klaritromisin, Ritonavir)", siddet: "Kontrendike", mekanizmaVeEtki: "Ketiapin plazma düzeyini katlayarak ağır sedasyon ve hipotansiyon oluşturur." },
        { grup: "Fenitoin, Karbamazepin & Antihipertansifler", siddet: "Yüksek", mekanizmaVeEtki: "CYP3A4 indükleyicileri ketiapini hızla düşürür; antihipertansiflerle ortostatik hipotansiyon artar." }
      ],
      kontrendikasyonlar: ["Ketiapine aşırı duyarlılık.", "Güçlü CYP3A4 inhibitörleri ile eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "XR ve Normal Form Ayrımı", detay: "XR tabletler akşam öğünsüz/hafif öğün sonrası bütün olarak yutulmalıdır; kırılmamalıdır." },
        { baslik: "Kademeli Titrasyon ve Düşme Önlemi", detay: "Başlangıç titrasyonunda ortostatik hipotansiyon ve gece sedasyonu nedeniyle hasta ayağa kaldırılırken desteklenir." }
      ],
      hastaIzlemi: [
        { parametre: "Metabolik Panel (Glukoz, Lipid, Kilo), TSH/sT4 ve Kan Basıncı", zamanlama: "Başlangıçta ve periyodik", dikkatEdilecekler: "Hipotiroidizm bulguları, senkop, hiperglisemi." }
      ]
    }),
    brands: [
      {
        id: "seroquel-ketiapin",
        ticariAd: "Seroquel",
        ruhsatSahibi: "AstraZeneca İlaç San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film tablet (25, 100, 200, 300 mg) ve XR uzatılmış salımlı tablet",
        farmasotikFormDetay: "Referans ketiapin müstahzarı; anlık salımlı ve XR (50, 150, 200, 300, 400 mg) formları bulunur.",
        mevcutBirimDozlar: [
          { etiket: "25 / 100 / 200 / 300 mg Film Tablet", bilesim: "Belirtilen güce eşdeğer ketiapin fumarat", ambalaj: "Blister ambalaj" },
          { etiket: "Seroquel XR (50–400 mg)", bilesim: "Uzatılmış salımlı ketiapin fumarat", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: ketiapinMuadilleri(["Seroquel", "Seroquel XR"])
      },
      {
        id: "cedrina-ketiapin",
        ticariAd: "Cedrina",
        ruhsatSahibi: "Sanovel İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (25, 50, 100, 200, 300, 400 mg)",
        farmasotikFormDetay: "Geniş doz seçeneklerine sahip eşdeğer ketiapin film kaplı tablet formları.",
        mevcutBirimDozlar: [{ etiket: "25 / 50 / 100 / 200 / 300 / 400 mg Film Tablet", bilesim: "Belirtilen güce eşdeğer ketiapin fumarat", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: ketiapinMuadilleri(["Cedrina", "Cedrina XR"])
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "aripiprazol",
      etkenMadde: "Aripiprazol",
      enName: "Aripiprazole",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik Antipsikotikler (D2/5-HT1A Parsiyel Agonist)",
      atc: {
        kod: "N05AX12",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AX — Diğer", "N05AX12 — Aripiprazol"],
        whoDdd: "15 mg (Oral / Parenteral), 13.3 mg (Depo)"
      },
      dailyMedQuery: "aripiprazole",
      pubmedQuery: "aripiprazole akathisia impulse control monitoring",
      pubmedTitle: "Aripiprazole Partial Agonism, Akathisia and Impulse Control Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve Bipolar Mani (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde 1 kez 10–15 mg başlangıç; etkili aralık 10–30 mg/gün (maks. 30 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Yetişkin ve ergen (≥15 yaş KÜB kapsamına göre) şizofreni.", dogrulandi: true },
        { ad: "Bipolar I Bozukluk", aciklama: "Manik epizodlar ve yeni manik dönemlerin önlenmesi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Dopamin D2 ve serotonin 5-HT1A reseptörlerinde parsiyel agonist, 5-HT2A reseptörlerinde antagonist etki gösterir (dopamin sistem stabilizatörü).",
      farmakokinetikNotlar: ["Yarılanma ömrü yaklaşık 75 saattir; CYP2D6 ve CYP3A4 ile metabolize olur.", "Kilo artışı ve prolaktin yükseltme riski diğer birçok atipik ajana göre düşüktür."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik", etkiler: "Akatizi (yerinde duramama hissi — görece sık), uykusuzluk, anksiyete, baş ağrısı, tremor" },
        { sistem: "GİS", etkiler: "Bulantı, dispepsi, kabızlık" }
      ],
      ciddiUyariListesi: [
        { baslik: "Dürtü Kontrol Bozuklukları", onem: "yuksek", aciklama: "Patolojik kumar oynama, aşırı alışveriş, hiperseksüalite veya tıkınırcasına yeme dürtüleri bildirilmiştir; sorgulanmalıdır." },
        { baslik: "Şiddetli Akatizi ve Demanslı Yaşlılarda Mortalite", onem: "kritik", aciklama: "Akatizi tedavi bırakma ve ajitasyon/intihar riskiyle karışabilir; demanslı yaşlılarda mortalite uyarısı geçerlidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin) & CYP3A4 İnhibitörleri", siddet: "Yüksek", mekanizmaVeEtki: "Aripiprazol düzeyini yükselttiği için KÜB uyarınca doz azaltımı gerekir." },
        { grup: "Karbamazepin (CYP3A4 İndükleyici)", siddet: "Yüksek", mekanizmaVeEtki: "Aripiprazol kan düzeyini yaklaşık %70 düşürebilir." }
      ],
      kontrendikasyonlar: ["Aripiprazole aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Akatizi Ayırıcı Gözlemi", detay: "Hastada gelişen huzursuzluk ve yerinde duramama halinin psikotik ajitasyon değil ilaca bağlı akatizi olabileceği değerlendirilmelidir." },
        { baslik: "Sabah Uygulaması", detay: "Aktive edici özelliği nedeniyle uykusuzluğu azaltmak için genellikle sabah uygulanır." }
      ],
      hastaIzlemi: [
        { parametre: "Akatizi / EPS ve Dürtü Kontrolü", zamanlama: "İlk 2–4 hafta ve her kontrolde", dikkatEdilecekler: "Bacaklarda huzursuzluk, yeni gelişen kumar/harcama dürtüsü." }
      ]
    }),
    brands: [
      {
        id: "abilify-aripiprazol",
        ticariAd: "Abilify",
        ruhsatSahibi: "Abdi İbrahim Otsuka İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (2, 5, 10, 15, 20, 30 mg) ve Oral çözelti (1 mg/ml)",
        farmasotikFormDetay: "Referans aripiprazol tablet ve oral çözelti formları (uzun etkili Abilify Maintena flakon formu da ruhsatlıdır).",
        mevcutBirimDozlar: [
          { etiket: "2 / 5 / 10 / 15 / 20 / 30 mg Tablet", bilesim: "Belirtilen güçte aripiprazol", ambalaj: "Blister ambalaj" },
          { etiket: "1 mg/ml Oral Çözelti", bilesim: "1 ml'de 1 mg aripiprazol", ambalaj: "150 ml şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Abizol", firma: "Nobel İlaç", kayitId: "abizol-aripiprazol" },
          { ad: "Ignis", firma: "ilgili jenerik", kayitId: null },
          { ad: "Arisppa", firma: "ilgili jenerik", kayitId: null }
        ]
      },
      {
        id: "abizol-aripiprazol",
        ticariAd: "Abizol",
        ruhsatSahibi: "Nobel İlaç Sanayii ve Ticaret A.Ş.",
        farmasotikFormOzet: "Tablet, Ağızda Dağılan Tablet (Easytab) ve Oral Çözelti (1 mg/ml)",
        farmasotikFormDetay: "5, 10, 15, 30 mg tablet, ağızda dağılan tablet ve 1 mg/ml oral çözelti seçenekleri.",
        mevcutBirimDozlar: [
          { etiket: "5 / 10 / 15 / 30 mg Tablet & Easytab", bilesim: "Belirtilen güçte aripiprazol", ambalaj: "Blister ambalaj" },
          { etiket: "1 mg/ml Oral Çözelti", bilesim: "1 ml'de 1 mg aripiprazol", ambalaj: "Şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Abilify", firma: "Abdi İbrahim Otsuka", kayitId: "abilify-aripiprazol" },
          { ad: "Ignis", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "klozapin",
      etkenMadde: "Klozapin",
      enName: "Clozapine",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik Antipsikotikler (Tedaviye Dirençli Şizofreni)",
      atc: {
        kod: "N05AH02",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoanaleptikler", "N05A — Antipsikotikler", "N05AH — Diazepinler/Oksazepinler/Tiyazepinler", "N05AH02 — Klozapin"],
        whoDdd: "300 mg (0.3 g, Oral / Parenteral)"
      },
      dailyMedQuery: "clozapine",
      pubmedQuery: "clozapine agranulocytosis myocarditis ANC monitoring constipation nursing",
      pubmedTitle: "Clozapine Hematological, Cardiac and GI Safety Monitoring",
      kubPozolojiOzeti: [
        { durum: "Tedaviye Dirençli Şizofreni / İntihar Riski (Yetişkin)", kubBilgisi: "KÜB'de 1. gün 12.5 mg (1–2 kez) ile çok yavaş başlanıp kademeli olarak genellikle 200–450 mg/gün düzeyine (maks. 900 mg/gün) titre edilir." }
      ],
      kullanimAlanlari: [
        { ad: "Tedaviye Dirençli Şizofreni", aciklama: "En az iki antipsikotiğe yanıt vermeyen veya tolere edemeyen hastalarda altın standart.", dogrulandi: true },
        { ad: "Parkinson Hastalığı Seyrindeki Psikotik Bozukluklar", aciklama: "Standart tedavilerin başarısız olduğu olgular (KÜB).", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D4, 5-HT2A, alfa-1, H1 ve muskarinik reseptörlere yüksek afiniteli, D2 blokajı görece düşük/hızlı ayrışan atipik antipsikotiktir.",
      farmakokinetikNotlar: ["CYP1A2 başlıca metabolizma yoludur; sigara bırakma veya enfeksiyon/inflamasyon klozapin düzeyini hızla toksik seviyelere çıkarabilir."],
      yayginYanEtkiler: [
        { sistem: "Otonomik / MSS", etkiler: "Yoğun sedasyon, hipersalivasyon (özellikle gece salya akması), taşikardi, baş dönmesi, kabızlık" },
        { sistem: "Metabolik", etkiler: "Kilo artışı, hiperglisemi, dislipidemi" }
      ],
      ciddiUyariListesi: [
        { baslik: "Şiddetli Nötropeni / Agranülositoz (Zorunlu Hemogram Takibi)", onem: "kritik", aciklama: "İlk 18 hafta haftalık, sonrasında aylık WBC ve Mutlak Nötrofil Sayısı (ANC) takibi zorunludur; yeşil/sarı/kırmızı kan izlem eşiklerine uyulmalıdır." },
        { baslik: "Miyokardit ve Kardiyomiyopati", onem: "kritik", aciklama: "Özellikle ilk 4–8 haftada açıklanamayan taşikardi, ateş, göğüs ağrısı veya dispne miyokarditi düşündürmelidir." },
        { baslik: "Şiddetli GİS Hipomotilitesi / Paralitik İleus & Nöbetler", onem: "kritik", aciklama: "Antikolinerjik etkiye bağlı ağır kabızlık ileus ve barsak nekrozuna ilerleyebilir; yüksek dozlarda nöbet riski artar." },
        { baslik: "Ortostatik Hipotansiyon / Kollaps (İlk Dozlarda)", onem: "yuksek", aciklama: "48 saatten uzun tedavi kesintisi sonrası başlangıç dozuna (12.5 mg) dönülmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Kemik İliğini Baskılayan İlaçlar (Karbamazepin, Sitotoksikler, Uzun Etkili Depolar)", siddet: "Kontrendike", mekanizmaVeEtki: "Agranülositoz riski katlanır." },
        { grup: "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Klozapin düzeyini 5–10 kata kadar yükseltebilir." },
        { grup: "Benzodiazepinler", siddet: "Yüksek", mekanizmaVeEtki: "Özellikle başlangıçta kardiyorespiratuvar kollaps riski." }
      ],
      kontrendikasyonlar: [
        "İlaca bağlı granülositopeni/agranülositoz öyküsü veya bozulmuş kemik iliği fonksiyonu.",
        "Düzenli kan sayımı (WBC/ANC) yapılamayan hastalar.",
        "Kontrolsüz epilepsi, paralitik ileus, aktif karaciğer hastalığı veya ağır kalp hastalığı (miyokardit)."
      ],
      hemsirelikBakimi: [
        { baslik: "Hemogram Onayı Olmadan İlaç Verilmemesi", detay: "Her ilaç dağıtımı/reçetesi öncesi güncel WBC ve ANC değerleri (TİTCK Klozapin İzlem Formu protokolü) mutlaka kontrol edilmelidir." },
        { baslik: "Günlük Barsak Alışkanlığı ve Vital Takip", detay: "Kabızlık proaktif sorgulanmalı, ilk haftalarda ateş, istirahat nabzı (>100–120/dk) ve ortostatik tansiyon yakından izlenmelidir." },
        { baslik: "48 Saat Kesinti Kuralı", detay: "Hasta ilacını 2 günden fazla almadıysa eski doza doğrudan devam edilmez; hekime danışılıp 12.5 mg'dan yeniden titre edilir." }
      ],
      hastaIzlemi: [
        { parametre: "WBC ve ANC (Hemogram)", zamanlama: "İlk 18 hafta haftalık, sonra en az aylık", dikkatEdilecekler: "WBC <3000/mm³ veya ANC <1500/mm³ eşiği; ateş/boğaz ağrısı." },
        { parametre: "Troponin, CRP, EKG ve Vital Bulgular", zamanlama: "Başlangıçta ve ilk 8 haftada semptom/taşikardi varsa", dikkatEdilecekler: "İstirahat taşikardisi, göğüs ağrısı, ateş (miyokardit)." },
        { parametre: "Barsak Motilitesi ve Metabolik Panel", zamanlama: "Her vizitte / periyodik", dikkatEdilecekler: "Kabızlık, karın ağrısı, açlık glukoz/lipid." }
      ]
    }),
    brands: [
      {
        id: "leponex-klozapin",
        ticariAd: "Leponex",
        ruhsatSahibi: "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (25 mg ve 100 mg)",
        farmasotikFormDetay: "TİTCK özel kan izlem protokolü (beyaz reçete + hemogram izlem formu) ile kullanılan referans klozapin tabletleri.",
        mevcutBirimDozlar: [
          { etiket: "25 mg / 100 mg Tablet", bilesim: "25 mg veya 100 mg klozapin", ambalaj: "50 tablet blister" }
        ],
        digerTicariIsimler: [{ ad: "Clonex", firma: "ADEKA İlaç", kayitId: "clonex-klozapin" }]
      },
      {
        id: "clonex-klozapin",
        ticariAd: "Clonex",
        ruhsatSahibi: "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
        farmasotikFormOzet: "Tablet (25 mg ve 100 mg)",
        farmasotikFormDetay: "Aynı kan izlem protokolüne tabi eşdeğer 25 mg ve 100 mg klozapin tabletleri.",
        mevcutBirimDozlar: [{ etiket: "25 mg / 100 mg Tablet", bilesim: "25 mg veya 100 mg klozapin", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: [{ ad: "Leponex", firma: "Novartis", kayitId: "leponex-klozapin" }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "amisulpirid",
      etkenMadde: "Amisülpirid",
      enName: "Amisulpride",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik Antipsikotikler (Benzamid Türevi)",
      atc: {
        kod: "N05AL05",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AL — Benzamidler", "N05AL05 — Amisülpirid"],
        whoDdd: "400 mg (0.4 g, Oral), 7.5 mg (Parenteral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Amisülpirid ABD'de psikiyatrik oral endikasyonda FDA ruhsatlı değildir (yalnızca düşük doz IV antiemetik formu mevcuttur); TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "amisulpride hyperprolactinemia QTc renal excretion monitoring",
      pubmedTitle: "Amisulpride Renal Clearance, Prolactin and QTc Safety",
      kubPozolojiOzeti: [
        { durum: "Akut Psikotik Ataklar / Negatif Belirtiler (Yetişkin)", kubBilgisi: "KÜB'de negatif belirtiler için 50–300 mg/gün, akut pozitif ataklar için 400–800 mg/gün (maks. 1200 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni (Akut ve Kronik)", aciklama: "Pozitif ve primer negatif belirtilerin tedavisinde.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D2 ve D3 dopamin reseptörlerine yüksek seçicilikle bağlanan benzamid türevidir; düşük dozlarda presinaptik D2/D3 blokajı ile negatif belirtilere, yüksek dozlarda postsinaptik D2 blokajı ile pozitif belirtilere etki eder.",
      farmakokinetikNotlar: ["Minimum düzeyde metabolize olur ve böbreklerden değişmeden atılır; böbrek yetmezliğinde doz azaltılmalıdır."],
      yayginYanEtkiler: [
        { sistem: "Endokrin", etkiler: "Çok belirgin prolaktin artışı (galaktore, amenore, jinekomasti)" },
        { sistem: "Nörolojik", etkiler: "Uykusuzluk, anksiyete, akatizi, distoni, kilo alımı" }
      ],
      ciddiUyariListesi: [
        { baslik: "Doza Bağımlı QT Uzaması ve Torsades de Pointes", onem: "kritik", aciklama: "Özellikle yüksek dozlarda, bradikardide ve hipokalemide aritmi riski." },
        { baslik: "Belirgin Hiperprolaktinemi ve Prolaktine Bağlı Tümör Kontrendikasyonu", onem: "yuksek", aciklama: "Prolaktinoma ve meme kanseri olgularında kontrendikedir." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Uzatan İlaçlar (Sınıf IA/III Antiaritmikler) ve Levodopa", siddet: "Kontrendike", mekanizmaVeEtki: "Aritmi riski ve karşılıklı etki antagonizması." }
      ],
      kontrendikasyonlar: ["Amisülpiride aşırı duyarlılık.", "Prolaktine bağımlı tümörler (hipofiz prolaktinoması, meme kanseri).", "Feokromositoma, emzirme, 15 yaş altı çocuklar, levodopa ile kombinasyon."],
      hemsirelikBakimi: [
        { baslik: "Böbrek Fonksiyonu Kontrolü", detay: "Renal atılım nedeniyle böbrek yetmezliği olan hastalarda doz azaltımı hekimle kontrol edilir." },
        { baslik: "Prolaktin Belirtileri Sorgulaması", detay: "Amenore, galaktore ve cinsel yan etkiler düzenli takip edilir." }
      ],
      hastaIzlemi: [
        { parametre: "EKG (QTc), Serum Kreatinin ve Prolaktin Bulguları", zamanlama: "Başlangıçta ve doz artışlarında", dikkatEdilecekler: "QTc uzaması, galaktore, EPS." }
      ]
    }),
    brands: [
      {
        id: "solian-amisulpirid",
        ticariAd: "Solian",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti.",
        farmasotikFormOzet: "Tablet (200 mg, 400 mg) ve Oral solüsyon",
        farmasotikFormDetay: "200 mg ve 400 mg tablet ile oral solüsyon formları.",
        mevcutBirimDozlar: [{ etiket: "200 mg / 400 mg Tablet", bilesim: "200 mg veya 400 mg amisülpirid", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "sulpirid",
      etkenMadde: "Sülpirid",
      enName: "Sulpiride",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Benzamid Türevi Antipsikotikler",
      atc: {
        kod: "N05AL01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AL — Benzamidler", "N05AL01 — Sülpirid"],
        whoDdd: "800 mg (0.8 g, Oral / Parenteral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Sülpirid ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "sulpiride hyperprolactinemia psychosis vertigo renal clearance",
      pubmedTitle: "Sulpiride Clinical Use, Endocrine Profile and Renal Monitoring",
      kubPozolojiOzeti: [
        { durum: "Akut/Kronik Psikozlar ve Vertigo/Somatoform Durumlar", kubBilgisi: "KÜB'de düşük dozlarda (50–150 mg/gün) anksiyete/vertigo; psikotik durumlarda 400–800 mg/gün (maks. 1200 mg/gün) aralığı kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni ve Akut Psikotik Durumlar", aciklama: "Pozitif ve negatif semptomlu psikozlar.", dogrulandi: true },
        { ad: "Vertigo ve Somatoform / İnhibe Depresif Durumlar", aciklama: "Düşük dozlarda KÜB onaylı kullanım.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Seçici D2/D3 dopamin reseptör antagonistidir; antipsikotik ve düşük dozlarda disinhibe edici/antiemetik etki gösterir.",
      farmakokinetikNotlar: ["Böbrekler yoluyla değişmeden atılır; CYP450 etkileşimi düşüktür."],
      yayginYanEtkiler: [
        { sistem: "Endokrin / MSS", etkiler: "Hiperprolaktinemi (galaktore, amenore), uyku hali veya uykusuzluk, kilo alımı, EPS" }
      ],
      ciddiUyariListesi: [
        { baslik: "Prolaktine Bağımlı Tümörler ve QT Uzaması", onem: "kritik", aciklama: "Prolaktin artışına bağlı kontrendikasyonlar ve yüksek dozlarda aritmi/NMS riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "Levodopa ve QT Uzatan İlaçlar", siddet: "Kontrendike / Yüksek", mekanizmaVeEtki: "Karşılıklı antagonizma ve ventriküler aritmi riski." }
      ],
      kontrendikasyonlar: ["Sülpiride aşırı duyarlılık.", "Feokromositoma.", "Prolaktinoma ve meme kanseri gibi prolaktine bağımlı tümörler.", "Akut porfiri."],
      hemsirelikBakimi: [
        { baslik: "Sabah/Öğle Uygulama Tercihi", detay: "Düşük dozlarda uyarıcı/uykusuzluk yapıcı etki olabileceğinden geç akşam uygulanmasından genellikle kaçınılır." }
      ],
      hastaIzlemi: [
        { parametre: "Endokrin Bulgular, EPS ve Böbrek Fonksiyonu", zamanlama: "Periyodik", dikkatEdilecekler: "Galaktore, amenore, parkinsonizm." }
      ]
    }),
    brands: [
      {
        id: "dogmatil-sulpirid",
        ticariAd: "Dogmatil",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti.",
        farmasotikFormOzet: "Kapsül (50 mg), Tablet (200 mg Fort) ve Oral solüsyon",
        farmasotikFormDetay: "50 mg kapsül, 200 mg tablet (Fort) ve oral solüsyon formları.",
        mevcutBirimDozlar: [{ etiket: "50 mg Kapsül / 200 mg Tablet", bilesim: "50 mg veya 200 mg sülpirid", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: [{ ad: "Sülpir", firma: "ilgili jenerik", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "ziprasidon",
      etkenMadde: "Ziprasidon (Ziprasidon hidroklorür / mesilat)",
      enName: "Ziprasidone",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik (İkinci Kuşak) Antipsikotikler",
      atc: {
        kod: "N05AE04",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AE — İndol Türevleri", "N05AE04 — Ziprasidon"],
        whoDdd: "80 mg (Oral), 40 mg (Parenteral)"
      },
      dailyMedQuery: "ziprasidone",
      pubmedQuery: "ziprasidone QTc prolongation food absorption DRESS monitoring",
      pubmedTitle: "Ziprasidone Food Requirement, QTc Prolongation and Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve Bipolar Mani (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde 2 kez 40 mg (yemekle); maksimum günde 2 kez 80 mg (160 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni ve Bipolar I Mani / Karma Epizodlar", aciklama: "Kilo artışı profili nötr/düşük atipik seçenek.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D2 ve 5-HT2A reseptör antagonizmasına ek olarak 5-HT1A agonizması ve serotonin/noradrenalin geri alım inhibisyonu gösterir.",
      farmakokinetikNotlar: ["Oral biyoyararlanımının yeterli olması için MUTLAKA en az ~500 kcal içeren bir öğünle alınmalıdır; aç karnına emilimi yarı yarıya düşer."],
      yayginYanEtkiler: [
        { sistem: "MSS / KVS", etkiler: "Somnolans, baş dönmesi, akatizi, EPS, bulantı" }
      ],
      ciddiUyariListesi: [
        { baslik: "QTc Aralığı Uzaması ve Torsades de Pointes", onem: "kritik", aciklama: "Diğer birçok atipik antipsikotiğe göre QTc uzatma potansiyeli daha yüksektir; QT uzatan ilaçlarla kontrendikedir." },
        { baslik: "DRESS (Eozinofili ve Sistemik Semptomlu İlaç Reaksiyonu)", onem: "kritik", aciklama: "Ateş, yaygın döküntü ve lenfadenopati gelişirse ilaç derhal kesilmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Aralığını Uzatan Tüm İlaçlar (Sınıf IA/III Antiaritmikler, Haloperidol, Sotalol, Moksifloksasin)", siddet: "Kontrendike", mekanizmaVeEtki: "Fatal aritmi riski." }
      ],
      kontrendikasyonlar: [
        "Bilinen QT aralığı uzaması veya konjenital uzun QT sendromu.",
        "Yakın tarihli akut miyokard enfarktüsü veya dekompanse kalp yetmezliği.",
        "QT aralığını uzatan ilaçlarla eşzamanlı tedavi."
      ],
      hemsirelikBakimi: [
        { baslik: "Mutlaka Tok Karnına Uygulama (Kritik Kural)", detay: "Her oral doz kahvaltı ve akşam yemeği sırasında/hemen ardından verilmelidir; aç karnına verildiğinde tedavi başarısızlığı oluşabilir." }
      ],
      hastaIzlemi: [
        { parametre: "EKG (QTc), Serum K+/Mg2+ ve Deri Döküntüsü", zamanlama: "Başlangıçta ve doz artışında", dikkatEdilecekler: "QTc >500 ms (ilacı kesme eşiği), senkop, ateşli döküntü." }
      ]
    }),
    brands: [
      {
        id: "zeldox-ziprasidon",
        ticariAd: "Zeldox",
        ruhsatSahibi: "Pfizer İlaçları Ltd. Şti.",
        farmasotikFormOzet: "Sert kapsül (20, 40, 60, 80 mg) ve IM enjeksiyonluk toz",
        farmasotikFormDetay: "Oral sert jelatin kapsül ve akut ajitasyonda kısa süreli IM flakon formları.",
        mevcutBirimDozlar: [
          { etiket: "20 / 40 / 60 / 80 mg Sert Kapsül", bilesim: "Belirtilen güçte ziprasidon", ambalaj: "Blister ambalaj" },
          { etiket: "20 mg/ml IM Flakon", bilesim: "Ziprasidon mesilat", ambalaj: "Flakon + çözücü" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "kariprazin",
      etkenMadde: "Kariprazin (Kariprazin hidroklorür)",
      enName: "Cariprazine",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Atipik Antipsikotikler (D3/D2 Parsiyel Agonist)",
      atc: {
        kod: "N05AX15",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AX — Diğer", "N05AX15 — Kariprazin"],
        whoDdd: "3 mg (Oral)"
      },
      dailyMedQuery: "cariprazine",
      pubmedQuery: "cariprazine half-life akathisia negative symptoms monitoring",
      pubmedTitle: "Cariprazine Long-Acting Metabolite, Akathisia and Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni (Yetişkin)", kubBilgisi: "KÜB'de başlangıç günde 1 kez 1.5 mg; olağan aralık 1.5–6 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni", aciklama: "Yetişkinlerde (özellikle negatif semptomların belirgin olduğu olgularda da kullanılan) şizofreni tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Dopamin D3 reseptörlerine D2'den daha yüksek afiniteli parsiyel agonisttir; ayrıca 5-HT1A parsiyel agonisti ve 5-HT2B antagonistidir.",
      farmakokinetikNotlar: ["Aktif metaboliti didesmetil-kariprazinin yarılanma ömrü 1–3 haftadır; bu nedenle geç başlangıçlı yan etkiler haftalar sonra ortaya çıkabilir."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik", etkiler: "Akatizi, parkinsonizm, uykusuzluk, baş ağrısı, bulantı" }
      ],
      ciddiUyariListesi: [
        { baslik: "Geç Başlangıçlı Akatizi / EPS ve Demans Mortalite Uyarısı", onem: "yuksek", aciklama: "Uzun yarılanma ömrü nedeniyle doz artışından haftalar sonra akatizi belirginleşebilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP3A4 İnhibitörleri ve İndükleyicileri", siddet: "Kontrendike / Kaçınılmalı", mekanizmaVeEtki: "CYP3A4 ana yıkım yoludur; güçlü inhibitör ve indükleyicilerle KÜB uyarınca kontrendikedir." }
      ],
      kontrendikasyonlar: ["Kariprazine aşırı duyarlılık.", "Güçlü/orta CYP3A4 inhibitörleri ve güçlü/orta CYP3A4 indükleyicileri ile eşzamanlı kullanım (TİTCK KÜB)."],
      hemsirelikBakimi: [
        { baslik: "Uzun Süreli Yan Etki Takibi", detay: "İlacın yarılanma ömrü çok uzun olduğu için doz değişikliği veya kesilme sonrası bile haftalar boyunca akatizi/EPS izlemi sürdürülür." }
      ],
      hastaIzlemi: [
        { parametre: "Akatizi, EPS ve Metabolik Parametreler", zamanlama: "İlk birkaç ay boyunca düzenli", dikkatEdilecekler: "Geç ortaya çıkan huzursuzluk, tremor, kilo değişimi." }
      ]
    }),
    brands: [
      {
        id: "kaprazdi-kariprazin",
        ticariAd: "Kaprazdi",
        ruhsatSahibi: "DEVA Holding A.Ş.",
        farmasotikFormOzet: "Sert kapsül (1.5, 3, 4.5, 6 mg)",
        farmasotikFormDetay: "Türkiye'de ruhsatlı kariprazin sert kapsül formları.",
        mevcutBirimDozlar: [{ etiket: "1.5 / 3 / 4.5 / 6 mg Sert Kapsül", bilesim: "Belirtilen güce eşdeğer kariprazin HCl", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: [{ ad: "Reagila (Avrupa/uluslararası ticari adı; Türkiye'de Kaprazdi adıyla ruhsatlı)", firma: "Gedeon Richter", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "haloperidol",
      etkenMadde: "Haloperidol",
      enName: "Haloperidol",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Tipik (Birinci Kuşak) Antipsikotikler — Butirofenon",
      atc: {
        kod: "N05AD01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AD — Butirofenon Türevleri", "N05AD01 — Haloperidol"],
        whoDdd: "8 mg (Oral / Parenteral), 3.3 mg (Depo)"
      },
      dailyMedQuery: "haloperidol",
      pubmedQuery: "haloperidol IV QTc Torsades de Pointes EPS NMS nursing",
      pubmedTitle: "Haloperidol QTc Monitoring, Acute Dystonia and NMS",
      kubPozolojiOzeti: [
        { durum: "Akut ve Kronik Psikoz, Ajitasyon, Deliryum, Tik Bozuklukları", kubBilgisi: "KÜB'de endikasyon ve yaşa göre çok geniş doz aralığı (genellikle oral 1.5–10 mg/gün başlangıç; akut ajitasyonda IM)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni, Akut Psikoz ve Mani", aciklama: "Pozitif belirtiler ve akut psikomotor ajitasyon.", dogrulandi: true },
        { ad: "Deliryum ve Tourette Sendromu / Tikler", aciklama: "Non-farmakolojik önlemlerin yetmediği akut ajitasyon/deliryum.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Güçlü ve yüksek potensli postsinaptik mezolimbik dopamin D2 reseptör antagonistidir; antikolinerjik ve sedatif etkisi düşüktür ancak nigrostriatal D2 blokajı yüksektir.",
      farmakokinetikNotlar: ["Yüksek potensli tipik antipsikotik olduğu için akut distoni ve parkinsonizm riski yüksektir."],
      yayginYanEtkiler: [
        { sistem: "Ekstrapiramidal Sistem (EPS)", etkiler: "Akut distoni (tortikollis, okülojirik kriz), parkinsonizm, akatizi, tardif diskinezi" },
        { sistem: "Endokrin / Genel", etkiler: "Hiperprolaktinemi, baş dönmesi" }
      ],
      ciddiUyariListesi: [
        { baslik: "QTc Uzaması ve Torsades de Pointes (Özellikle IV Uygulamada)", onem: "kritik", aciklama: "IV uygulamada ani aritmi riski belirgindir; TİTCK/FDA uyarıları kapsamında sürekli EKG monitörizasyonu gerekir (IM yol tercih edilir)." },
        { baslik: "Nöroleptik Malign Sendrom (NMS) ve Akut Distoni", onem: "kritik", aciklama: "Özellikle genç erkek hastalarda ilk dozlarda laringospazm/okülojirik kriz gibi akut distoniler gelişebilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Uzatan İlaçlar (Amiodaron, Sotalol, Makrolidler, Essitalopram)", siddet: "Kontrendike", mekanizmaVeEtki: "Ventriküler aritmi ve ani kardiyak ölüm riski." },
        { grup: "Lityum", siddet: "Yüksek", mekanizmaVeEtki: "Nadiren geri dönüşsüz nörotoksisite/ensefalopati tablosu; yakın nörolojik izlem." }
      ],
      kontrendikasyonlar: ["Koma durumu, ağır SSS depresyonu.", "Parkinson hastalığı ve Lewy cisimcikli demans.", "Bilinen QTc uzaması veya yakın tarihli AMI.", "QT uzatan ilaçlarla eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Akut Distoniye Hazırlık", detay: "Özellikle IM uygulama sonrası boyun/çene kasılması, göz kayması veya dil şişmesi gözlenirse hekime bildirilip antikolinerjik (biperiden) hazırlığı yapılır." },
        { baslik: "IV Uygulama Kısıtlaması", detay: "Order IV ise sürekli kardiyak monitörizasyon gereksinimi ve IM alternatif hekimle teyit edilmelidir." }
      ],
      hastaIzlemi: [
        { parametre: "EPS / Akut Distoni, EKG (QTc) ve Ateş/CK", zamanlama: "Parenteral uygulamada anlık; oralde düzenli", dikkatEdilecekler: "Kas rijiditesi, otonomik dengesizlik, QTc >500 ms." }
      ]
    }),
    brands: [
      {
        id: "norodol-haloperidol",
        ticariAd: "Norodol",
        ruhsatSahibi: "Ali Raif İlaç San. A.Ş.",
        farmasotikFormOzet: "Tablet (2, 10, 20 mg), Oral damla (2 mg/ml) ve Ampul",
        farmasotikFormDetay: "Tablet, oral damla ve parenteral ampul formları (depo haloperidol dekanoat formu ayrıca Norodol Decanoate olarak bilinir).",
        mevcutBirimDozlar: [
          { etiket: "2 / 10 / 20 mg Tablet", bilesim: "Belirtilen güçte haloperidol", ambalaj: "Blister ambalaj" },
          { etiket: "2 mg/ml Oral Damla & 5 mg/ml Ampul", bilesim: "Damla ve enjeksiyonluk çözelti", ambalaj: "Şişe / Ampul" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "klorpromazin",
      etkenMadde: "Klorpromazin (Klorpromazin hidroklorür)",
      enName: "Chlorpromazine",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Tipik (Birinci Kuşak) Antipsikotikler — Fenotiyazin",
      atc: {
        kod: "N05AA01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AA — Alifatik Yan Zincirli Fenotiyazinler", "N05AA01 — Klorpromazin"],
        whoDdd: "300 mg (0.3 g, Oral / Rektal), 100 mg (0.1 g, Parenteral)"
      },
      dailyMedQuery: "chlorpromazine",
      pubmedQuery: "chlorpromazine orthostatic hypotension photosensitivity cholestatic jaundice",
      pubmedTitle: "Chlorpromazine Autonomic, Hepatic and Dermatologic Safety",
      kubPozolojiOzeti: [
        { durum: "Psikotik Bozukluklar ve Şiddetli Ajitasyon (Yetişkin)", kubBilgisi: "KÜB'de başlangıç oral genellikle 25–100 mg/gün bölünmüş dozlarda, idamede 75–300 mg/gün (ağır olgularda daha yüksek klinik dozlar)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni ve Diğer Psikotik Bozukluklar", aciklama: "Akut eksitasyon ve kronik psikozlar.", dogrulandi: true },
        { ad: "İnatçı Hıçkırık ve Ağır Bulantı-Kusma", aciklama: "KÜB kapsamındaki ek endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D2 dopamin reseptör blokajına ek olarak güçlü alfa-1 adrenerjik, H1 histaminerjik ve M1 muskarinik blokaj yapan düşük potensli fenotiyazindir.",
      farmakokinetikNotlar: ["Düşük potensli olduğu için EPS oranı haloperidole göre daha az, ancak sedasyon ve ortostatik hipotansiyon çok daha belirgindir."],
      yayginYanEtkiler: [
        { sistem: "KVS / Otonomik", etkiler: "Ciddi ortostatik hipotansiyon, refleks taşikardi, yoğun sedasyon, ağız kuruluğu, kabızlık" },
        { sistem: "Deri", etkiler: "Fotosensitivite (güneş yanığı hassasiyeti)" }
      ],
      ciddiUyariListesi: [
        { baslik: "Şiddetli Ortostatik Hipotansiyon (Özellikle IM Enjeksiyon Sonrası)", onem: "kritik", aciklama: "Enjeksiyon sonrası hasta en az 30–60 dakika yatar pozisyonda tutulmalıdır." },
        { baslik: "Kolestatik Sarılık, Agranülositoz ve NMS", onem: "yuksek", aciklama: "Karaciğer enzim yükselmesi, lökopeni ve ateş/rijidite açısından izlem gerekir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Antihipertansifler, SSS Depresanları ve Antikolinerjikler", siddet: "Yüksek", mekanizmaVeEtki: "Ağır hipotansiyon, solunum depresyonu ve paralitik ileus riski." }
      ],
      kontrendikasyonlar: ["Fenotiyazinlere aşırı duyarlılık.", "Koma ve ağır SSS depresyonu.", "Kemik iliği baskılanması ve feokromositoma."],
      hemsirelikBakimi: [
        { baslik: "IM Uygulama Sonrası Yatış ve Derin Enjeksiyon", detay: "Ampul yalnızca derin IM uygulanır (SC doku iritasyonu yapar); uygulama sonrası tansiyon takibiyle hasta 1 saat yatırılır." },
        { baslik: "Güneşten Korunma Eğitimi", detay: "Fotosensitivite nedeniyle güneş koruyucu ve koruyucu giysi önerilir." }
      ],
      hastaIzlemi: [
        { parametre: "Kan Basıncı (Yatar/Ayakta), KCFT ve Hemogram", zamanlama: "Parenteral uygulamada saatlik; kronikte periyodik", dikkatEdilecekler: "Senkop, sarılık, ateş/boğaz ağrısı." }
      ]
    }),
    brands: [
      {
        id: "largactil-klorpromazin",
        ticariAd: "Largactil",
        ruhsatSahibi: "Eczacıbaşı İlaç Pazarlama A.Ş.",
        farmasotikFormOzet: "Kaplı tablet (100 mg) ve Ampul (25 mg/5 ml)",
        farmasotikFormDetay: "100 mg kaplı tablet ve 25 mg/5 ml enjeksiyonluk/infüzyonluk ampul formları.",
        mevcutBirimDozlar: [
          { etiket: "100 mg Kaplı Tablet", bilesim: "100 mg klorpromazin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "25 mg/5 ml Ampul", bilesim: "5 ml'de 25 mg klorpromazin HCl", ambalaj: "Ampul" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "zuklopentiksol",
      etkenMadde: "Zuklopentiksol (Dihidroklorür / Asetat / Dekanoat)",
      enName: "Zuclopenthixol",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Tipik (Birinci Kuşak) Antipsikotikler — Tiyoksanten",
      atc: {
        kod: "N05AF05",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AF — Tiyoksanten Türevleri", "N05AF05 — Zuklopentiksol"],
        whoDdd: "30 mg (Oral / Parenteral), 15 mg (Depo)"
      },
      dailyMedQuery: null,
      noFdaNote: "Zuklopentiksol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "zuclopenthixol acuphase depot EPS safety nursing",
      pubmedTitle: "Zuclopenthixol Formulations (Oral, Acuphase, Depot) Safety",
      kubPozolojiOzeti: [
        { durum: "Akut Psikoz / Mani (Acuphase)", kubBilgisi: "KÜB'de 50–150 mg IM (Acuphase 2–3 gün etkili kısa süreli enjeksiyon); depo formunda (Clopixol Depot) 2–4 haftada bir 200–400 mg IM; oral 10–50 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Akut ve Kronik Şizofreni ile Diğer Psikozlar", aciklama: "Özellikle ajitasyon, hostilite ve agresyonun eşlik ettiği durumlarda Acuphase/Depot seçenekleriyle.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D1 ve D2 dopamin reseptörleri ile alfa-1 adrenerjik ve 5-HT2 reseptörlerinin güçlü antagonistidir.",
      farmakokinetikNotlar: ["Acuphase (asetat tuzu) 2–3 günde pik etkisini tamamlar; Depot (dekanoat tuzu) 2–4 hafta etkilidir — iki ampul formu ASLA karıştırılmamalıdır."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik / Otonomik", etkiler: "EPS (akatizi, distoni, parkinsonizm), sedasyon, ağız kuruluğu, ortostatik hipotansiyon" }
      ],
      ciddiUyariListesi: [
        { baslik: "Acuphase vs. Depot Form Karışıklığı Riski & NMS", onem: "kritik", aciklama: "Asetat (Acuphase) ve dekanoat (Depot) formlarının doz ve uygulama aralıkları tamamen farklıdır; yanlış form ciddi toksisiteye yol açabilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "SSS Depresanları, Alkol ve QT Uzatan İlaçlar", siddet: "Yüksek", mekanizmaVeEtki: "Ağır sedasyon ve aritmi riski." }
      ],
      kontrendikasyonlar: ["Tiyoksantenlere aşırı duyarlılık.", "Akut alkol/barbitürat/opioid zehirlenmesi ve koma.", "Dolaşım kollapsı."],
      hemsirelikBakimi: [
        { baslik: "Ampul Etiketi Çift Kontrolü", detay: "Uygulama öncesi flakon/ampulün 'Acuphase (50 mg/ml)' mi yoksa 'Depot (200 mg/ml)' mu olduğu iki sağlık çalışanı tarafından doğrulanmalıdır; yalnızca derin gluteal IM uygulanır." }
      ],
      hastaIzlemi: [
        { parametre: "EPS, Sedasyon ve Vital Bulgular", zamanlama: "Acuphase sonrası ilk 72 saatte sık; Depo'da her enjeksiyonda", dikkatEdilecekler: "Akut distoni, aşırı sedasyon, hipotansiyon." }
      ]
    }),
    brands: [
      {
        id: "clopixol-zuklopentiksol",
        ticariAd: "Clopixol",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Tablet (10, 25 mg), Acuphase Ampul (50 mg/ml) ve Depot Ampul (200 mg/ml)",
        farmasotikFormDetay: "Oral tablet, akut hızlı etkili IM (Acuphase) ve uzun etkili IM depo (Depot) formları.",
        mevcutBirimDozlar: [
          { etiket: "10 mg / 25 mg Film Tablet", bilesim: "Zuklopentiksol dihidroklorür", ambalaj: "Blister ambalaj" },
          { etiket: "Acuphase 50 mg/1 ml Ampul", bilesim: "Zuklopentiksol asetat (2–3 gün etkili)", ambalaj: "Ampul" },
          { etiket: "Depot 200 mg/1 ml Ampul", bilesim: "Zuklopentiksol dekanoat (2–4 hafta etkili)", ambalaj: "Ampul" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "flupentiksol",
      etkenMadde: "Flupentiksol (Dihidroklorür / Dekanoat)",
      enName: "Flupentixol",
      kategoriId: "antipsikotikler",
      farmakolojikGrup: "Antipsikotikler",
      altIlacGrubu: "Tipik (Birinci Kuşak) Antipsikotikler — Tiyoksanten",
      atc: {
        kod: "N05AF01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05A — Antipsikotikler", "N05AF — Tiyoksanten Türevleri", "N05AF01 — Flupentiksol"],
        whoDdd: "6 mg (Oral), 4 mg (Depo)"
      },
      dailyMedQuery: null,
      noFdaNote: "Flupentiksol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "flupentixol depot schizophrenia EPS monitoring",
      pubmedTitle: "Flupentixol Oral and Depot Antipsychotic Monitoring",
      kubPozolojiOzeti: [
        { durum: "Şizofreni ve İlgili Psikozlar (Yetişkin)", kubBilgisi: "KÜB'de oral 3–18 mg/gün aralığı; Depot formu 2–4 haftada bir 20–40 mg IM (klinik yanıta göre ayarlanır)." }
      ],
      kullanimAlanlari: [
        { ad: "Şizofreni ve Kronik Psikozlar", aciklama: "Özellikle apati ve enerji azalmasının eşlik ettiği psikozlarda idame.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "D1 ve D2 dopamin reseptörleri ile 5-HT2 reseptörlerini bloke eder; düşük dozlarda görece aktive edici profil gösterebilir.",
      farmakokinetikNotlar: ["Depot form yağlı taşıyıcı içinde derin gluteal IM uygulanır."],
      yayginYanEtkiler: [
        { sistem: "Nörolojik", etkiler: "EPS (akatizi, parkinsonizm, distoni), uykusuzluk veya uyku hali, ağız kuruluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Tardif Diskinezi, NMS ve Ajitasyon Artışı", onem: "yuksek", aciklama: "Eksite/hiperaktif hastalarda ajitasyonu artırabilir; klasik antipsikotik güvenlik uyarıları geçerlidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Levodopa, Lityum ve SSS Depresanları", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Etki antagonizması ve nörotoksisite/sedasyon artışı." }
      ],
      kontrendikasyonlar: ["Tiyoksantenlere aşırı duyarlılık.", "Koma, dolaşım kollapsı ve feokromositoma."],
      hemsirelikBakimi: [
        { baslik: "Derin Gluteal IM Uygulama", detay: "Depot ampul yalnızca derin IM (gluteal) uygulanır ve enjeksiyon bölgesi masaj yapılmadan takip edilir." }
      ],
      hastaIzlemi: [
        { parametre: "EPS / AIMS ve Enjeksiyon Bölgesi", zamanlama: "Her depo vizitinde", dikkatEdilecekler: "İstemsiz hareketler, akatizi, lokal nodül." }
      ]
    }),
    brands: [
      {
        id: "fluanxol-flupentiksol",
        ticariAd: "Fluanxol",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film tablet (3 mg) ve Depot Ampul (20 mg/ml)",
        farmasotikFormDetay: "3 mg oral film kaplı tablet ve 20 mg/ml IM depo enjeksiyonluk çözelti.",
        mevcutBirimDozlar: [
          { etiket: "3 mg Film Kaplı Tablet", bilesim: "Flupentiksol dihidroklorür", ambalaj: "Blister ambalaj" },
          { etiket: "Depot 20 mg/ml Ampul", bilesim: "Flupentiksol dekanoat", ambalaj: "Ampul" }
        ],
        digerTicariIsimler: []
      }
    ]
  }
];

function getAntipsikotikRecords() {
  const records = [];
  for (const item of SUBSTANCES) {
    for (const brand of item.brands) {
      records.push(buildBrandRecord(item.profile, brand));
    }
  }
  return records;
}

module.exports = { getAntipsikotikRecords };
