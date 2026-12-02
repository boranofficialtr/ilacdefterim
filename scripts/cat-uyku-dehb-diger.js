"use strict";

const { createSubstanceProfile, buildBrandRecord } = require("./data-helpers");

const SUBSTANCES = [
  // ================= UYKU İLAÇLARI =================
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "melatonin",
      etkenMadde: "Melatonin",
      enName: "Melatonin",
      kategoriId: "uyku-ilaclari",
      farmakolojikGrup: "Uyku İlaçları",
      altIlacGrubu: "Melatonin Reseptör Agonisti (Uzatılmış Salımlı)",
      atc: {
        kod: "N05CH01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05C — Hipnotikler ve Sedatifler", "N05CH — Melatonin Reseptör Agonistleri", "N05CH01 — Melatonin"],
        whoDdd: "2 mg (Oral — 2 mg depo tablet için)"
      },
      dailyMedQuery: null,
      noFdaNote: "Melatonin ABD'de FDA reçeteli ilacı yerine diyet takviyesi olarak düzenlenir (uzatılmış salımlı 2 mg reçeteli monograf TİTCK ve EMA'dadır); TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
      pubmedQuery: "melatonin prolonged release 2 mg insomnia elderly safety",
      pubmedTitle: "Prolonged-Release Melatonin Efficacy and Safety in Insomnia",
      kubPozolojiOzeti: [
        { durum: "Primer İnsomni (≥55 Yaş Yetişkinler)", kubBilgisi: "KÜB'de yatmadan 1–2 saat önce yemek sonrası günde 1 kez 2 mg (en fazla 13 hafta kullanım)." }
      ],
      kullanimAlanlari: [
        { ad: "Primer İnsomni (Özellikle ≥55 Yaş)", aciklama: "Uyku kalitesinin düşük olduğu primer uykusuzluğun kısa süreli monoterapisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Endojen melatoninin sirkadiyen ritim üzerindeki MT1 ve MT2 reseptör agonist etkisini taklit ederek uyku-uyanıklık döngüsünü düzenler; GABAerjik bağımlılık yapmaz.",
      farmakokinetikNotlar: ["Yemek sonrası alınması uzatılmış salım profilini optimize eder.", "CYP1A2 ile metabolize olur (fluvoksamin ile düzeyleri çok yükselir)."],
      yayginYanEtkiler: [{ sistem: "MSS / Genel", etkiler: "Baş ağrısı, nazofarenjit, sırt ağrısı, hafif gündüz uyku hali" }],
      ciddiUyariListesi: [{ baslik: "Ertesi Gün Uyuşukluk ve Fluvoksamin Etkileşimi", onem: "orta", aciklama: "Araç/makine kullanımında dikkat; fluvoksamin melatonin düzeyini aşırı artırır." }],
      ilacEtkilesimleri: [
        { grup: "Fluvoksamin (CYP1A2 İnhibitörü)", siddet: "Kaçınılmalı / Yüksek", mekanizmaVeEtki: "Melatonin metabolizmasını inhibe ederek sedasyonu artırır." },
        { grup: "Benzodiazepinler / Z-İlaçları / Alkol", siddet: "Orta", mekanizmaVeEtki: "Aditif sedatif etki." }
      ],
      kontrendikasyonlar: ["Melatonine veya yardımcı maddelere aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Zamanlama ve Tablet Bütünlüğü", detay: "Yatmadan 1–2 saat önce yemek sonrası bütün olarak yutulmalıdır; kırılmamalı/çiğnenmemelidir." }
      ],
      hastaIzlemi: [{ parametre: "Uyku Kalitesi ve Ertesi Gün Sedasyonu", zamanlama: "Tedavinin 2–3. haftasında", dikkatEdilecekler: "Gündüz sersemliği, uyku hijyeni uyumu." }]
    }),
    brands: [
      {
        id: "circadin-melatonin",
        ticariAd: "Circadin",
        ruhsatSahibi: "Ferring İlaç San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Uzatılmış salımlı tablet (2 mg)",
        farmasotikFormDetay: "2 mg melatonin içeren uzatılmış salımlı beyaz tablet (normal reçete ile verilir).",
        mevcutBirimDozlar: [{ etiket: "2 mg Uzatılmış Salımlı Tablet", bilesim: "2 mg melatonin", ambalaj: "21 / 30 tablet blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "zolpidem",
      etkenMadde: "Zolpidem tartrat",
      enName: "Zolpidem",
      kategoriId: "uyku-ilaclari",
      farmakolojikGrup: "Uyku İlaçları",
      altIlacGrubu: "Benzodiazepin Benzeri Hipnotikler (Z-İlaçları)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05CF02",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05C — Hipnotikler ve Sedatifler", "N05CF — Benzodiazepin Benzeri İlaçlar", "N05CF02 — Zolpidem"],
        whoDdd: "10 mg (Oral)"
      },
      dailyMedQuery: "zolpidem",
      pubmedQuery: "zolpidem complex sleep behaviors falls elderly next-day impairment",
      pubmedTitle: "Zolpidem Complex Sleep Behaviors and Geriatric Fall Risks",
      kubPozolojiOzeti: [
        { durum: "Şiddetli İnsomni (Kısa Süreli — Yetişkin)", kubBilgisi: "KÜB'de yatmadan hemen önce tek doz 10 mg (yaşlılarda, kadınlarda ve karaciğer yetmezliğinde genellikle 5 mg); tedavi süresi birkaç gün–4 haftayı aşmamalıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Kısa Süreli İnsomni Tedavisi", aciklama: "Uykusuzluğun şiddetli ve yıpratıcı olduğu yetişkinlerde kısa süreli tedavi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptörünün alfa-1 (BZ1) alt birimine seçici olarak bağlanarak hızlı uyku başlatıcı (hipnotik) etki oluşturur.",
      farmakokinetikNotlar: ["Yarılanma ömrü kısadır (~2.5 saat); etkisi hızlı başladığından hasta yatağa girmeye hazır değilken alınmamalıdır."],
      yayginYanEtkiler: [{ sistem: "MSS", etkiler: "Gündüz uyku hali, baş dönmesi, baş ağrısı, anterograd amnezi, kabuslar" }],
      ciddiUyariListesi: [
        { baslik: "Kompleks Uyku Davranışları (Kutu Uyarısı)", onem: "kritik", aciklama: "Tam uyanık olmadan uyurgezerlik, uykuda araba kullanma veya yemek yeme gelişebilir; görülürse ilaç derhal kesilmelidir." },
        { baslik: "Yaşlılarda Düşme/Kırık, Bağımlılık ve Ertesi Gün Bozulması", onem: "kritik", aciklama: "Opioidlerle solunum depresyonu ve yaşlılarda düşme riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "Opioidler, Alkol, Fluvoksamin, Siprofloksasin ve SSS Depresanları", siddet: "Kontrendike / Yüksek", mekanizmaVeEtki: "Ağır solunum depresyonu, kompleks uyku davranışı ve toksik düzey artışı." }
      ],
      kontrendikasyonlar: ["Uyku apne sendromu, miyastenia gravis, ağır solunum yetmezliği, ağır karaciğer yetmezliği.", "Zolpideme bağlı kompleks uyku davranışı öyküsü."],
      hemsirelikBakimi: [
        { baslik: "Yatmadan Hemen Önce ve 7–8 Saat Uyku Payı", detay: "İlaç alındıktan sonra en az 7–8 saat kesintisiz uyku imkanı bulunmalıdır; hasta yatak kenarlıkları/düşme önlemleri açısından değerlendirilir." }
      ],
      hastaIzlemi: [{ parametre: "Kompleks Uyku Davranışları, Düşme Riski ve Ertesi Gün Dikkat", zamanlama: "İlk geceden itibaren her kontrolde", dikkatEdilecekler: "Gece amnezik yürüyüş, sabah sersemliği." }]
    }),
    brands: [
      {
        id: "stilnox-zolpidem",
        ticariAd: "Stilnox",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye tedarik durumu değişken)",
        piyasaDurumuNotu: "Türkiye'de ruhsatlı olmakla birlikte zolpidem preparatlarının eczane bulunurluğu dönemsel tedarik/ithalat kesintilerine bağlı olarak değişkenlik gösterebilmektedir.",
        farmasotikFormOzet: "Film kaplı tablet (10 mg)",
        farmasotikFormDetay: "10 mg zolpidem tartrat içeren çentikli film kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "10 mg Film Tablet", bilesim: "10 mg zolpidem tartrat", ambalaj: "Blister ambalaj" }],
        ekDogrulanmamisAlanlar: ["Stilnox / Sanval preparatlarının güncel anlık Türkiye piyasa bulunurluğu İTS/TİTCK üzerinden teyit edilmelidir."],
        digerTicariIsimler: [{ ad: "Sanval (piyasa bulunurluğu teyit edilmeli)", firma: "ilgili ruhsat", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "zopiklon",
      etkenMadde: "Zopiklon",
      enName: "Zopiclone",
      kategoriId: "uyku-ilaclari",
      farmakolojikGrup: "Uyku İlaçları",
      altIlacGrubu: "Siklopirrolon Türevi Hipnotikler (Z-İlaçları)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop)",
      atc: {
        kod: "N05CF01",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05C — Hipnotikler ve Sedatifler", "N05CF — Benzodiazepin Benzeri İlaçlar", "N05CF01 — Zopiklon"],
        whoDdd: "7.5 mg (Oral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Zopiklon ABD'de FDA ruhsatlı değildir (yalnızca S-enantiomeri eszopiklon ruhsatlıdır); TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
      pubmedQuery: "zopiclone metallic taste falls elderly dependence nursing",
      pubmedTitle: "Zopiclone Safety, Falls Risk and Dependence",
      kubPozolojiOzeti: [
        { durum: "Kısa Süreli İnsomni (Yetişkin)", kubBilgisi: "KÜB'de yatmadan hemen önce 7.5 mg (yaşlılarda ve karaciğer/böbrek yetmezliğinde 3.75 mg); maks. 4 hafta." }
      ],
      kullanimAlanlari: [
        { ad: "Kısa Süreli İnsomni (Uyku Başlatma/Sürdürme Güçlüğü)", aciklama: "Yetişkinlerde kısa süreli hipnotik tedavi (not: Imovane'ın Türkiye piyasasına arzı üretici tarafından durdurulmuştur).", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "GABA-A reseptör kompleksine bağlanarak klorür akışını ve santral inhibisyonu artırır.",
      farmakokinetikNotlar: ["Tükürük bezlerinden atılım nedeniyle tipik metalik/acı tat yan etkisi sık görülür."],
      yayginYanEtkiler: [{ sistem: "Özel / MSS", etkiler: "Ağızda metalik veya acı tat (disgözi), ağız kuruluğu, gündüz uyku hali, baş dönmesi" }],
      ciddiUyariListesi: [
        { baslik: "Piyasa Arzı Durumu & Bağımlılık / Düşme Riski", onem: "kritik", aciklama: "Yaşlılarda düşme/kırık riski, kompleks uyku davranışları ve opioidlerle solunum depresyonu." }
      ],
      ilacEtkilesimleri: [{ grup: "Opioidler, Alkol, Eritromisin ve SSS Depresanları", siddet: "Yüksek", mekanizmaVeEtki: "Solunum depresyonu ve sedasyon artışı." }],
      kontrendikasyonlar: ["Miyastenia gravis, solunum yetmezliği, ağır uyku apnesi, ağır karaciğer yetmezliği."],
      hemsirelikBakimi: [{ baslik: "Metalik Tat ve Düşme Önlemi", detay: "Hastaya ağızda metalik tat gelişebileceği, gece kalkarken destek alması gerektiği anlatılır." }],
      hastaIzlemi: [{ parametre: "Uyku Düzeni, Gündüz Sedasyonu ve Denge", zamanlama: "Kısa süreli tedavi boyunca", dikkatEdilecekler: "Ertesi gün performans bozukluğu, bağımlılık belirtileri." }]
    }),
    brands: [
      {
        id: "imovane-zopiklon",
        ticariAd: "Imovane",
        ruhsatSahibi: "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye piyasasına arzı durduruldu)",
        piyasaDurumuNotu: "Üretici firma tarafından ticari/ekonomik nedenlerle Türkiye piyasasına arzının durdurulduğu bildirilmiş olup eczane depolarında bulunmamaktadır (referans kayıt olarak yer alır).",
        farmasotikFormOzet: "Film kaplı tablet (7.5 mg) — Piyasada Yok",
        farmasotikFormDetay: "7.5 mg zopiklon içeren film tablet (güncel TİTCK aktif piyasada arzı durmuş ürün).",
        mevcutBirimDozlar: [{ etiket: "7.5 mg Film Tablet (Arzı Durduruldu)", bilesim: "7.5 mg zopiklon", ambalaj: "Blister ambalaj" }],
        ekDogrulanmamisAlanlar: ["Güncel TİTCK ruhsat iptali/askıya alma veya yeniden arz durumu ayrıca teyit edilmelidir."],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "midazolam",
      etkenMadde: "Midazolam (Midazolam hidroklorür)",
      enName: "Midazolam",
      kategoriId: "uyku-ilaclari",
      farmakolojikGrup: "Uyku İlaçları",
      altIlacGrubu: "Kısa Etkili Parenteral Benzodiazepin (Sedatif / Hipnotik)",
      receteTuru: "Yeşil reçete (Kontrole tabi psikotrop — hastane içi kullanım ağırlıklı)",
      atc: {
        kod: "N05CD08",
        hiyerarsi: ["N — Sinir Sistemi", "N05 — Psikoleptikler", "N05C — Hipnotikler ve Sedatifler", "N05CD — Benzodiazepin Türevleri", "N05CD08 — Midazolam"],
        whoDdd: "15 mg (Oral / Parenteral), 5 mg (Nazal), 10 mg (Sublingual)"
      },
      dailyMedQuery: "midazolam",
      pubmedQuery: "midazolam respiratory depression monitoring acute agitation sedation",
      pubmedTitle: "Midazolam Rapid Sedation and Cardiorespiratory Monitoring",
      kubPozolojiOzeti: [
        { durum: "Bilinçli Sedasyon, Anestezi İndüksiyonu ve Yoğun Bakım Sedasyonu", kubBilgisi: "KÜB'de yalnızca resüsitasyon donanımı bulunan koşullarda, yaşa ve kiloya göre yavaş IV/IM titrasyonla uygulanır." }
      ],
      kullanimAlanlari: [
        { ad: "İşlemsel Sedasyon ve Yoğun Bakım Sedasyonu", aciklama: "TİTCK KÜB onaylı hastane içi parenteral kullanım.", dogrulandi: true },
        { ad: "Akut Şiddetli Ajitasyon / Status Epileptikus (Hastane İçi)", aciklama: "Acil ve psikiyatri yoğun bakımda monitörize kısa süreli sedasyon.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Ultra-kısa/kısa etkili benzodiazepindir; GABA-A reseptörleri üzerinden hızlı anksiyoliz, sedasyon ve anterograd amnezi sağlar.",
      farmakokinetikNotlar: ["CYP3A4 ile metabolize olur; etkisi dakikalar içinde başlar."],
      yayginYanEtkiler: [{ sistem: "Solunum / KVS", etkiler: "Solunum depresyonu, hipotansiyon, uzamış sedasyon, paradoksal ajitasyon (nadir)" }],
      ciddiUyariListesi: [
        { baslik: "Apne, Solunum Arresti ve Kardiyak Arrest (Kutu Uyarısı)", onem: "kritik", aciklama: "Yalnızca sürekli solunum/SpO2 monitörizasyonu ve antidot (flumazenil) hazır bulunan ortamlarda uygulanmalıdır." }
      ],
      ilacEtkilesimleri: [
        { grup: "Opioidler ve Güçlü CYP3A4 İnhibitörleri", siddet: "Kontrendike / Kritik", mekanizmaVeEtki: "Derin apne ve hipotansiyon riski." }
      ],
      kontrendikasyonlar: ["Benzodiazepin aşırı duyarlılığı.", "Ağır solunum yetmezliği veya akut solunum depresyonu."],
      hemsirelikBakimi: [
        { baslik: "Sürekli Monitörizasyon ve Antidot Hazırlığı", detay: "Parenteral uygulama sırasında SpO2, solunum sayısı, kan basıncı sürekli izlenir; O2, balon-valf-maske ve flumazenil erişilebilir tutulur." }
      ],
      hastaIzlemi: [{ parametre: "SpO2, Solunum Hızı, KB ve Bilinç/Sedasyon Skoru", zamanlama: "Uygulama boyunca ve derlenme süresince sürekli", dikkatEdilecekler: "Apne, SpO2 <90%, bradipne, hipotansiyon." }]
    }),
    brands: [
      {
        id: "dormicum-midazolam",
        ticariAd: "Dormicum",
        ruhsatSahibi: "DEVA Holding A.Ş. / Roche",
        farmasotikFormOzet: "Enjeksiyonluk/infüzyonluk çözelti içeren ampul (5 mg/5 ml, 15 mg/3 ml, 50 mg/10 ml)",
        farmasotikFormDetay: "Farklı konsantrasyonlarda IM/IV ampul formları.",
        mevcutBirimDozlar: [{ etiket: "5 mg/5 ml, 15 mg/3 ml, 50 mg/10 ml Ampul", bilesim: "Midazolam HCl", ambalaj: "Ampul" }],
        digerTicariIsimler: [{ ad: "Demizolam / Sedozolam", firma: "ilgili hastane müstahzarları", kayitId: null }]
      }
    ]
  },

  // ================= DEHB İLAÇLARI =================
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "metilfenidat",
      etkenMadde: "Metilfenidat (Metilfenidat hidroklorür)",
      enName: "Methylphenidate",
      kategoriId: "dehb-ilaclari",
      farmakolojikGrup: "DEHB İlaçları",
      altIlacGrubu: "Merkezi Sinir Sistemi Stimülanları (Psikostimülanlar)",
      receteTuru: "Kırmızı reçete (Özel kontrole tabi stimülan)",
      atc: {
        kod: "N06BA04",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06B — Psikostimülanlar ve Nootropikler", "N06BA — Santral Etkili Sempatomimetikler", "N06BA04 — Metilfenidat"],
        whoDdd: "30 mg (Oral)"
      },
      dailyMedQuery: "methylphenidate",
      pubmedQuery: "methylphenidate ADHD growth blood pressure heart rate abuse monitoring",
      pubmedTitle: "Methylphenidate Cardiovascular, Growth and Abuse Monitoring",
      kubPozolojiOzeti: [
        { durum: "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (≥6 Yaş ve Yetişkin)", kubBilgisi: "KÜB'de anlık salımlı (Ritalin) günde 1–2 kez düşük doz başlangıç; uzun etkili formlar (Concerta 18–54 mg, Medikinet Retard 5–40 mg/60 mg) sabah günde tek doz olarak kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)", aciklama: "6 yaş ve üzeri çocuklar, ergenler ve formuna göre yetişkinlerde kapsamlı tedavi programının parçası.", dogrulandi: true },
        { ad: "Narkolepsi (Ritalin KÜB)", aciklama: "Anlık salımlı formda gündüz aşırı uyuklama tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Presinaptik dopamin ve noradrenalin taşıyıcılarını (DAT/NET) bloke ederek prefrontal korteks ve striatumda katekolamin düzeylerini artırır.",
      farmakokinetikNotlar: ["Ritalin anlık salımlı (~3–4 saat etki); Ritalin LA, Medikinet Retard ve Concerta (OROS) farklı salım profillerine sahip uzun etkili formlardır; birebir mg değişimi yapılmadan önce form özellikleri dikkate alınır."],
      yayginYanEtkiler: [
        { sistem: "GİS / Büyüme", etkiler: "İştah azalması, kilo kaybı, karın ağrısı, bulantı" },
        { sistem: "MSS / KVS", etkiler: "Uykusuzluk, baş ağrısı, sinirlilik, taşikardi, hafif kan basıncı artışı, ağız kuruluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Kötüye Kullanım, Bağımlılık ve Saptırma Riski (Kutu Uyarısı)", onem: "kritik", aciklama: "Kırmızı reçeteye tabidir; ilaç saklanması ve kötüye kullanım açısından yakından izlenmelidir." },
        { baslik: "Kardiyovasküler Riskler ve Ani Ölüm", onem: "kritik", aciklama: "Yapısal kalp hastalığı, kardiyomiyopati veya ciddi aritmi öyküsü tedavi öncesi mutlaka taranmalıdır." },
        { baslik: "Çocuklarda Büyüme (Boy/Kilo) Baskılanması & Psikoz/Mani/Priapizm", onem: "yuksek", aciklama: "Uzun süreli kullanımda boy ve kilo persentilleri takip edilmeli; yeni halüsinasyon, mani veya tik kötüleşmesi izlenmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Ağır hipertansif kriz riski (en az 14 gün ara)." },
        { grup: "Vazopresörler, Antihipertansifler ve Risperidon/Antipsikotikler", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Kan basıncı dalgalanması ve antipsikotikle doz değişiminde EPS riski." }
      ],
      kontrendikasyonlar: [
        "Belirgin anksiyete, ajitasyon veya psikotik belirtiler; Tourette sendromu / aile öyküsü (KÜB).",
        "Glokom, feokromositoma, hipertiroidizm.",
        "Ağır hipertansiyon, anjina, kardiyak aritmiler, yapısal kalp hastalığı.",
        "MAOİ'lerle eşzamanlı kullanım ve son 14 gün."
      ],
      hemsirelikBakimi: [
        { baslik: "Sabah Uygulaması ve Yemek İlişkisi", detay: "Concerta yemekten bağımsız sabah bütün yutulur (boş kabuk dışkıda görülebilir); Medikinet Retard kahvaltı ile veya hemen sonrasında alınmalıdır (aç karnına salım hızlanır)." },
        { baslik: "Büyüme Eğrisi ve Kardiyak Tarama", detay: "Çocuklarda her vizitte boy, kilo, nabız ve tansiyon ölçülerek büyüme eğrisine işlenir." }
      ],
      hastaIzlemi: [
        { parametre: "Boy, Kilo, Nabız ve Kan Basıncı", zamanlama: "Başlangıçta, her doz artışında ve en az 6 ayda bir (kiloda 3 ayda bir)", dikkatEdilecekler: "Büyüme eğrisinden sapma, taşikardi, hipertansiyon." },
        { parametre: "Psikiyatrik Belirtiler ve Uyku/İştah", zamanlama: "Her kontrolde", dikkatEdilecekler: "Tikler, agresyon, psikotik belirtiler, akşam rebound irritabilitesi." }
      ]
    }),
    brands: [
      {
        id: "ritalin-metilfenidat",
        ticariAd: "Ritalin / Ritalin LA",
        ruhsatSahibi: "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (10 mg) ve Modifiye Salımlı LA Kapsül (20, 30 mg)",
        farmasotikFormDetay: "Anlık salımlı 10 mg tablet ve uzun etkili LA kapsül formları.",
        mevcutBirimDozlar: [
          { etiket: "10 mg Tablet", bilesim: "10 mg metilfenidat HCl (kısa etkili)", ambalaj: "30 tablet blister" },
          { etiket: "Ritalin LA 20 / 30 mg Kapsül", bilesim: "20 mg veya 30 mg metilfenidat HCl (modifiye salımlı)", ambalaj: "30 kapsül şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Concerta", firma: "Johnson & Johnson", kayitId: "concerta-metilfenidat" },
          { ad: "Medikinet Retard", firma: "Assos İlaç", kayitId: "medikinet-metilfenidat" }
        ]
      },
      {
        id: "concerta-metilfenidat",
        ticariAd: "Concerta",
        ruhsatSahibi: "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "OROS Kontrollü Salım Tableti (18, 27, 36, 54 mg)",
        farmasotikFormDetay: "Ozmotik kontrollü salım sistemiyle ~12 saat etki sağlayan, kırılmadan/çiğnenmeden yutulan tabletler.",
        mevcutBirimDozlar: [{ etiket: "18 / 27 / 36 / 54 mg Kontrollü Salım Tableti", bilesim: "Belirtilen güçte metilfenidat HCl", ambalaj: "30 tablet şişe" }],
        digerTicariIsimler: [
          { ad: "Ritalin / Ritalin LA", firma: "Novartis", kayitId: "ritalin-metilfenidat" },
          { ad: "Medikinet Retard", firma: "Assos İlaç", kayitId: "medikinet-metilfenidat" }
        ]
      },
      {
        id: "medikinet-metilfenidat",
        ticariAd: "Medikinet Retard",
        ruhsatSahibi: "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
        farmasotikFormOzet: "Değiştirilmiş salımlı sert kapsül (5, 10, 20, 30, 40 mg)",
        farmasotikFormDetay: "%50 hızlı + %50 yavaş salımlı pellet içeren, kahvaltıyla birlikte alınan (yutma güçlüğünde kapsül açılarak elma püresine serpilebilen) kapsüller.",
        mevcutBirimDozlar: [{ etiket: "5 / 10 / 20 / 30 / 40 mg Retard Kapsül", bilesim: "Belirtilen güçte metilfenidat HCl", ambalaj: "30 kapsül blister" }],
        digerTicariIsimler: [
          { ad: "Ritalin / Ritalin LA", firma: "Novartis", kayitId: "ritalin-metilfenidat" },
          { ad: "Concerta", firma: "Johnson & Johnson", kayitId: "concerta-metilfenidat" }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "atomoksetin",
      etkenMadde: "Atomoksetin (Atomoksetin hidroklorür)",
      enName: "Atomoxetine",
      kategoriId: "dehb-ilaclari",
      farmakolojikGrup: "DEHB İlaçları",
      altIlacGrubu: "Seçici Noradrenalin Geri Alım İnhibitörü (Non-Stimülan DEHB İlacı)",
      atc: {
        kod: "N06BA09",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06B — Psikostimülanlar ve Nootropikler", "N06BA — Santral Etkili Sempatomimetikler", "N06BA09 — Atomoksetin"],
        whoDdd: "80 mg (Oral)"
      },
      dailyMedQuery: "atomoxetine",
      pubmedQuery: "atomoxetine suicidal ideation hepatotoxicity cardiovascular monitoring ADHD",
      pubmedTitle: "Atomoxetine Suicidality Warning, Hepatotoxicity and Monitoring",
      kubPozolojiOzeti: [
        { durum: "DEHB (≥6 Yaş Çocuklar ve Yetişkinler)", kubBilgisi: "KÜB'de ≤70 kg çocuklarda kiloya göre (~0.5 mg/kg/gün başlangıç, hedef ~1.2 mg/kg/gün); >70 kg ve yetişkinlerde 40 mg/gün başlangıç, hedef 80–100 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)", aciklama: "Stimülan olmayan (bağımlılık riski taşımayan) 24 saat etkili DEHB tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Presinaptik noradrenalin taşıyıcısını (NET) seçici olarak inhibe ederek prefrontal kortekste noradrenalin ve dolaylı olarak dopamini artırır.",
      farmakokinetikNotlar: ["Tam klinik etkinin görülmesi 4–6 hafta sürebilir.", "CYP2D6 üzerinden metabolize olur (fluoksetin/paroksetin ile düzeyi belirgin artar)."],
      yayginYanEtkiler: [{ sistem: "GİS / KVS / MSS", etkiler: "İştah azalması, karın ağrısı, bulantı, somnolans veya uykusuzluk, ağız kuruluğu, nabız ve tansiyon artışı" }],
      ciddiUyariListesi: [
        { baslik: "Çocuk ve Ergenlerde İntihar Düşüncesi Riski (Kutu Uyarısı)", onem: "kritik", aciklama: "Özellikle tedavinin ilk aylarında ve doz değişikliklerinde intihar düşüncesi, agresyon ve duygu durum değişimleri yakından izlenmelidir." },
        { baslik: "Ağır Karaciğer Hasarı (Nadir Hepatotoksisite)", onem: "kritik", aciklama: "Sarılık, koyu idrar, kaşıntı veya transaminaz yüksekliği gelişirse ilaç derhal ve kalıcı olarak kesilmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Ciddi hipertansiyon ve hipertermi riski (14 gün ara)." },
        { grup: "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin, Kinidin)", siddet: "Yüksek", mekanizmaVeEtki: "Atomoksetin maruziyetini birkaç kat artırır; KÜB uyarınca doz artışı yavaşlatılmalı/sınırlandırılmalıdır." }
      ],
      kontrendikasyonlar: ["MAOİ'lerle eşzamanlı kullanım.", "Dar açılı glokom.", "Feokromositoma, ciddi kardiyovasküler veya serebrovasküler bozukluklar."],
      hemsirelikBakimi: [
        { baslik: "Kapsül Açılmamalı (Oküler İritasyon Riski)", detay: "Kapsül içeriği gözü tahriş edebileceğinden kapsüller açılmamalı, bütün yutulmalıdır; yutamayanlarda oral çözelti tercih edilir." },
        { baslik: "Gecikmeli Etki Bilgilendirmesi", detay: "Tam etkinin 4–6 haftada ortaya çıkacağı aileye ve hastaya anlatılır." }
      ],
      hastaIzlemi: [
        { parametre: "İntihar Düşüncesi / Davranış, Nabız, KB, Boy/Kilo ve Sarılık Belirtileri", zamanlama: "İlk aylarda sık ve her kontrolde", dikkatEdilecekler: "Düşmanlık, intihar düşüncesi, koyu idrar, sağ üst kadran ağrısı." }
      ]
    }),
    brands: [
      {
        id: "strattera-atomoksetin",
        ticariAd: "Strattera",
        ruhsatSahibi: "Lilly İlaç Ticaret Limited Şirketi",
        farmasotikFormOzet: "Sert kapsül (10, 18, 25, 40, 60, 80, 100 mg) ve Oral çözelti (4 mg/ml)",
        farmasotikFormDetay: "Geniş doz aralıklı sert kapsüller ve 4 mg/ml oral çözelti (normal reçete ile verilir).",
        mevcutBirimDozlar: [
          { etiket: "10 / 18 / 25 / 40 / 60 / 80 / 100 mg Kapsül", bilesim: "Belirtilen güce eşdeğer atomoksetin HCl", ambalaj: "28 kapsül blister" },
          { etiket: "4 mg/ml Oral Çözelti", bilesim: "1 ml'de 4 mg atomoksetin", ambalaj: "Şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Atoksin", firma: "ilgili jenerik", kayitId: null },
          { ad: "Attex", firma: "Abdi İbrahim", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "guanfasin",
      etkenMadde: "Guanfasin (Guanfasin hidroklorür)",
      enName: "Guanfacine",
      kategoriId: "dehb-ilaclari",
      farmakolojikGrup: "DEHB İlaçları",
      altIlacGrubu: "Selektif Alfa-2A Adrenerjik Reseptör Agonisti (Non-Stimülan)",
      receteTuru: "Kısıtlanmış beyaz reçete (Uzman hekim / sağlık kurulu raporu)",
      atc: {
        kod: "C02AC02",
        hiyerarsi: ["C — Kardiyovasküler Sistem", "C02 — Antihipertansifler", "C02A — Santral Etkili Antiadrenerjikler", "C02AC — İmidazolin Reseptör Agonistleri", "C02AC02 — Guanfasin"],
        whoDdd: "3 mg (Oral)"
      },
      dailyMedQuery: "guanfacine",
      pubmedQuery: "guanfacine extended release ADHD hypotension bradycardia rebound hypertension",
      pubmedTitle: "Guanfacine ER Hemodynamic Safety and Tapering Requirements",
      kubPozolojiOzeti: [
        { durum: "DEHB (6–17 Yaş Çocuk ve Ergenler)", kubBilgisi: "KÜB'de günde 1 kez 1 mg başlangıç; haftalık 1 mg artışla kiloya göre 1–7 mg/gün idame; keserken kademeli azaltılmalıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (6–17 Yaş)", aciklama: "Stimülanların uygun olmadığı, tolere edilemediği veya etkisiz kaldığı çocuk ve ergenlerde.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Prefrontal korteksteki postsinaptik alfa-2A adrenerjik reseptörleri seçici olarak uyararak dikkat, çalışma belleği ve dürtü kontrolünü güçlendirir; santral sempatik çıkışı azaltır.",
      farmakokinetikNotlar: ["Yüksek yağlı yemekle birlikte alınırsa Cmax belirgin artar (uzatılmış salım bozulabilir; yüksek yağlı öğünle alınmamalıdır)."],
      yayginYanEtkiler: [{ sistem: "KVS / MSS", etkiler: "Somnolans, yorgunluk, hipotansiyon, bradikardi, baş ağrısı, karın ağrısı" }],
      ciddiUyariListesi: [
        { baslik: "Hipotansiyon, Bradikardi ve Senkop", onem: "kritik", aciklama: "Özellikle başlangıçta ve doz artışlarında nabız ve kan basıncı düşüşü gelişebilir." },
        { baslik: "Ani Kesilmede Rebound Hipertansiyon", onem: "yuksek", aciklama: "Tedavi aniden kesilirse kan basıncı ve kalp hızında tehlikeli sıçrama görülebilir; kademeli azaltılmalıdır." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP3A4 İnhibitörleri/İndükleyicileri & Valproat / Antihipertansifler", siddet: "Yüksek", mekanizmaVeEtki: "Guanfasin düzeyinde değişiklik (doz ayarı gerekir) ve aditif hipotansiyon/sedasyon." }
      ],
      kontrendikasyonlar: ["Guanfasine aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Bütün Yutma ve Yüksek Yağlı Öğün Uyarısı", detay: "Uzatılmış salımlı tablet ezilmemeli/çiğnenmemeli; yüksek yağlı yemeklerle birlikte verilmemelidir." },
        { baslik: "Aniden Bırakmama Eğitimi", detay: "Rebound hipertansiyonu önlemek için ilacın atlanmaması ve hekim planıyla azaltılarak kesilmesi aileye öğretilir." }
      ],
      hastaIzlemi: [{ parametre: "Kan Basıncı, Nabız ve Sedasyon", zamanlama: "Başlangıçta, her doz artışında haftalık ve idamede 3 ayda bir", dikkatEdilecekler: "Bradikardi, ortostatik hipotansiyon, senkop." }]
    }),
    brands: [
      {
        id: "guago-guanfasin",
        ticariAd: "Guago",
        ruhsatSahibi: "Farma-Tek İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Uzatılmış salımlı tablet (1 mg, 3 mg vb. dozlar)",
        farmasotikFormDetay: "DEHB tedavisinde kullanılan uzatılmış salımlı guanfasin tabletleri.",
        mevcutBirimDozlar: [{ etiket: "1 mg / 3 mg Uzatılmış Salımlı Tablet (diğer dozlar KÜB'ten teyit edilmeli)", bilesim: "Guanfasin HCl", ambalaj: "Blister ambalaj" }],
        ekDogrulanmamisAlanlar: ["Guago'nun tüm ruhsatlı mg doz seçenekleri (2 mg / 4 mg bulunurluğu) TİTCK KÜB üzerinden teyit edilmelidir."],
        digerTicariIsimler: [{ ad: "Arislow ER", firma: "Ali Raif İlaç", kayitId: "arislow-guanfasin" }]
      },
      {
        id: "arislow-guanfasin",
        ticariAd: "Arislow ER",
        ruhsatSahibi: "Ali Raif İlaç San. A.Ş.",
        farmasotikFormOzet: "Uzatılmış salımlı tablet (1, 2, 3 mg vb. dozlar)",
        farmasotikFormDetay: "Eşdeğer uzatılmış salımlı guanfasin tablet formları.",
        mevcutBirimDozlar: [{ etiket: "1 / 2 / 3 mg ER Tablet (4 mg bulunurluğu teyit edilmeli)", bilesim: "Guanfasin HCl", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: [{ ad: "Guago", firma: "Farma-Tek İlaç", kayitId: "guago-guanfasin" }]
      }
    ]
  },

  // ================= DİĞER PSİKİYATRİK İLAÇLAR =================
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "donepezil",
      etkenMadde: "Donepezil (Donepezil hidroklorür)",
      enName: "Donepezil",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Demans İlaçları — Asetilkolinesteraz İnhibitörü",
      atc: {
        kod: "N06DA02",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06D — Antidemans İlaçlar", "N06DA — Antikolinesterazlar", "N06DA02 — Donepezil"],
        whoDdd: "7.5 mg (Oral)"
      },
      dailyMedQuery: "donepezil",
      pubmedQuery: "donepezil bradycardia syncope GI bleeding nursing monitoring",
      pubmedTitle: "Donepezil Vagotonic Cardiac Effects and Nursing Monitoring",
      kubPozolojiOzeti: [
        { durum: "Hafif-Orta-Şiddetli Alzheimer Demansı (Yetişkin)", kubBilgisi: "KÜB'de yatmadan önce günde 1 kez 5 mg başlangıç; 4–6 hafta sonra günde 1 kez 10 mg." }
      ],
      kullanimAlanlari: [
        { ad: "Alzheimer Tipi Demans", aciklama: "Hafif, orta ve şiddetli evre semptomatik tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Santral sinir sisteminde asetilkolinesteraz enzimini geri dönüşümlü inhibe ederek kolinerjik nörotransmisyonu artırır.",
      farmakokinetikNotlar: ["Yarılanma ömrü ~70 saattir; gece yatmadan önce uygulanır (kabus yaparsa hekimle sabah uygulaması değerlendirilir)."],
      yayginYanEtkiler: [{ sistem: "GİS / MSS", etkiler: "Bulantı, ishal, iştahsızlık, kilo kaybı, kas krampları, uykusuzluk veya canlı rüyalar" }],
      ciddiUyariListesi: [
        { baslik: "Bradikardi, AV Blok ve Senkop (Vagotonik Etki)", onem: "kritik", aciklama: "Hasta sinüs sendromu veya iletim kusuru olan yaşlılarda bradikardi ve düşme/senkopa yol açabilir." },
        { baslik: "Peptik Ülser ve GİS Kanaması", onem: "yuksek", aciklama: "Mide asit sekresyonunu artırır; NSAİİ kullananlarda kanama riski yükselir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Antikolinerjikler & Beta-Blokerler / Digoksin / NSAİİ'ler", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Antikolinerjikler etkinliği antagonize eder; beta-blokerlerle bradikardi artar; NSAİİ'lerle GİS kanaması." }
      ],
      kontrendikasyonlar: ["Donepezile veya piperidin türevlerine aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Nabız, Kilo ve Gece Uygulaması", detay: "Her vizitte nabız ve kilo ölçülür; aileye bradikardi/bayılma ve siyah dışkı (melena) belirtileri öğretilir." }
      ],
      hastaIzlemi: [{ parametre: "Nabız, Kilo, GİS Kanama Bulguları ve Bilişsel Durum", zamanlama: "Başlangıçta ve her kontrolde", dikkatEdilecekler: "Nabız <50–55/dk, senkop, melena, belirgin kilo kaybı." }]
    }),
    brands: [
      {
        id: "aricept-donepezil",
        ticariAd: "Aricept",
        ruhsatSahibi: "Pfizer PFE İlaçları A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (5 mg ve 10 mg)",
        farmasotikFormDetay: "5 mg ve 10 mg donepezil HCl içeren film tabletler.",
        mevcutBirimDozlar: [{ etiket: "5 mg / 10 mg Film Tablet", bilesim: "5 mg veya 10 mg donepezil HCl", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [
          { ad: "Doenza", firma: "ilgili jenerik", kayitId: null },
          { ad: "Alzil", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "rivastigmin",
      etkenMadde: "Rivastigmin",
      enName: "Rivastigmine",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Demans İlaçları — Asetil/Bütirilkolinesteraz İnhibitörü",
      atc: {
        kod: "N06DA03",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06D — Antidemans İlaçlar", "N06DA — Antikolinesterazlar", "N06DA03 — Rivastigmin"],
        whoDdd: "9 mg (Oral), 9.5 mg/24 saat (Transdermal flaster)"
      },
      dailyMedQuery: "rivastigmine",
      pubmedQuery: "rivastigmine transdermal patch medication error nursing GI weight loss",
      pubmedTitle: "Rivastigmine Transdermal Safety and Medication Error Prevention",
      kubPozolojiOzeti: [
        { durum: "Alzheimer ve Parkinson Demansı", kubBilgisi: "KÜB'de oral günde 2 kez 1.5 mg başlangıç (maks. 12 mg/gün); transdermal flaster günde 1 kez 4.6 mg/24 saat başlangıç, idame 9.5 mg/24 saat (gerektiğinde 13.3 mg/24 saat)." }
      ],
      kullanimAlanlari: [
        { ad: "Alzheimer Demansı ve Parkinson Hastalığına Bağlı Demans", aciklama: "Hafif-orta (ve flaster formda şiddetli) demans tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Hem asetilkolinesteraz hem bütirilkolinesterazı psödo-geri dönüşümsüz olarak inhibe eder.",
      farmakokinetikNotlar: ["Transdermal flaster GİS yan etkilerini (bulantı/kusma) oral forma göre belirgin azaltır; ancak eski flaster çıkarılmadan yenisinin yapıştırılması doz aşımına yol açar."],
      yayginYanEtkiler: [{ sistem: "GİS / Lokal", etkiler: "Bulantı, kusma, iştahsızlık, kilo kaybı, baş dönmesi, flaster yerinde eritem" }],
      ciddiUyariListesi: [
        { baslik: "Çoklu Flaster Uygulamasına Bağlı Doz Aşımı Hatası", onem: "kritik", aciklama: "Eski bant çıkarılmadan ikinci bant yapıştırılırsa ağır kolinerjik kriz (kusma, bradikardi, solunum depresyonu) gelişebilir." },
        { baslik: "Şiddetli Kusmaya Bağlı Dehidratasyon / Özofagus Rüptürü (Nadir) & Bradikardi", onem: "yuksek", aciklama: "3 günden uzun ara verilirse en düşük doza dönülmelidir." }
      ],
      ilacEtkilesimleri: [{ grup: "Antikolinerjikler ve Beta-Blokerler", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Etki antagonizması ve bradikardi artışı." }],
      kontrendikasyonlar: ["Rivastigmine, diğer karbamat türevlerine aşırı duyarlılık.", "Önceki flaster kullanımında alerjik kontakt dermatit öyküsü."],
      hemsirelikBakimi: [
        { baslik: "Transdermal Flaster Protokolü (Kritik)", detay: "Her gün aynı saatte ÖNCE eski flaster çıkarılır, ardından yeni flaster temiz/kuru/kılsız sırt-üst kol-göğüs derisine yapıştırılır; aynı bölgeye 14 gün içinde tekrar yapıştırılmaz; üzerine tarih yazılır." }
      ],
      hastaIzlemi: [{ parametre: "Uygulanan Flaster Sayısı, Kilo, GİS ve Nabız", zamanlama: "Günlük bakıcı kontrolü ve her vizitte", dikkatEdilecekler: "Çift bant varlığı, >3 gün ara sonrası titrasyon, kilo kaybı." }]
    }),
    brands: [
      {
        id: "exelon-rivastigmin",
        ticariAd: "Exelon",
        ruhsatSahibi: "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Kapsül (1.5–6 mg), Transdermal Flaster (4.6, 9.5, 13.3 mg/24 sa) ve Oral Solüsyon",
        farmasotikFormDetay: "Oral kapsül, oral solüsyon ve 24 saatlik transdermal flaster formları.",
        mevcutBirimDozlar: [
          { etiket: "4.6 / 9.5 / 13.3 mg/24 saat Transdermal Flaster", bilesim: "24 saatte salınan rivastigmin", ambalaj: "30 flaster" },
          { etiket: "1.5 / 3 / 4.5 / 6 mg Kapsül & Oral Solüsyon", bilesim: "Rivastigmin hidrojen tartrat", ambalaj: "Blister / Şişe" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "galantamin",
      etkenMadde: "Galantamin (Galantamin hidrobromür)",
      enName: "Galantamine",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Demans İlaçları — Kolinesteraz İnhibitörü ve Nikotinik Modülatör",
      atc: {
        kod: "N06DA04",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06D — Antidemans İlaçlar", "N06DA — Antikolinesterazlar", "N06DA04 — Galantamin"],
        whoDdd: "16 mg (Oral)"
      },
      dailyMedQuery: "galantamine",
      pubmedQuery: "galantamine Alzheimer bradycardia SJS Stevens-Johnson monitoring",
      pubmedTitle: "Galantamine Dual Mechanism, Cardiac and Skin Safety",
      kubPozolojiOzeti: [
        { durum: "Hafif-Orta Şiddette Alzheimer Demansı", kubBilgisi: "KÜB'de günde 1 kez 8 mg uzatılmış salımlı kapsül ile 4 hafta başlangıç; idame 16–24 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Hafif ve Orta Şiddette Alzheimer Tipi Demans", aciklama: "Bilişsel belirtilerin semptomatik tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Geri dönüşümlü asetilkolinesteraz inhibitörüdür ve aynı zamanda presinaptik nikotinik reseptörleri allosterik olarak modüle eder.",
      farmakokinetikNotlar: ["CYP2D6 ve CYP3A4 üzerinden metabolize olur; böbrek/karaciğer yetmezliğinde doz sınırı gerekir."],
      yayginYanEtkiler: [{ sistem: "GİS / MSS", etkiler: "Bulantı, kusma, ishal, iştahsızlık, kilo kaybı, baş dönmesi, bradikardi" }],
      ciddiUyariListesi: [
        { baslik: "Bradikardi / Senkop ve Ciddi Deri Reaksiyonları (SJS/AGEP)", onem: "yuksek", aciklama: "Döküntü görülürse kesilmelidir; kolinerjik vagotonik riskler geçerlidir." }
      ],
      ilacEtkilesimleri: [{ grup: "Güçlü CYP2D6/3A4 İnhibitörleri, Antikolinerjikler ve Beta-Blokerler", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Düzey artışı ve bradikardi riski." }],
      kontrendikasyonlar: ["Ağır karaciğer veya ağır böbrek yetmezliği.", "Galantamine aşırı duyarlılık."],
      hemsirelikBakimi: [{ baslik: "Sabah Kahvaltıyla Uygulama ve Sıvı Desteği", detay: "GİS toleransı için sabah yemekle birlikte ve yeterli sıvı ile uygulanır." }],
      hastaIzlemi: [{ parametre: "Nabız, Kilo, Döküntü ve GİS Toleransı", zamanlama: "Titrasyonda aylık", dikkatEdilecekler: "Bradikardi, senkop, kilo kaybı." }]
    }),
    brands: [
      {
        id: "reminyl-galantamin",
        ticariAd: "Reminyl",
        ruhsatSahibi: "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
        piyasaDurumuNotu: "TİTCK ruhsatlı olmakla birlikte bazı dozlarda dönemsel tedarik/bulunabilirlik dalgalanmaları bildirilmektedir.",
        farmasotikFormOzet: "Uzatılmış salımlı kapsül (8, 16, 24 mg)",
        farmasotikFormDetay: "Günde tek doz uzatılmış salımlı kapsül formları.",
        mevcutBirimDozlar: [{ etiket: "8 / 16 / 24 mg Uzatılmış Salımlı Kapsül", bilesim: "Belirtilen güce eşdeğer galantamin HBr", ambalaj: "28 kapsül blister" }],
        ekDogrulanmamisAlanlar: ["Reminyl'in güncel eczane depo bulunurluğu TİTCK/İTS üzerinden teyit edilmelidir."],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "memantin",
      etkenMadde: "Memantin (Memantin hidroklorür)",
      enName: "Memantine",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Demans İlaçları — NMDA Glutamat Reseptör Antagonisti",
      atc: {
        kod: "N06DX01",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06D — Antidemans İlaçlar", "N06DX — Diğer Antidemans İlaçlar", "N06DX01 — Memantin"],
        whoDdd: "20 mg (Oral)"
      },
      dailyMedQuery: "memantine",
      pubmedQuery: "memantine Alzheimer renal clearance urine pH monitoring",
      pubmedTitle: "Memantine NMDA Antagonism and Renal Safety",
      kubPozolojiOzeti: [
        { durum: "Orta ve Şiddetli Alzheimer Hastalığı", kubBilgisi: "KÜB'de haftalık 5 mg artışlarla (1. hafta 5 mg → 4. hafta 20 mg/gün) titre edilir; orta-ağır böbrek yetmezliğinde maks. 10 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Orta ve Şiddetli Alzheimer Hastalığı", aciklama: "Monoterapi veya donepezil gibi kolinesteraz inhibitörlerine ek tedavi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Düşük-orta afiniteli, voltaja bağımlı, yarışmasız NMDA reseptör antagonisti olup patolojik glutamat eksitotoksisitesini azaltır.",
      farmakokinetikNotlar: ["Büyük oranda böbreklerden değişmeden atılır; idrar pH'sını alkaliye çeviren durumlar klirensi belirgin azaltabilir."],
      yayginYanEtkiler: [{ sistem: "MSS / Genel", etkiler: "Baş dönmesi, baş ağrısı, kabızlık, somnolans, hipertansiyon" }],
      ciddiUyariListesi: [{ baslik: "Böbrek Yetmezliğinde Birikim ve İdrar pH Etkileşimi", onem: "orta", aciklama: "Alkali idrar (karbonik anhidraz inhibitörleri, şiddetli İYE, katı vejetaryen diyet) memantin düzeyini artırabilir." }],
      ilacEtkilesimleri: [{ grup: "Amantadin, Ketamin, Dekstrometorfan & Karbonik Anhidraz İnhibitörleri", siddet: "Orta", mekanizmaVeEtki: "NMDA blokajında artış (psikoz/konfüzyon) ve renal atılımda azalma." }],
      kontrendikasyonlar: ["Memantine aşırı duyarlılık."],
      hemsirelikBakimi: [{ baslik: "Haftalık Titrasyon ve Damla Ölçümü", detay: "5 mg'dan 20 mg'a 4 haftalık kademeli çıkışa uyulur; damla formunda pompa/damlalık talimatına göre ölçülür." }],
      hastaIzlemi: [{ parametre: "Böbrek Fonksiyonu (CrCl) ve Konfüzyon/Ajitasyon", zamanlama: "Başlangıçta ve vizitlerde", dikkatEdilecekler: "Baş dönmesi, halüsinasyon, İYE varlığı." }]
    }),
    brands: [
      {
        id: "ebixa-memantin",
        ticariAd: "Ebixa",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı tablet (10, 20 mg) ve Oral damla çözeltisi (10 mg/g)",
        farmasotikFormDetay: "10 mg, 20 mg film kaplı tablet ve 10 mg/g oral damla.",
        mevcutBirimDozlar: [
          { etiket: "10 mg / 20 mg Film Tablet", bilesim: "10 mg veya 20 mg memantin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "10 mg/g Oral Damla", bilesim: "Damla başına 0.5 mg memantin HCl", ambalaj: "Şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Memaxa", firma: "ilgili jenerik", kayitId: null },
          { ad: "Melanda", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "buprenorfin-nalokson",
      etkenMadde: "Buprenorfin / Nalokson",
      enName: "Buprenorphine and naloxone",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Opioid Bağımlılığı İdame Tedavisi (Parsiyel Agonist / Antagonist)",
      receteTuru: "Kırmızı reçete / Özel AMATEM ve ruhsatlı merkez protokolü",
      atc: {
        kod: "N07BC51",
        hiyerarsi: ["N — Sinir Sistemi", "N07 — Diğer Sinir Sistemi İlaçları", "N07B — Bağımlılık Bozukluklarında Kullanılan İlaçlar", "N07BC — Opioid Bağımlılığında Kullanılan İlaçlar", "N07BC51 — Buprenorfin, kombinasyonlar"],
        whoDdd: "8 mg (Sublingual)"
      },
      dailyMedQuery: "buprenorphine naloxone",
      pubmedQuery: "buprenorphine naloxone precipitated withdrawal liver respiratory depression nursing",
      pubmedTitle: "Buprenorphine/Naloxone Induction, Safety and Nursing Monitoring",
      kubPozolojiOzeti: [
        { durum: "Opioid Bağımlılığı İdame Tedavisi (≥15/16 Yaş)", kubBilgisi: "KÜB'de yalnızca hasta nesnel opioid yoksunluk belirtileri göstermeye başladıktan sonra dilaltı indüksiyon (tipik idame genellikle 8–16 mg/gün buprenorfin eşdeğeri; maks. 24 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Opioid Bağımlılığı İkame / İdame Tedavisi", aciklama: "Tıbbi, sosyal ve psikolojik tedavi çerçevesi içinde opioid kullanım bozukluğu tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Buprenorfin yüksek afiniteli mü-opioid parsiyel agonistidir (aşermeyi ve yoksunluğu bastırır, tavan etki gösterir); nalokson ise dilaltı emilimi çok düşük olup kötüye kullanım amaçlı IV enjekte edilirse akut yoksunluk tetikler.",
      farmakokinetikNotlar: ["Yutulursa biyoyararlanımı çok düşüktür; dil altında tamamen eritilmelidir."],
      yayginYanEtkiler: [{ sistem: "Genel / GİS / MSS", etkiler: "Baş ağrısı, kabızlık, uykusuzluk, bulantı, terleme, yoksunluk belirtileri (erken verilirse)" }],
      ciddiUyariListesi: [
        { baslik: "Benzodiazepin/Alkolle Fatal Solunum Depresyonu (Kutu Uyarısı)", onem: "kritik", aciklama: "Diğer SSS depresanlarıyla birlikte kullanımda ölümcül solunum durması riski." },
        { baslik: "Hızlandırılmış Yoksunluk (Precipitated Withdrawal) ve Hepatotoksisite", onem: "kritik", aciklama: "Tam opioid agonistinden çok erken geçilirse şiddetli yoksunluk başlar; karaciğer enzimleri izlenmelidir." }
      ],
      ilacEtkilesimleri: [{ grup: "Benzodiazepinler, Alkol, Opioidler ve CYP3A4 İnhibitörleri", siddet: "Kritik", mekanizmaVeEtki: "Solunum depresyonu ve buprenorfin düzey artışı." }],
      kontrendikasyonlar: ["Ağır solunum yetmezliği, ağır karaciğer yetmezliği, akut alkolizm veya deliryum tremens."],
      hemsirelikBakimi: [
        { baslik: "Dilaltı (Sublingual) Doğrudan Gözetimli Uygulama", detay: "Tablet dil altında tamamen çözünene kadar (5–10 dk) çiğnenmemeli, yutulmamalı, su içilmemeli ve konuşulmamalıdır; öncesi ağız suyla nemlendirilebilir." },
        { baslik: "COWS Yoksunluk Skoru Kontrolü", detay: "İlk doz öncesi hastanın yeterli opioid yoksunluğunda olduğu COWS skoruyla doğrulanır." }
      ],
      hastaIzlemi: [{ parametre: "Solunum, Sedasyon, KCFT ve İdrar Toksikolojisi", zamanlama: "İndüksiyonda saatlik; idamede düzenli", dikkatEdilecekler: "Solunum depresyonu, ikincil madde kullanımı, ALT/AST yükselmesi." }]
    }),
    brands: [
      {
        id: "suboxone-buprenorfin-nalokson",
        ticariAd: "Suboxone",
        ruhsatSahibi: "Liba Laboratuarları A.Ş.",
        farmasotikFormOzet: "Dilaltı tablet (2 mg/0.5 mg ve 8 mg/2 mg)",
        farmasotikFormDetay: "2 mg buprenorfin / 0.5 mg nalokson ve 8 mg buprenorfin / 2 mg nalokson dilaltı tabletler.",
        mevcutBirimDozlar: [{ etiket: "2 mg/0.5 mg & 8 mg/2 mg Dilaltı Tablet", bilesim: "Buprenorfin HCl + Nalokson HCl", ambalaj: "Blister ambalaj" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "naltrekson",
      etkenMadde: "Naltrekson (Naltrekson hidroklorür)",
      enName: "Naltrexone",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Opioid Reseptör Antagonisti (Alkol / Opioid Bağımlılığı)",
      atc: {
        kod: "N07BB04",
        hiyerarsi: ["N — Sinir Sistemi", "N07 — Diğer Sinir Sistemi İlaçları", "N07B — Bağımlılık Bozuklukları", "N07BB — Alkol Bağımlılığı İlaçları", "N07BB04 — Naltrekson"],
        whoDdd: "50 mg (Oral)"
      },
      dailyMedQuery: "naltrexone",
      pubmedQuery: "naltrexone precipitated opioid withdrawal hepatotoxicity alcohol dependence",
      pubmedTitle: "Naltrexone Opioid-Free Verification and Hepatic Monitoring",
      kubPozolojiOzeti: [
        { durum: "Alkol ve Opioid Bağımlılığı (Yetişkin)", kubBilgisi: "KÜB'de tipik oral doz günde 1 kez 50 mg'dır; başlamadan önce en az 7–10 gün opioid kullanılmamış olduğu doğrulanmalıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Alkol Bağımlılığı (Nüks Önleme / Aşermeyi Azaltma)", aciklama: "Psikososyal destekle birlikte alkol tüketim isteğini azaltma.", dogrulandi: true },
        { ad: "Opioid Bağımlılığı (Detoksifikasyon Sonrası)", aciklama: "Opioidlerden tamamen arındırılmış hastalarda nüks önleme.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Saf mü-opioid reseptör antagonistidir; alkolün endojen opioid aracılı ödül etkisini ve eksojen opioidlerin etkilerini bloke eder.",
      farmakokinetikNotlar: ["Bağımlılık yapmaz; hasta naltrekson alırken yüksek doz opioid alarak blokajı aşmaya çalışırsa ani ölümcül doz aşımı gelişebilir."],
      yayginYanEtkiler: [{ sistem: "GİS / MSS", etkiler: "Bulantı, baş ağrısı, baş dönmesi, anksiyete, uykusuzluk, eklem/kas ağrısı" }],
      ciddiUyariListesi: [
        { baslik: "Şiddetli Hızlandırılmış Opioid Yoksunluğu", onem: "kritik", aciklama: "Vücudunda opioid bulunan hastaya verilirse dakikalar içinde yoğun kusma, ishal, ajitasyon ve dolaşım kollapsı gelişir." },
        { baslik: "Hepatotoksisite ve Yüksek Doz Opioid Overdoz Riski", onem: "kritik", aciklama: "Akut hepatit/karaciğer yetmezliğinde kontrendikedir; acil ağrı kontrolünde opioid analjeziklerin etkisiz kalacağı bilinmelidir." }
      ],
      ilacEtkilesimleri: [{ grup: "Opioid Analjezikler ve Öksürük/İshal İlaçları", siddet: "Kontrendike", mekanizmaVeEtki: "Etkisizlik veya akut yoksunluk krizi." }],
      kontrendikasyonlar: ["Akut hepatit veya karaciğer yetmezliği.", "Mevcut opioid bağımlılığı, pozitif idrar opioid taraması veya akut opioid yoksunluğu."],
      hemsirelikBakimi: [
        { baslik: "Opioid Arınma Doğrulaması", detay: "İlk doz öncesi 7–10 günlük opioid-serbest dönem, idrar taraması ve gerekirse nalokson provokasyon testi sonucu doğrulanır." },
        { baslik: "Acil Durum Kartı", detay: "Hastaya acil cerrahi/travma halinde naltrekson kullandığını belirten kart taşıması önerilir." }
      ],
      hastaIzlemi: [{ parametre: "KCFT (ALT/AST), Depresyon/İntihar ve Opioid Kullanım Durumu", zamanlama: "Başlangıçta ve periyodik", dikkatEdilecekler: "Sarılık, disfori, gizli opioid kullanımı." }]
    }),
    brands: [
      {
        id: "nokrev-naltrekson",
        ticariAd: "Nokrev",
        ruhsatSahibi: "Liba Laboratuarları A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (50 mg)",
        farmasotikFormDetay: "50 mg naltrekson HCl içeren film kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "50 mg Film Tablet", bilesim: "50 mg naltrekson HCl", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [{ ad: "Ethylex (güncel piyasa/ithal durumu TİTCK'ten teyit edilmeli)", firma: "ilgili ruhsat", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "akamprosat",
      etkenMadde: "Akamprosat kalsiyum",
      enName: "Acamprosate",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Alkol Bağımlılığı İdame İlacı (Glutamat/GABA Modülatörü)",
      atc: {
        kod: "N07BB03",
        hiyerarsi: ["N — Sinir Sistemi", "N07 — Diğer Sinir Sistemi İlaçları", "N07B — Bağımlılık Bozuklukları", "N07BB — Alkol Bağımlılığı İlaçları", "N07BB03 — Akamprosat"],
        whoDdd: "2000 mg (2 g, Oral)"
      },
      dailyMedQuery: "acamprosate",
      pubmedQuery: "acamprosate alcohol abstinence renal dosing diarrhea",
      pubmedTitle: "Acamprosate Renal Clearance and Alcohol Abstinence Support",
      kubPozolojiOzeti: [
        { durum: "Alkol Bağımlılığında Abstinansın Sürdürülmesi (Yetişkin)", kubBilgisi: "KÜB'de ≥60 kg yetişkinlerde genellikle günde 3 kez 2 tablet (666 mg x 3 = 1998 mg/gün); <60 kg'da daha düşük doz; orta böbrek yetmezliğinde azaltılır." }
      ],
      kullanimAlanlari: [
        { ad: "Alkol Bağımlılığında Alkolsüzlüğün (Abstinansın) Sürdürülmesi", aciklama: "Detoksifikasyon sonrası psikoterapiye ek olarak nüks önleme.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Kronik alkol kesilmesi sonrası gelişen aşırı glutamaterjik aktiviteyi (NMDA/mGluR5) modüle ederek uzamış yoksunluk belirtilerini ve aşermeyi azaltır.",
      farmakokinetikNotlar: ["Karaciğerde metabolize OLMAZ ve değişmeden böbreklerden atılır (alkole bağlı karaciğer hastalığı olanlarda güvenle kullanılabilir; böbrek fonksiyonu önemlidir)."],
      yayginYanEtkiler: [{ sistem: "GİS", etkiler: "İshal (en sık), bulantı, karın ağrısı, kaşıntı" }],
      ciddiUyariListesi: [{ baslik: "Böbrek Yetmezliği Kontrendikasyonu ve Depresyon/İntihar İzlemi", onem: "yuksek", aciklama: "Ağır böbrek yetmezliğinde kontrendikedir; alkol bağımlılığı sürecinde depresyon ve intihar riski izlenmelidir." }],
      ilacEtkilesimleri: [{ grup: "Alkolle Kimyasal Etkileşim Yok", siddet: "Düşük", mekanizmaVeEtki: "Disülfiramdaki gibi alkolle toksik reaksiyon oluşturmaz; naltrekson ile birlikte kullanılabilir." }],
      kontrendikasyonlar: ["Böbrek yetmezliği (serum kreatinin >120 mikromol/L veya CrCl ≤30 ml/dk).", "Emzirme."],
      hemsirelikBakimi: [{ baslik: "Enterik Tablet Bütünlüğü ve Öğünlerle Alım", detay: "Tabletler kırılmadan yemeklerle birlikte alınır; relaps olsa bile tedavinin kesilmeden hekime danışılması önerilir." }],
      hastaIzlemi: [{ parametre: "Böbrek Fonksiyonu, Diyare ve Abstinans/Ruhsal Durum", zamanlama: "Başlangıçta ve düzenli vizitlerde", dikkatEdilecekler: "CrCl düşüşü, inatçı ishal, depresif belirtiler." }]
    }),
    brands: [
      {
        id: "campral-akamprosat",
        ticariAd: "Campral",
        ruhsatSahibi: "Merck İlaç Ecza ve Kimya Tic. A.Ş.",
        farmasotikFormOzet: "Enterik kaplı tablet (333 mg)",
        farmasotikFormDetay: "333 mg akamprosat kalsiyum içeren enterik kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "333 mg Enterik Kaplı Tablet", bilesim: "333 mg akamprosat kalsiyum", ambalaj: "84 / 168 tablet blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "disulfiram",
      etkenMadde: "Disülfiram",
      enName: "Disulfiram",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Alkol Bağımlılığı Caydırıcı Ajanı (ALDH İnhibitörü)",
      atc: {
        kod: "N07BB01",
        hiyerarsi: ["N — Sinir Sistemi", "N07 — Diğer Sinir Sistemi İlaçları", "N07B — Bağımlılık Bozuklukları", "N07BB — Alkol Bağımlılığı İlaçları", "N07BB01 — Disülfiram"],
        whoDdd: "200 mg (0.2 g, Oral)"
      },
      dailyMedQuery: "disulfiram",
      pubmedQuery: "disulfiram alcohol reaction hepatotoxicity peripheral neuropathy nursing",
      pubmedTitle: "Disulfiram-Ethanol Reaction, Hepatotoxicity and Patient Education",
      kubPozolojiOzeti: [
        { durum: "Kronik Alkolizmde Caydırıcı Destek (Yetişkin)", kubBilgisi: "KÜB'de son alkol alımından en az 12–24 saat sonra başlanır; genellikle 250–500 mg/gün başlangıç ve 125–250 mg/gün idame." }
      ],
      kullanimAlanlari: [
        { ad: "Kronik Alkol Bağımlılığı Tedavisinde Yardımcı", aciklama: "Tam bilgilendirilmiş onam ve motivasyonu yüksek hastalarda caydırıcı ajan.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Aldehit dehidrogenaz (ALDH) enzimini geri dönüşümsüz inhibe eder; alkol alındığında kanda asetaldehit birikerek şiddetli disülfiram-etanol reaksiyonu oluşturur.",
      farmakokinetikNotlar: ["Enzim inhibisyonu geri dönüşümsüz olduğu için ilaç kesildikten sonra bile 1–2 hafta boyunca alkolle reaksiyon riski devam eder."],
      yayginYanEtkiler: [{ sistem: "Genel / MSS", etkiler: "Yorgunluk, baş ağrısı, ağızda metalik/sarımsak tadı, cilt döküntüsü" }],
      ciddiUyariListesi: [
        { baslik: "Şiddetli Disülfiram-Alkol Reaksiyonu (Kutu Uyarısı)", onem: "kritik", aciklama: "Az miktarda alkol bile yüzde kızarma, şiddetli zonklayıcı baş ağrısı, kusma, taşikardi, hipotansiyon, solunum güçlüğü ve kardiyovasküler kollapsa yol açabilir." },
        { baslik: "Hepatotoksisite, Optik Nörit ve Periferik Nöropati", onem: "kritik", aciklama: "Fatal hepatit olguları nedeniyle düzenli KCFT takibi şarttır." }
      ],
      ilacEtkilesimleri: [
        { grup: "Alkol ve Alkol İçeren Şuruplar/Gargaralar/Soslar, Metronidazol, İzoniyazid, Fenitoin, Varfarin", siddet: "Kontrendike / Yüksek", mekanizmaVeEtki: "Disülfiram reaksiyonu, akut psikoz/konfüzyon ve fenitoin/varfarin toksisitesi." }
      ],
      kontrendikasyonlar: ["Ağır miyokard hastalığı veya koroner oklüzyon, psikozlar, yakın tarihli alkol alımı, disülfirama aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Gizli Alkol Kaynakları Eğitimi", detay: "Hastaya yalnızca içki değil alkol içeren öksürük şurubu, gargara, tıraş losyonu, kolonya ve sirkeli soslardan bile kaçınması gerektiği; etkinin ilaç kesildikten 14 gün sonraya dek sürdüğü öğretilir." }
      ],
      hastaIzlemi: [{ parametre: "KCFT (ALT/AST) ve Nöropati/Görme Muayenesi", zamanlama: "Başlangıçta, 2. haftada ve düzenli", dikkatEdilecekler: "Sarılık, ekstremitelerde uyuşma, görme bulanıklığı." }]
    }),
    brands: [
      {
        id: "antabus-disulfiram",
        ticariAd: "Antabus",
        ruhsatSahibi: "Nobel İlaç Sanayii ve Ticaret A.Ş.",
        farmasotikFormOzet: "Tablet (500 mg)",
        farmasotikFormDetay: "500 mg disülfiram içeren çentikli tablet.",
        mevcutBirimDozlar: [{ etiket: "500 mg Tablet", bilesim: "500 mg disülfiram", ambalaj: "Blister / Şişe" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "biperiden",
      etkenMadde: "Biperiden (Biperiden hidroklorür / laktat)",
      enName: "Biperiden",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Santral Antikolinerjik (Antipsikotik EPS Profilaksisi ve Tedavisi)",
      atc: {
        kod: "N04AA02",
        hiyerarsi: ["N — Sinir Sistemi", "N04 — Antiparkinson İlaçlar", "N04AA — Tersiyer Aminler", "N04AA02 — Biperiden"],
        whoDdd: "10 mg (Oral / Parenteral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Biperidenin ABD'deki ruhsatlı müstahzarı (Akineton) ticari olarak piyasadan çekilmiş olup güncel DailyMed monografı bulunmamaktadır; TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
      pubmedQuery: "biperiden extrapyramidal symptoms acute dystonia anticholinergic abuse",
      pubmedTitle: "Biperiden Management of Antipsychotic-Induced EPS and Safety",
      kubPozolojiOzeti: [
        { durum: "İlaca Bağlı Ekstrapiramidal Belirtiler (EPS) / Akut Distoni", kubBilgisi: "KÜB'de oral genellikle günde 1–4 mg (bölünmüş dozlarda, maks. ~16 mg/gün); akut distonide 2.5–5 mg yavaş IV/IM ampul." }
      ],
      kullanimAlanlari: [
        { ad: "Antipsikotiklere Bağlı Ekstrapiramidal Belirtiler (EPS)", aciklama: "Akut distoni, ilaca bağlı parkinsonizm ve akatizi kontrolü.", dogrulandi: true },
        { ad: "Parkinsonizm", aciklama: "Ekstrapiramidal rijidite ve tremor.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Santral muskarinik (M1) asetilkolin reseptörlerini bloke ederek striatumda antipsikotik D2 blokajı sonucu bozulan dopamin-asetilkolin dengesini düzeltir.",
      farmakokinetikNotlar: ["Kötüye kullanım/öforizan suistimal potansiyeli nedeniyle gereksiz uzun süreli profilaktik kullanımdan kaçınılmalıdır.", "Tardif diskineziyi kötüleştirebilir."],
      yayginYanEtkiler: [{ sistem: "Antikolinerjik", etkiler: "Ağız kuruluğu, bulanık görme, kabızlık, idrar retansiyonu, taşikardi, konfüzyon/deliryum (yaşlılarda)" }],
      ciddiUyariListesi: [
        { baslik: "Antikolinerjik Deliryum, Dar Açılı Glokom ve Tardif Diskinezi Riski", onem: "yuksek", aciklama: "Yaşlılarda konfüzyon ve halüsinasyona yol açabilir; tardif diskinezide kontrendikedir/kötüleştirir." }
      ],
      ilacEtkilesimleri: [{ grup: "Diğer Antikolinerjikler (TSA, Klorpromazin, Klozapin)", siddet: "Yüksek", mekanizmaVeEtki: "Ağır antikolinerjik toksisite, paralitik ileus ve deliryum." }],
      kontrendikasyonlar: ["Dar açılı glokom.", "Mekanik gastrointestinal stenoz, megakolon, paralitik ileus.", "Tardif diskinezi ve miyastenia gravis (KÜB)."],
      hemsirelikBakimi: [
        { baslik: "Akut Distoni Sonrası Hızlı Yanıt ve Yavaş Parenteral Uygulama", detay: "Akut distonide IM/yavaş IV uygulama sonrası solunum ve kas gevşemesi dakikalar içinde gözlenir; baş dönmesi için hasta yatırılır." },
        { baslik: "Bağırsak ve İdrar Çıkışı İzlemi", detay: "Özellikle antipsikotiklerle birlikte kullanımda kabızlık ve idrar yapamama sorgulanır." }
      ],
      hastaIzlemi: [{ parametre: "EPS Gerilemesi, Bilişsel Durum ve Mesane/Barsak Fonksiyonu", zamanlama: "Uygulama sonrası ve düzenli vizitlerde", dikkatEdilecekler: "Deliryum, glob vezikale, kabızlık, kötüye kullanım talebi." }]
    }),
    brands: [
      {
        id: "akineton-biperiden",
        ticariAd: "Akineton",
        ruhsatSahibi: "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (2 mg) ve Ampul (5 mg/ml IM/IV)",
        farmasotikFormDetay: "2 mg biperiden HCl tablet ve 5 mg/ml biperiden laktat ampul formları.",
        mevcutBirimDozlar: [
          { etiket: "2 mg Tablet", bilesim: "2 mg biperiden HCl", ambalaj: "Blister ambalaj" },
          { etiket: "5 mg/1 ml Ampul", bilesim: "5 mg biperiden laktat", ambalaj: "Ampul" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "modafinil",
      etkenMadde: "Modafinil",
      enName: "Modafinil",
      kategoriId: "diger-psikiyatrik-ilaclar",
      farmakolojikGrup: "Diğer Psikiyatrik İlaçlar",
      altIlacGrubu: "Uyanıklık Artırıcı Ajan (Eugeroik)",
      atc: {
        kod: "N06BA07",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06B — Psikostimülanlar ve Nootropikler", "N06BA — Santral Etkili Sempatomimetikler", "N06BA07 — Modafinil"],
        whoDdd: "300 mg (0.3 g, Oral)"
      },
      dailyMedQuery: "modafinil",
      pubmedQuery: "modafinil Stevens-Johnson syndrome oral contraceptives psychiatric safety",
      pubmedTitle: "Modafinil Dermatologic Risks, CYP Interactions and Monitoring",
      kubPozolojiOzeti: [
        { durum: "Narkolepsiye Bağlı Aşırı Uykululuk (Yetişkin)", kubBilgisi: "KÜB'de sabah tek doz veya bölünmüş 200 mg/gün (maks. 400 mg/gün)." }
      ],
      kullanimAlanlari: [
        { ad: "Narkolepsi (Katapleksili veya Katapleksisiz Aşırı Gündüz Uykululuğu)", aciklama: "TİTCK KÜB onaylı temel endikasyon.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Hipotalamik uyanıklık merkezlerini aktive eder ve zayıf dopamin taşıyıcısı inhibisyonuyla uyanıklığı artırır.",
      farmakokinetikNotlar: ["CYP3A4'ü indükler ve hormonal kontraseptiflerin (doğum kontrol hapları) etkinliğini belirgin azaltır."],
      yayginYanEtkiler: [{ sistem: "MSS / GİS", etkiler: "Baş ağrısı (en sık), bulantı, sinirlilik, uykusuzluk, anksiyete, ağız kuruluğu" }],
      ciddiUyariListesi: [
        { baslik: "Ciddi Deri Reaksiyonları (SJS / TEN / DRESS)", onem: "kritik", aciklama: "Herhangi bir döküntü geliştiğinde ilaç derhal kesilmelidir." },
        { baslik: "Psikiyatrik Belirtiler ve Hormonal Kontrasepsiyon Başarısızlığı", onem: "yuksek", aciklama: "Anksiyete, mani, psikoz tetiklenmesi ve doğum kontrol haplarının etkisiz kalması." }
      ],
      ilacEtkilesimleri: [
        { grup: "Steroidal Oral Kontraseptifler & Siklosporin", siddet: "Yüksek", mekanizmaVeEtki: "CYP3A4 indüksiyonu nedeniyle gebelikten koruyuculuk düşer (ek bariyer yöntem gerekir)." }
      ],
      kontrendikasyonlar: ["Kontrolsüz orta-şiddetli hipertansiyon ve kardiyak aritmiler.", "Modafinile aşırı duyarlılık."],
      hemsirelikBakimi: [
        { baslik: "Sabah Uygulama ve Ek Doğum Kontrolü Uyarısı", detay: "Uykusuzluğu önlemek için sabah alınır; doğurgan çağdaki kadınlara tedavi süresince ve kesildikten 2 ay sonrasına dek bariyer korunma gerektiği anlatılır." }
      ],
      hastaIzlemi: [{ parametre: "Deri Döküntüsü, Kan Basıncı ve Ruhsal Durum", zamanlama: "İlk haftalarda ve düzenli vizitlerde", dikkatEdilecekler: "Döküntü, taşikardi, anksiyete/mani artışı." }]
    }),
    brands: [
      {
        id: "modiodal-modafinil",
        ticariAd: "Modiodal",
        ruhsatSahibi: "Teva İlaçları Sanayi ve Ticaret A.Ş.",
        farmasotikFormOzet: "Tablet (100 mg)",
        farmasotikFormDetay: "100 mg modafinil içeren tablet.",
        mevcutBirimDozlar: [{ etiket: "100 mg Tablet", bilesim: "100 mg modafinil", ambalaj: "30 tablet blister" }],
        digerTicariIsimler: [{ ad: "Modiwake", firma: "Gen İlaç", kayitId: null }]
      }
    ]
  }
];

function getUykuDehbDigerRecords() {
  const records = [];
  for (const item of SUBSTANCES) {
    for (const brand of item.brands) {
      records.push(buildBrandRecord(item.profile, brand));
    }
  }
  return records;
}

module.exports = { getUykuDehbDigerRecords };
