"use strict";

// İndeks kartlarında gösterilen özet alanlar (etken madde bazlı; gerekirse marka bazlı geçersiz kılma).
// Kaynak mantığı: TİTCK KÜB/KT pozoloji bölümleri + FDA/EMA ürün bilgileri. Tedavi önerisi değildir;
// resmi TİTCK KÜB/KT ile teyit edilmelidir.
//
// yetiskin / cocuk : maksimum günlük doz metni
// saat             : gün içinde ilacın alınma zamanı
// yan              : en sık görülen 1-2 yan etki

const HEPSI = {
  // ---------- ANTİDEPRESANLAR ----------
  fluoksetin: {
    yetiskin: "60 mg/gün",
    cocuk: "8 yaş ve üzeri depresyonda 20 mg/gün; 8 yaş altı önerilmez",
    saat: "Günde 1 kez, sabah (uykusuzluk yapabildiği için akşam alınmaz)",
    yan: ["Bulantı", "Baş ağrısı / uykusuzluk"]
  },
  sertralin: {
    yetiskin: "200 mg/gün",
    cocuk: "Yalnızca OKB'de 6–17 yaş: 200 mg/gün (6–12 yaşta 25 mg ile başlanır); diğer endikasyonlarda önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekle alınabilir",
    yan: ["İshal / bulantı", "Uykusuzluk"]
  },
  essitalopram: {
    yetiskin: "20 mg/gün (65 yaş üstü: 10 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekten bağımsız",
    yan: ["Bulantı", "Baş ağrısı"]
  },
  sitalopram: {
    yetiskin: "40 mg/gün (65 yaş üstü ve karaciğer yetmezliğinde 20 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte (sabah veya akşam)",
    yan: ["Ağız kuruluğu", "Bulantı / terleme artışı"]
  },
  paroksetin: {
    yetiskin: "50 mg/gün (OKB ve panik bozuklukta 60 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, sabah kahvaltıyla birlikte",
    yan: ["Uyku hali", "Bulantı / ağız kuruluğu"]
  },
  fluvoksamin: {
    yetiskin: "300 mg/gün (150 mg üzeri dozlar bölünerek)",
    cocuk: "Yalnızca OKB'de 8 yaş ve üzeri: 200 mg/gün",
    saat: "Tek doz ise akşam / yatmadan önce; 150 mg üzerinde sabah-akşam 2 doza bölünür",
    yan: ["Bulantı", "Uyku hali"]
  },
  venlafaksin: {
    yetiskin: "225 mg/gün (XR form; yatan ağır hastalarda hekim kararıyla daha yüksek)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, sabah yemekle birlikte; kapsül bütün yutulur",
    yan: ["Bulantı", "Terleme artışı"]
  },
  duloksetin: {
    yetiskin: "120 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte (sabah önerilir); bulantıyı azaltmak için yemekle",
    yan: ["Bulantı", "Ağız kuruluğu"]
  },
  mirtazapin: {
    yetiskin: "45 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, yatmadan önce (sedatif etkisi nedeniyle)",
    yan: ["Uyku hali", "İştah artışı / kilo alımı"]
  },
  trazodon: {
    yetiskin: "300 mg/gün (ayaktan hasta); yatan hastada hekim kararıyla 600 mg/gün'e kadar",
    cocuk: "18 yaş altında önerilmez",
    saat: "Yemekten hemen sonra; dozun büyük kısmı veya tamamı yatmadan önce (XL form akşam tek doz)",
    yan: ["Uyku hali", "Baş dönmesi / ortostatik hipotansiyon"]
  },
  bupropion: {
    yetiskin: "300 mg/gün (XL form)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, sabah (uykusuzluk riski nedeniyle akşam alınmaz); tablet bütün yutulur",
    yan: ["Uykusuzluk", "Ağız kuruluğu / baş ağrısı"]
  },
  vortioksetin: {
    yetiskin: "20 mg/gün (65 yaş üstü: başlangıç 5 mg)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte; yemekten bağımsız",
    yan: ["Bulantı", "Kabızlık / ishal"]
  },
  agomelatin: {
    yetiskin: "50 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, akşam yatmadan önce",
    yan: ["Baş ağrısı", "Bulantı / baş dönmesi"]
  },
  klomipramin: {
    yetiskin: "250 mg/gün (ağır olgularda; ayaktan hastada genellikle 150 mg/gün)",
    cocuk: "Yalnızca OKB'de çocuk/ergen: 3 mg/kg/gün veya 100 mg/gün (hangisi daha düşükse); depresyonda önerilmez",
    saat: "Yemekle birlikte bölünmüş dozlarda; idamede tek doz akşam / yatmadan önce",
    yan: ["Ağız kuruluğu", "Uyku hali / terleme"]
  },
  amitriptilin: {
    yetiskin: "150 mg/gün (ayaktan hasta); yatan hastada hekim kararıyla 300 mg/gün'e kadar",
    cocuk: "18 yaş altında depresyon tedavisinde önerilmez",
    saat: "Akşam yatmadan önce tek doz veya bölünmüş dozlarda (ağırlıklı akşam)",
    yan: ["Ağız kuruluğu", "Uyku hali / kabızlık"]
  },
  moklobemid: {
    yetiskin: "600 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 2 bölünmüş doz (sabah ve akşam), yemeklerden sonra",
    yan: ["Uyku bozukluğu", "Baş dönmesi / baş ağrısı"]
  },

  // ---------- ANTİPSİKOTİKLER ----------
  risperidon: {
    yetiskin: "16 mg/gün (şizofreni; bipolar maniyi 6 mg/gün)",
    cocuk: "Yalnızca otizm irritabilitesi / davranış bozukluğunda (5 yaş üzeri), kiloya göre düşük dozlar (genelde ≤3 mg/gün)",
    saat: "Günde 1 veya 2 kez (sabah ve akşam); akşam dozu sedasyon yapabilir",
    yan: ["Parkinsonizm / akatizi", "Uykusuzluk / baş ağrısı"]
  },
  paliperidon: {
    yetiskin: "12 mg/gün (oral uzatılmış salımlı form)",
    cocuk: "12–17 yaş şizofrenide: 51 kg altı 6 mg/gün, 51 kg ve üzeri 12 mg/gün",
    saat: "Günde 1 kez, sabah; tablet bütün yutulur, ezilmez / çiğnenmez",
    yan: ["Akatizi / parkinsonizm", "Uyku hali"]
  },
  olanzapin: {
    yetiskin: "20 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte; sedasyon belirginse akşam",
    yan: ["Uyku hali", "İştah artışı / kilo alımı"]
  },
  ketiapin: {
    yetiskin: "800 mg/gün (şizofreni / mani); bipolar depresyonda 300 mg/gün",
    cocuk: "18 yaş altında güvenlilik/etkililik gösterilmemiştir, önerilmez",
    saat: "Normal salımlı: günde 2 doz (sabah-akşam); XR: günde 1 kez akşam, yemekten en az 1 saat önce",
    yan: ["Uyku hali", "Ağız kuruluğu / baş dönmesi"]
  },
  aripiprazol: {
    yetiskin: "30 mg/gün",
    cocuk: "13–17 yaş: 30 mg/gün'ü aşmamalı (hedef doz genellikle 10 mg); şizofreni için 15 yaş ve üzeri",
    saat: "Günde 1 kez, her gün aynı saatte (genellikle sabah); yemekten bağımsız",
    yan: ["Akatizi (yerinde duramama)", "Baş ağrısı / uykusuzluk"]
  },
  klozapin: {
    yetiskin: "900 mg/gün",
    cocuk: "16 yaş altında önerilmez",
    saat: "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce (200 mg'a kadar tek akşam dozu)",
    yan: ["Uyku hali", "Aşırı tükürük salgısı (hipersalivasyon)"]
  },
  amisulpirid: {
    yetiskin: "1200 mg/gün",
    cocuk: "Ergenlik öncesi ve 18 yaş altında önerilmez",
    saat: "400 mg'a kadar günde 1 kez; üzeri sabah-akşam 2 doza bölünür",
    yan: ["Prolaktin artışı (süt gelmesi, adet düzensizliği)", "Uykusuzluk / anksiyete"]
  },
  sulpirid: {
    yetiskin: "1200 mg/gün",
    cocuk: "6 yaş üzeri: 5–10 mg/kg/gün",
    saat: "Sabah ve öğle bölünmüş dozlarda; son doz öğleden sonra erken (uykusuzluğu önlemek için)",
    yan: ["Prolaktin artışı", "Uyku hali veya uykusuzluk"]
  },
  ziprasidon: {
    yetiskin: "160 mg/gün (2 × 80 mg)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 2 kez (sabah-akşam), mutlaka yemekle birlikte",
    yan: ["Uyku hali", "Baş dönmesi / akatizi"]
  },
  kariprazin: {
    yetiskin: "6 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte; yemekle veya yemeksiz",
    yan: ["Akatizi", "Parkinsonizm / uykusuzluk"]
  },
  haloperidol: {
    yetiskin: "Oral 20 mg/gün (daha yüksek dozlar yalnızca uzman kararıyla; QT riski)",
    cocuk: "Kiloya göre (yaklaşık 0.025–0.05 mg/kg/gün başlangıç; üst sınır yaklaşık 0.15 mg/kg/gün); yalnızca hekim kararıyla",
    saat: "Günde 1–2 doz (sabah-akşam veya akşam tek doz)",
    yan: ["Akatizi / parkinsonizm (EPS)", "Uyku hali"]
  },
  klorpromazin: {
    yetiskin: "Oral 1000 mg/gün (yatan hasta); ayaktan hastada çoğunlukla ≤300 mg/gün",
    cocuk: "1–5 yaş: 40 mg/gün; 6–12 yaş: 75 mg/gün (oral, 0.5 mg/kg/doz)",
    saat: "Günde 2–3 bölünmüş doz; en büyük doz akşam / yatmadan önce",
    yan: ["Uyku hali", "Ortostatik hipotansiyon / baş dönmesi"]
  },
  zuklopentiksol: {
    yetiskin: "Oral 150 mg/gün; Acuphase tek doz 150 mg (kümülatif en çok 400 mg); Depot 2–4 haftada bir 200–400 mg",
    cocuk: "18 yaş altında önerilmez",
    saat: "Oral form günde 2–3 bölünmüş doz; Acuphase / Depot enjeksiyonu sağlık personelince uygulanır",
    yan: ["Akatizi / parkinsonizm (EPS)", "Uyku hali / ağız kuruluğu"]
  },
  flupentiksol: {
    yetiskin: "Oral 18 mg/gün; Depot 2–4 haftada bir 20–40 mg (yüksek dozda haftalık toplam 400 mg'ı aşmamalı)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Oral form sabah (gerekirse sabah-öğle); akşam verilmez, uyarıcı etkisi vardır. Depot sağlık personelince uygulanır",
    yan: ["Akatizi / parkinsonizm (EPS)", "Ağız kuruluğu"]
  },

  // ---------- ANKSİYOLİTİKLER ----------
  alprazolam: {
    yetiskin: "4 mg/gün (anksiyete); panik bozuklukta 10 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 3 kez, eşit aralıklarla (sabah-öğle-akşam); kısa süreli kullanım",
    yan: ["Uyku hali / sedasyon", "Baş dönmesi / bellek zayıflığı"]
  },
  diazepam: {
    yetiskin: "Oral yaklaşık 40 mg/gün (alkol yoksunluğu ilk 24 saat); anksiyetede çoğunlukla ≤30 mg/gün; yaşlıda 10 mg/gün",
    cocuk: "6 ay üstü: 1–2.5 mg günde 3–4 kez (yaklaşık 10 mg/gün'ü aşmamalı)",
    saat: "Günde 2–4 bölünmüş doz; en büyük doz yatmadan önce",
    yan: ["Uyku hali", "Kas güçsüzlüğü / dengesizlik (ataksi)"]
  },
  lorazepam: {
    yetiskin: "4 mg/gün (uzman gözetiminde en çok 6 mg/gün); yaşlıda 2 mg/gün",
    cocuk: "12 yaş altında önerilmez",
    saat: "Günde 2–3 bölünmüş doz; en büyük doz yatmadan önce. Expidet dilde çözünür (suyla yutulmaz)",
    yan: ["Uyku hali", "Baş dönmesi"]
  },
  klonazepam: {
    yetiskin: "Epilepside 20 mg/gün; panik bozuklukta 4 mg/gün",
    cocuk: "Epilepside idame 0.1 mg/kg/gün (en çok 0.2 mg/kg/gün); psikiyatrik endikasyonda 18 yaş altı önerilmez",
    saat: "Günde 3 bölünmüş doz; en büyük doz yatmadan önce (panikte tek akşam dozu mümkün)",
    yan: ["Uyku hali", "Dengesizlik / baş dönmesi"]
  },
  klorazepat: {
    yetiskin: "30 mg/gün (alkol yoksunluğunda ilk gün 60 mg'a kadar)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce",
    yan: ["Uyku hali", "Baş dönmesi / kas güçsüzlüğü"]
  },
  hidroksizin: {
    yetiskin: "100 mg/gün (yaşlıda 50 mg/gün)",
    cocuk: "40 kg altı: 2 mg/kg/gün; 40 kg üstü yetişkin sınırı (100 mg/gün)",
    saat: "Gün içinde 2–3 bölünmüş doz; en büyük doz akşam / yatmadan önce",
    yan: ["Uyku hali", "Ağız kuruluğu"]
  },
  buspiron: {
    yetiskin: "60 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 2–3 bölünmüş doz; hep yemekle ya da hep aç karnına olacak şekilde düzenli alınır",
    yan: ["Baş dönmesi", "Baş ağrısı / bulantı"]
  },
  opipramol: {
    yetiskin: "300 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce",
    yan: ["Yorgunluk / uyku hali", "Ağız kuruluğu"]
  },

  // ---------- DUYGUDURUM DÜZENLEYİCİLER ----------
  lityum: {
    yetiskin: "Sabit üst sınır yok; serum düzeyine göre ayarlanır (idame 0.6–1.0, akut manide ≤1.2 mmol/L); genellikle ≈1800 mg/gün'ü geçmez",
    cocuk: "12 yaş altında önerilmez; 12 yaş üstü serum düzeyi izlenerek hekim kararıyla",
    saat: "Yemekle birlikte günde 1–3 doz; her gün aynı saatlerde (kan düzeyi için son dozdan ~12 saat sonra bakılır)",
    yan: ["İnce el titremesi", "Sık idrara çıkma / aşırı susama"]
  },
  valproat: {
    yetiskin: "Yaklaşık 2500 mg/gün (60 mg/kg/gün'ü aşmamalı); serum düzeyiyle ayarlanır",
    cocuk: "Epilepside 30 mg/kg/gün (gerekirse en çok yaklaşık 60 mg/kg/gün); bipolar maniyi çocukta önerilmez",
    saat: "Günde 1–2 kez (sabah ve akşam), yemekle birlikte; Chrono form ezilmeden bütün yutulur",
    yan: ["Bulantı / mide yakınmaları", "Kilo alımı / titreme"]
  },
  lamotrijin: {
    yetiskin: "Bipolar: 200 mg/gün (valproat ile birlikte 100 mg/gün; karbamazepin gibi indükleyicilerle 400 mg/gün)",
    cocuk: "Bipolar için 18 yaş altı önerilmez (epilepside 2 yaş üstü, kiloya göre)",
    saat: "Günde 1–2 kez, her gün aynı saatte; yemekten bağımsız. 5 günden uzun ara verilirse doz yeniden titre edilir",
    yan: ["Baş ağrısı", "Deri döküntüsü (şiddetliyse hemen bildirilmeli)"]
  },
  karbamazepin: {
    yetiskin: "1600 mg/gün",
    cocuk: "Epilepside 6–15 yaş en çok 1000 mg/gün, 15 yaş üstü 1200 mg/gün; psikiyatrik endikasyonda önerilmez",
    saat: "Günde 2–3 bölünmüş doz (CR form 2 doz), yemekle birlikte",
    yan: ["Baş dönmesi", "Uyku hali / çift görme"]
  },
  okskarbazepin: {
    yetiskin: "2400 mg/gün",
    cocuk: "6 yaş ve üzeri (epilepsi): kiloya göre yaklaşık 30–46 mg/kg/gün",
    saat: "Günde 2 kez (sabah-akşam); yemekle veya yemeksiz",
    yan: ["Baş dönmesi", "Uyku hali / çift görme"]
  },

  // ---------- UYKU / DEHB / DİĞER ----------
  melatonin: {
    yetiskin: "2 mg/gün (55 yaş ve üzeri)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, yemekten sonra yatmadan 1–2 saat önce; en çok 13 hafta",
    yan: ["Baş ağrısı", "Gündüz uyku hali"]
  },
  zolpidem: {
    yetiskin: "10 mg/gün (yaşlı, kadın ve karaciğer yetmezliğinde 5 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, yalnızca yatmadan hemen önce (en az 7–8 saat uyunabilecekse)",
    yan: ["Gündüz uyku hali / baş dönmesi", "Baş ağrısı"]
  },
  zopiklon: {
    yetiskin: "7.5 mg/gün (yaşlı ve karaciğer/böbrek yetmezliğinde 3.75 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, yalnızca yatmadan hemen önce; en çok 4 hafta",
    yan: ["Ağızda acı / metalik tat", "Ağız kuruluğu"]
  },
  midazolam: {
    yetiskin: "Sabit günlük üst sınır yok; endikasyon, yaş ve kiloya göre yavaş titre edilir (bilinçli sedasyonda başlangıç genelde 2–2.5 mg)",
    cocuk: "Kiloya göre (örn. IV titrasyonda 0.05–0.15 mg/kg); yalnızca hekim gözetiminde",
    saat: "Gün saati yoktur; yalnızca hastanede, resüsitasyon donanımı varken ihtiyaç anında uygulanır",
    yan: ["Sedasyon / uzamış uyku hali", "Solunum depresyonu"]
  },
  atomoksetin: {
    yetiskin: "100 mg/gün",
    cocuk: "6 yaş üstü: 70 kg altı 1.4 mg/kg/gün (en çok 100 mg); 70 kg üstü 100 mg/gün",
    saat: "Günde 1 kez sabah veya sabah + akşamüstü 2 doz; yemekle veya yemeksiz",
    yan: ["İştah azalması", "Bulantı / uyku hali"]
  },
  guanfasin: {
    yetiskin: "TİTCK KÜB/KT'de yetişkin endikasyonu yok (6–17 yaş için ruhsatlı)",
    cocuk: "6–17 yaş: kiloya göre en çok 7 mg/gün",
    saat: "Günde 1 kez, her gün aynı saatte (sabah veya akşam); ezilmez / çiğnenmez, yağlı yemekle alınmaz",
    yan: ["Uyku hali / yorgunluk", "Baş ağrısı / karın ağrısı"]
  },
  donepezil: {
    yetiskin: "10 mg/gün",
    cocuk: "Önerilmez (çocuklarda kullanımı yoktur)",
    saat: "Günde 1 kez, akşam yatmadan önce (uykusuzluk / canlı rüya varsa sabah)",
    yan: ["Bulantı", "İshal"]
  },
  rivastigmin: {
    yetiskin: "Oral 12 mg/gün; transdermal flaster 13.3 mg/24 saat",
    cocuk: "Önerilmez",
    saat: "Kapsül: sabah ve akşam yemekle 2 doz; flaster: günde 1 kez aynı saatte değiştirilir",
    yan: ["Bulantı", "Kusma"]
  },
  galantamin: {
    yetiskin: "24 mg/gün (uzatılmış salımlı)",
    cocuk: "Önerilmez",
    saat: "Günde 1 kez, sabah kahvaltıyla birlikte; kapsül bütün yutulur",
    yan: ["Bulantı", "Kusma / ishal"]
  },
  memantin: {
    yetiskin: "20 mg/gün (orta-ağır böbrek yetmezliğinde 10 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, her gün aynı saatte; yemekten bağımsız",
    yan: ["Baş dönmesi", "Baş ağrısı / kabızlık"]
  },
  "buprenorfin-nalokson": {
    yetiskin: "24 mg/gün (buprenorfin eşdeğeri); tipik idame 8–16 mg/gün",
    cocuk: "15 yaş altında güvenlilik gösterilmemiştir, önerilmez",
    saat: "Günde 1 kez, sabah dilaltına; tamamen erimesi beklenir (yutulmaz). İlk doz yoksunluk belirtileri başladıktan sonra",
    yan: ["Baş ağrısı", "Kabızlık / bulantı"]
  },
  naltrekson: {
    yetiskin: "50 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, sabah yemekle birlikte (bulantıyı azaltır)",
    yan: ["Bulantı", "Baş ağrısı"]
  },
  akamprosat: {
    yetiskin: "1998 mg/gün (60 kg ve üzeri); 60 kg altında 1332 mg/gün",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 3 doz (sabah-öğle-akşam), yemekle birlikte",
    yan: ["İshal", "Bulantı / karın ağrısı"]
  },
  disulfiram: {
    yetiskin: "500 mg/gün (idamede 125–250 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Günde 1 kez, sabah (uyku hali yaparsa akşam); son alkolden en az 12–24 saat sonra başlanır",
    yan: ["Yorgunluk / uyku hali", "Ağızda metalik tat"]
  },
  biperiden: {
    yetiskin: "Oral 16 mg/gün; parenteral 2.5–5 mg'lık dozlarla günde en çok yaklaşık 20 mg",
    cocuk: "Kiloya göre (örn. parenteral yaklaşık 0.04 mg/kg; oral günde 1–3 kez 1 mg); yalnızca hekim kararıyla",
    saat: "Günde 2–3 bölünmüş doz (sabah-öğle-akşam), yemekle birlikte veya sonra",
    yan: ["Ağız kuruluğu", "Bulanık görme"]
  },
  modafinil: {
    yetiskin: "400 mg/gün (narkolepside genellikle 200 mg/gün)",
    cocuk: "18 yaş altında önerilmez",
    saat: "Sabah tek doz veya sabah + öğle; öğleden sonra geç alınmaz (uykusuzluk yapar)",
    yan: ["Baş ağrısı", "Bulantı / sinirlilik"]
  },

  // metilfenidat: marka bazlı (aşağıdaki MARKA bölümünde)
  metilfenidat: {
    yetiskin: "60 mg/gün",
    cocuk: "6 yaş üstü: 60 mg/gün",
    saat: "Sabah ve öğle (2–3 doz); son doz öğleden sonra erken, yemekten 30–45 dk önce",
    yan: ["İştah azalması", "Uykusuzluk / baş ağrısı"]
  }
};

// Marka (kayıt id) bazlı geçersiz kılmalar: form farkı veya farklı ruhsat dozu olanlar
const MARKA = {
  "xeplion-paliperidon-palmitat": {
    yetiskin: "Günlük doz yoktur; aylık en çok 150 mg (IM enjeksiyon)",
    cocuk: "18 yaş altında güvenlilik/etkililik gösterilmemiştir, önerilmez",
    saat: "Gün saati yoktur; ayda bir kez sağlık personelince kas içine uygulanır (ilk ay: 1. ve 8. gün)",
    yan: ["Enjeksiyon yerinde ağrı", "Akatizi / kilo alımı"]
  },
  "concerta-metilfenidat": {
    yetiskin: "72 mg/gün",
    cocuk: "6–12 yaş: 54 mg/gün; 13–17 yaş: 72 mg/gün (veya 2 mg/kg/gün); 6 yaş altı önerilmez",
    saat: "Günde 1 kez, sabah; tablet bütün yutulur (ezilmez / çiğnenmez)",
    yan: ["İştah azalması", "Uykusuzluk / baş ağrısı"]
  },
  "medikinet-metilfenidat": {
    yetiskin: "80 mg/gün",
    cocuk: "6 yaş üstü: 60 mg/gün",
    saat: "Günde 1 kez, sabah kahvaltıyla birlikte (içeriği yemeğe serpilerek alınabilir)",
    yan: ["İştah azalması", "Uykusuzluk / baş ağrısı"]
  },
  "ritalin-metilfenidat": {
    yetiskin: "60 mg/gün",
    cocuk: "6 yaş üstü: 60 mg/gün",
    saat: "Ritalin 10 mg: sabah ve öğle (2–3 doz, son doz öğleden sonra erken); Ritalin LA: sabah tek doz",
    yan: ["İştah azalması", "Uykusuzluk / baş ağrısı"]
  }
};

function getOzetBilgi(drug) {
  const base = MARKA[drug.id] || HEPSI[drug.etkenMaddeId];
  if (!base) throw new Error(`Özet bilgi eksik: ${drug.id}`);
  return {
    yetiskinMaksDoz: base.yetiskin,
    cocukMaksDoz: base.cocuk,
    kullanimSaati: base.saat,
    enSikYanEtkiler: base.yan,
    not: "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
  };
}

module.exports = { getOzetBilgi };
