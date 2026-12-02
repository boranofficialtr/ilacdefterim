"use strict";

const { createSubstanceProfile, buildBrandRecord } = require("./data-helpers");

const SUBSTANCES = [
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "fluoksetin",
      etkenMadde: "Fluoksetin (Fluoksetin hidroklorür)",
      enName: "Fluoxetine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB03",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB03 — Fluoksetin"],
        whoDdd: "20 mg (Oral)"
      },
      dailyMedQuery: "fluoxetine",
      pubmedQuery: "fluoxetine serotonin syndrome nursing monitoring CYP2D6",
      pubmedTitle: "Fluoxetine: Mechanism, Monitoring, and Nursing Considerations",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Epizodlar (Yetişkin)", kubBilgisi: "KÜB'de olağan başlangıç dozu günde 1 kez 20 mg; hekim değerlendirmesiyle kademeli olarak günde en fazla 60 mg'a kadar çıkılabilir." },
        { durum: "Obsesif-Kompulsif Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de başlangıç dozu günde 20 mg, yanıt değerlendirmesine göre günde en fazla 60 mg." },
        { durum: "Bulimia Nervoza (Yetişkin)", kubBilgisi: "Psikoterapinin yanında destekleyici olarak günde 60 mg dozu kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Yetişkinlerde majör depresyon dönemlerinin tedavisi.", dogrulandi: true },
        { ad: "Obsesif-Kompulsif Bozukluk (OKB)", aciklama: "Yetişkinlerde obsesyon ve kompulsiyonların tedavisi.", dogrulandi: true },
        { ad: "Bulimia Nervoza", aciklama: "Aşırı yeme ve telafi davranışlarının azaltılmasında psikoterapiye ek.", dogrulandi: true },
        { ad: "Premenstrüel Disforik Bozukluk", aciklama: "Adet öncesi şiddetli duygudurum ve gerginlik belirtileri.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Presinaptik nöronal serotonin (5-HT) geri alımını seçici olarak inhibe ederek sinaptik aralıkta serotonin düzeyini artırır.",
      farmakokinetikNotlar: [
        "Aktif metaboliti norfluoksetin ile birlikte eliminasyon yarılanma ömrü oldukça uzundur (haftalar sürebilir).",
        "Karaciğerde CYP2D6 enziminin güçlü inhibitörüdür.",
        "İlaç kesildikten sonra arındırma (washout) süresi diğer SSRI'lara göre uzundur."
      ],
      yayginYanEtkiler: [
        { sistem: "Gastrointestinal", etkiler: "Bulantı, ishal, iştah azalması, kilo kaybı veya değişimi" },
        { sistem: "Merkezi Sinir Sistemi", etkiler: "Baş ağrısı, uykusuzluk veya uyku hali, anksiyete, huzursuzluk, titreme" },
        { sistem: "Üreme / Cinsel İşlev", etkiler: "Libido azalması, orgazm/ejakülasyon gecikmesi" }
      ],
      ciddiUyariListesi: [
        { baslik: "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)", onem: "kritik", aciklama: "Tedavinin erken haftalarında ve doz değişimlerinde çocuk, ergen ve 24 yaş altı genç erişkinlerde intihar düşünce/davranış riski artabilir; tüm yaşlar izlenmelidir." },
        { baslik: "Serotonin Sendromu", onem: "kritik", aciklama: "Diğer serotonerjik ajanlarla birlikte kullanımda hipertermi, rijidite, miyoklonus, otonomik instabilite ve konfüzyon gelişebilir." },
        { baslik: "Hiponatremi / SIADH", onem: "yuksek", aciklama: "Özellikle yaşlılarda ve diüretik kullananlarda serum sodyum düşüklüğüne yol açabilir." },
        { baslik: "Anormal Kanama ve Mani Aktivasyonu", onem: "orta", aciklama: "Trombosit agregasyonu etkilenebilir; bipolar bozuklukta manik kayma tetiklenebilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Geri Dönüşümsüz / Seçici Olmayan MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Ölümcül serotonin sendromu riski. Fluoksetin kesildikten sonra en az 5 hafta arındırma gerekir." },
        { grup: "Kalp Yetmezliğinde Metoprolol", siddet: "Kontrendike", mekanizmaVeEtki: "CYP2D6 inhibisyonu nedeniyle metoprolol maruziyeti artar." },
        { grup: "Pimozid ve Tiyoridazin", siddet: "Kontrendike", mekanizmaVeEtki: "Plazma düzeyi artışı ve QT uzaması/aritmi riski." },
        { grup: "CYP2D6 Substratları & Serotonerjik İlaçlar", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "TSA, risperidon, flekainid, tramadol, triptanlar ve lityum düzey/toksisite artışı." }
      ],
      kontrendikasyonlar: [
        "Fluoksetine veya yardımcı maddelere aşırı duyarlılık.",
        "Seçici olmayan geri dönüşümsüz MAOİ'lerle eşzamanlı kullanım ve arındırma süresi ihlali.",
        "Kalp yetmezliğinde metoprolol ile birlikte kullanım; pimozid/tiyoridazin kombinasyonları."
      ],
      hemsirelikBakimi: [
        { baslik: "Sabah Uygulaması", detay: "Aktive edici/uykusuzluk yapıcı etkisi nedeniyle hekim aksini belirtmedikçe genellikle sabah saatlerinde su ile uygulanır." },
        { baslik: "Uzun Yarılanma Ömrü Eğitimi", detay: "İlaç kesilse bile haftalarca vücutta kaldığı için yeni başlanacak ilaçlar mutlaka hekime bildirilmelidir." },
        { baslik: "Kilo ve Davranış Takibi", detay: "Erken iştah kaybı, kilo değişimi, ajitasyon ve intihar düşüncesi belirtileri yakından gözlenir." }
      ],
      hastaIzlemi: [
        { parametre: "İntihar Düşüncesi ve Aktivasyon", zamanlama: "İlk 1–4 hafta ve doz değişimlerinde sık", dikkatEdilecekler: "Anksiyete, akatizi, dürtüsellik, kendine zarar verme düşünceleri." },
        { parametre: "Serotonin Sendromu ve Hiponatremi", zamanlama: "Başlangıçta ve riskli yaşlı hastalarda", dikkatEdilecekler: "Ateş, kas sertliği, tremor; yaşlılarda konfüzyon/dengesizlik ve serum Na+." },
        { parametre: "Vücut Ağırlığı", zamanlama: "Düzenli vizitlerde", dikkatEdilecekler: "İştahsızlık ve belirgin kilo kaybı." }
      ]
    }),
    brands: [
      {
        id: "depreks-fluoksetin-20mg",
        ticariAd: "Depreks",
        ruhsatSahibi: "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Sert kapsül (Oral uygulama)",
        farmasotikFormDetay: "Yeşil-bej / yeşil-beyaz renkli sert kapsül; 16 ve 24 kapsüllük blister ambalajlarda sunulur.",
        mevcutBirimDozlar: [{ etiket: "20 mg Sert Kapsül", bilesim: "20 mg fluoksetine eşdeğer 22,36 mg fluoksetin HCl", ambalaj: "16 ve 24 kapsül blister" }],
        digerTicariIsimler: [
          { ad: "Prozac", firma: "Lilly İlaç", kayitId: "prozac-fluoksetin-20mg" },
          { ad: "Zedprex", firma: "ADEKA İlaç", kayitId: "zedprex-fluoksetin-20mg" },
          { ad: "Fulsac", firma: "Biofarma İlaç", kayitId: null },
          { ad: "Florak", firma: "Deva Holding (Güncel piyasa durumu TİTCK'ten teyit edilmeli)", kayitId: null }
        ]
      },
      {
        id: "prozac-fluoksetin-20mg",
        ticariAd: "Prozac",
        ruhsatSahibi: "Lilly İlaç Ticaret Ltd. Şti.",
        farmasotikFormOzet: "Kapsül (Oral uygulama)",
        farmasotikFormDetay: "Referans (orijinal) fluoksetin müstahzarı; 20 mg kapsül formunda sunulur.",
        mevcutBirimDozlar: [{ etiket: "20 mg Kapsül", bilesim: "20 mg fluoksetine eşdeğer fluoksetin HCl", ambalaj: "TİTCK onaylı blister ambalajlar (kapsül sayısı ambalaja göre değişir)" }],
        digerTicariIsimler: [
          { ad: "Depreks", firma: "Abdi İbrahim İlaç", kayitId: "depreks-fluoksetin-20mg" },
          { ad: "Zedprex", firma: "ADEKA İlaç", kayitId: "zedprex-fluoksetin-20mg" },
          { ad: "Fulsac", firma: "Biofarma İlaç", kayitId: null }
        ]
      },
      {
        id: "zedprex-fluoksetin-20mg",
        ticariAd: "Zedprex",
        ruhsatSahibi: "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
        farmasotikFormOzet: "Kapsül ve Oral Çözelti",
        farmasotikFormDetay: "20 mg kapsül formu ve ayrıca pediyatrik/yutma güçlüğü olan olgular için oral çözelti formu kayıtlıdır.",
        mevcutBirimDozlar: [
          { etiket: "20 mg Kapsül", bilesim: "20 mg fluoksetine eşdeğer fluoksetin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "20 mg/5 ml Oral Çözelti", bilesim: "Sıvı oral formülasyon (doz hacmi TİTCK KÜB üzerinden teyit edilmelidir)", ambalaj: "Şişe" }
        ],
        ekDogrulanmamisAlanlar: ["Zedprex oral çözelti formunun güncel şişe hacmi ve yardımcı madde detayları TİTCK KÜB PDF üzerinden teyit edilmelidir."],
        digerTicariIsimler: [
          { ad: "Depreks", firma: "Abdi İbrahim İlaç", kayitId: "depreks-fluoksetin-20mg" },
          { ad: "Prozac", firma: "Lilly İlaç", kayitId: "prozac-fluoksetin-20mg" },
          { ad: "Fulsac", firma: "Biofarma İlaç", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "sertralin",
      etkenMadde: "Sertralin (Sertralin hidroklorür)",
      enName: "Sertraline",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB06",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB06 — Sertralin"],
        whoDdd: "50 mg (Oral)"
      },
      dailyMedQuery: "sertraline",
      pubmedQuery: "sertraline nursing monitoring QT diarrhea serotonin syndrome",
      pubmedTitle: "Sertraline Clinical Pharmacology, Safety and Nursing Monitoring",
      kubPozolojiOzeti: [
        { durum: "Depresyon ve OKB (Yetişkin)", kubBilgisi: "KÜB'de genellikle günde tek doz 50 mg başlangıç; haftalık değerlendirmeyle maksimum günde 200 mg." },
        { durum: "Panik Bozukluk, TSSB, Sosyal Fobi", kubBilgisi: "KÜB'de ilk hafta günde 25 mg ile başlanıp ardından günde 50 mg'a çıkıldığı (maksimum 200 mg/gün) kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresyon tedavisi ve nüks önleme.", dogrulandi: true },
        { ad: "Obsesif-Kompulsif Bozukluk (OKB)", aciklama: "Yetişkin ve KÜB yaş sınırındaki pediyatrik OKB.", dogrulandi: true },
        { ad: "Panik Bozukluk, TSSB ve Sosyal Anksiyete", aciklama: "Agorafobili/agorafobisiz panik bozukluk, travma sonrası stres bozukluğu ve sosyal fobi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Nöronal serotonin (5-HT) geri alımını güçlü ve seçici olarak inhibe eder; dopamin ve noradrenalin geri alımı üzerindeki etkisi zayıftır.",
      farmakokinetikNotlar: [
        "Ortalama eliminasyon yarılanma ömrü yaklaşık 26 saattir (günde tek doz uygulamaya uygundur).",
        "Diğer bazı SSRI'lara kıyasla CYP450 inhibisyon profili daha ılımlıdır (ancak yüksek dozlarda CYP2D6 inhibisyonu görülebilir).",
        "Gıda ile alımı emilim stabilitesini destekler ve GİS yan etkilerini azaltabilir."
      ],
      yayginYanEtkiler: [
        { sistem: "Gastrointestinal", etkiler: "İshal (SSRI'lar arasında görece sık), bulantı, dispepsi, ağız kuruluğu" },
        { sistem: "Merkezi Sinir Sistemi", etkiler: "Uykusuzluk, sersemlik, baş ağrısı, tremor" },
        { sistem: "Üreme / Genel", etkiler: "Ejakülasyon gecikmesi, libido azalması, aşırı terleme" }
      ],
      ciddiUyariListesi: [
        { baslik: "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)", onem: "kritik", aciklama: "Tedavinin ilk haftalarında ve doz artışlarında gençlerde davranış değişikliği ve intihar riski yakından izlenmelidir." },
        { baslik: "Serotonin Sendromu", onem: "kritik", aciklama: "MAOİ'ler veya diğer serotonerjik ajanlarla birlikte kullanımda ölümcül olabilen serotonin toksisitesi gelişebilir." },
        { baslik: "Hiponatremi / Anormal Kanama", onem: "yuksek", aciklama: "Yaşlılarda SIADH'a bağlı hiponatremi ve NSAİİ/antikoagülanlarla birlikte kanama riski artar." },
        { baslik: "Kesilme Belirtileri", onem: "orta", aciklama: "Ani kesilmede baş dönmesi, parestezi, ajitasyon ve grip benzeri belirtiler gelişebilir; kademeli azaltılmalıdır." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler ve Pimozid", siddet: "Kontrendike", mekanizmaVeEtki: "MAOİ'lerle serotonin sendromu (en az 14 gün arındırma); pimozid ile plazma düzeyi artışı." },
        { grup: "Varfarin, Aspirin, NSAİİ'ler", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Trombosit serotonin azalması ve INR yükselmesi nedeniyle kanama riski." },
        { grup: "Serotonerjik Ajanlar (Tramadol, Triptanlar, Lityum)", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Serotonin sendromu riskini artırır." }
      ],
      kontrendikasyonlar: [
        "Sertraline veya yardımcı maddelere aşırı duyarlılık.",
        "MAOİ'lerle eşzamanlı kullanım ve son 14 gün içinde MAOİ kullanımı.",
        "Pimozid ile eşzamanlı kullanım."
      ],
      hemsirelikBakimi: [
        { baslik: "Yemeklerle Birlikte veya Tok Uygulama", detay: "Bulantı ve GİS rahatsızlığını azaltmak için günün aynı saatinde (genellikle sabah veya akşam hastanın toleransına göre) düzenli uygulanır." },
        { baslik: "İshal ve Hidrasyon Takibi", detay: "İlk haftalarda sık görülen diyare nedeniyle sıvı alımı ve elektrolit dengesi izlenmelidir." },
        { baslik: "Kademeli Kesilme Eğitimi", detay: "İlacın aniden bırakılmaması, kesilecekse hekim planıyla azaltılması gerektiği vurgulanır." }
      ],
      hastaIzlemi: [
        { parametre: "Ruhsal Durum ve İntihar Riski", zamanlama: "İlk 2–4 hafta ve doz değişimlerinde", dikkatEdilecekler: "Akatizi, ajitasyon, uyku bozukluğu, intihar düşüncesi." },
        { parametre: "GİS Toleransı ve Serum Sodyum", zamanlama: "İlk haftalarda; yaşlılarda periyodik", dikkatEdilecekler: "İnatçı ishal, dehidratasyon; yaşlılarda konfüzyon/hiponatremi." },
        { parametre: "Kanama / INR", zamanlama: "Antikoagülan kullananlarda başlangıç ve doz değişimi", dikkatEdilecekler: "Ekimoz, epistaksis, melena ve INR artışı." }
      ]
    }),
    brands: [
      {
        id: "lustral-sertralin",
        ticariAd: "Lustral",
        ruhsatSahibi: "Viatris İlaçları Limited Şirketi",
        farmasotikFormOzet: "Film kaplı tablet (50 mg ve Lustral Special 100 mg)",
        farmasotikFormDetay: "Oral kullanım için 50 mg ve 100 mg tablet formlarında sunulan referans sertralin müstahzarıdır.",
        mevcutBirimDozlar: [
          { etiket: "50 mg Film Tablet", bilesim: "50 mg sertraline eşdeğer sertralin HCl", ambalaj: "28 tablet blister" },
          { etiket: "100 mg Film Tablet (Lustral Special)", bilesim: "100 mg sertraline eşdeğer sertralin HCl", ambalaj: "28 tablet blister" }
        ],
        digerTicariIsimler: [
          { ad: "Selectra", firma: "Sanovel İlaç", kayitId: "selectra-sertralin" },
          { ad: "Misol", firma: "Nobel İlaç", kayitId: null },
          { ad: "Seralin", firma: "Deva / ilgili ruhsat", kayitId: null },
          { ad: "Serdep", firma: "Biofarma", kayitId: null }
        ]
      },
      {
        id: "selectra-sertralin",
        ticariAd: "Selectra",
        ruhsatSahibi: "Sanovel İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (25 mg, 50 mg, 100 mg)",
        farmasotikFormDetay: "Düşük doz başlangıç titrasyonunu kolaylaştıran 25 mg seçeneğini de içeren film kaplı tablet formlarıdır.",
        mevcutBirimDozlar: [
          { etiket: "25 mg Film Tablet", bilesim: "25 mg sertraline eşdeğer sertralin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "50 mg Film Tablet", bilesim: "50 mg sertraline eşdeğer sertralin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "100 mg Film Tablet", bilesim: "100 mg sertraline eşdeğer sertralin HCl", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: [
          { ad: "Lustral", firma: "Viatris İlaçları", kayitId: "lustral-sertralin" },
          { ad: "Misol", firma: "Nobel İlaç", kayitId: null },
          { ad: "Seralin", firma: "Sanofi/ilgili ruhsat", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "essitalopram",
      etkenMadde: "Essitalopram (Essitalopram oksalat)",
      enName: "Escitalopram",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB10",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB10 — Essitalopram"],
        whoDdd: "10 mg (Oral)"
      },
      dailyMedQuery: "escitalopram",
      pubmedQuery: "escitalopram QTc prolongation nursing monitoring",
      pubmedTitle: "Escitalopram Safety, QTc Risk and Clinical Monitoring",
      kubPozolojiOzeti: [
        { durum: "Depresyon, Sosyal Anksiyete, YAB (Yetişkin)", kubBilgisi: "KÜB'de olağan doz günde tek doz 10 mg; yanıt değerlendirmesine göre günde en fazla 20 mg (yaşlılarda maks. 10 mg uyarısı bulunur)." },
        { durum: "Panik Bozukluk", kubBilgisi: "KÜB'de ilk hafta günde 5 mg başlangıç, ardından 10 mg/gün (maksimum 20 mg/gün) kayıtlıdır." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Yetişkinlerde depresyon tedavisi.", dogrulandi: true },
        { ad: "Panik Bozukluk", aciklama: "Agorafobili veya agorafobisiz panik bozukluk.", dogrulandi: true },
        { ad: "Sosyal Anksiyete ve Yaygın Anksiyete Bozukluğu", aciklama: "Sosyal fobi, YAB ve OKB endikasyonları.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Rasemik sitalopramın aktif S-enantiomeri olup serotonin taşıyıcısını yüksek seçicilikle inhibe eder.",
      farmakokinetikNotlar: [
        "Yarılanma ömrü yaklaşık 27–32 saattir.",
        "CYP2C19, CYP3A4 ve CYP2D6 üzerinden metabolize olur; CYP2C19 zayıf metabolize edicilerde ve yaşlılarda (>65 yaş) maksimum günlük doz 10 mg ile sınırlandırılır.",
        "Yüksek dozlarda doza bağımlı QTc uzaması riski taşır."
      ],
      yayginYanEtkiler: [
        { sistem: "Gastrointestinal", etkiler: "Bulantı, iştah değişiklikleri, kabızlık veya ishal" },
        { sistem: "Merkezi Sinir Sistemi", etkiler: "Uykusuzluk, somnolans, baş dönmesi, esneme" },
        { sistem: "Üreme / Otonomik", etkiler: "Terleme artışı, libido azalması, anorgazmi/ejakülasyon bozukluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Doza Bağımlı QTc Uzaması ve Torsades de Pointes", onem: "kritik", aciklama: "Konjenital uzun QT sendromu, bradikardi, hipokalemi/hipomagnezemi veya QT uzatan diğer ilaçlarla birlikte kullanımda aritmi riski artar." },
        { baslik: "İntihar Düşüncesi Riski (≤24 Yaş) & Serotonin Sendromu", onem: "kritik", aciklama: "Gençlerde erken dönemde intihar düşüncesi riski ve serotonerjik kombinasyonlarda serotonin sendromu riski." },
        { baslik: "Hiponatremi / SIADH", onem: "yuksek", aciklama: "Yaşlı kadın hastalarda ve diüretik kullananlarda sodyum düşüklüğü." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler ve Pimozid", siddet: "Kontrendike", mekanizmaVeEtki: "Serotonin sendromu ve kardiyotoksisite." },
        { grup: "QT Aralığını Uzatan İlaçlar (Sınıf IA/III Antiaritmikler, Haloperidol, Siprofloksasin, Makrolidler)", siddet: "Kontrendike / Yüksek Risk", mekanizmaVeEtki: "Aditif QTc uzaması ve ventriküler aritmi riski." },
        { grup: "CYP2C19 İnhibitörleri (Omeprazol, Esomeprazol, Fluvoksamin)", siddet: "Önemli", mekanizmaVeEtki: "Essitalopram plazma düzeyini artırabilir." }
      ],
      kontrendikasyonlar: [
        "Essitalopram veya sitaloprama aşırı duyarlılık.",
        "MAOİ'lerle ve pimozid ile eşzamanlı kullanım.",
        "Bilinen QT aralığı uzaması, konjenital uzun QT sendromu veya QT'yi uzatan ilaçlarla birlikte kullanım."
      ],
      hemsirelikBakimi: [
        { baslik: "Kardiyak Öykü ve Elektrolit Kontrolü", detay: "Kardiyak öyküsü olanlarda veya yaşlılarda tedavi öncesi EKG ve serum K+/Mg2+ kontrolü hekimle koordine edilmelidir." },
        { baslik: "Oral Damla Kullanımında Hassas Ölçüm", detay: "Damla formunda damlalık dik tutularak tam damla sayısı sayılmalı, su/meyve suyu ile karıştırılmalıdır." },
        { baslik: "Yaşlılarda Doz Sınırı Farkındalığı", detay: "65 yaş üstü hastalarda 10 mg üzeri dozların QTc nedeniyle uygun görülmediği bilinmelidir." }
      ],
      hastaIzlemi: [
        { parametre: "EKG (QTc) ve Elektrolitler", zamanlama: "Kardiyak riskli hastalarda başlangıç ve doz artışında", dikkatEdilecekler: "Çarpıntı, senkop, QTc >450–500 ms bulguları." },
        { parametre: "Davranışsal Değişim ve İntihar Riski", zamanlama: "İlk 1–4 hafta", dikkatEdilecekler: "Anksiyete artışı, akatizi, intihar düşüncesi." }
      ]
    }),
    brands: [
      {
        id: "cipralex-essitalopram",
        ticariAd: "Cipralex",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı tablet (10 mg ve 20 mg)",
        farmasotikFormDetay: "Oral kullanım için 10 mg ve 20 mg film kaplı tablet formlarında sunulan referans essitalopram ürünüdür.",
        mevcutBirimDozlar: [
          { etiket: "10 mg Film Kaplı Tablet", bilesim: "10 mg essitaloprama eşdeğer essitalopram oksalat", ambalaj: "28 ve 56 tablet blister" },
          { etiket: "20 mg Film Kaplı Tablet", bilesim: "20 mg essitaloprama eşdeğer essitalopram oksalat", ambalaj: "28 tablet blister" }
        ],
        digerTicariIsimler: [
          { ad: "Citoles", firma: "Abdi İbrahim", kayitId: "citoles-essitalopram" },
          { ad: "Secita", firma: "Nobel İlaç", kayitId: null },
          { ad: "Esmax", firma: "Ali Raif", kayitId: null },
          { ad: "Anzyl", firma: "İlko", kayitId: null }
        ]
      },
      {
        id: "citoles-essitalopram",
        ticariAd: "Citoles",
        ruhsatSahibi: "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Film tablet (5, 10, 20 mg) ve Oral damla (10 mg/ml)",
        farmasotikFormDetay: "Düşük doz 5 mg tablet ve titrasyona uygun 10 mg/ml oral damla çözelti formlarına da sahip eşdeğer üründür.",
        mevcutBirimDozlar: [
          { etiket: "5 mg / 10 mg / 20 mg Film Tablet", bilesim: "5, 10 veya 20 mg essitalopram", ambalaj: "Blister ambalaj" },
          { etiket: "10 mg/ml Oral Damla", bilesim: "1 ml (yaklaşık 20 damla) = 10 mg essitalopram", ambalaj: "Damlalıklı şişe" }
        ],
        digerTicariIsimler: [
          { ad: "Cipralex", firma: "Lundbeck İlaç", kayitId: "cipralex-essitalopram" },
          { ad: "Secita", firma: "Nobel İlaç", kayitId: null },
          { ad: "Esram", firma: "ilgili ruhsat", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "sitalopram",
      etkenMadde: "Sitalopram (Sitalopram hidrobromür)",
      enName: "Citalopram",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB04",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB04 — Sitalopram"],
        whoDdd: "20 mg (Oral / Parenteral)"
      },
      dailyMedQuery: "citalopram",
      pubmedQuery: "citalopram QT prolongation dose limit 40 mg monitoring",
      pubmedTitle: "Citalopram Cardiac Safety and Clinical Monitoring",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de başlangıç günde tek doz 20 mg; QT riski nedeniyle yetişkinlerde maksimum günlük doz 40 mg, 65 yaş üstü ve karaciğer yetmezliğinde maksimum 20 mg olarak sınırlandırılmıştır." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresif dönemlerin tedavisi.", dogrulandi: true },
        { ad: "Panik Bozukluk", aciklama: "Agorafobili veya agorafobisiz panik bozukluk.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Rasemik seçici serotonin geri alım inhibitörüdür; histaminik, muskarinik ve adrenerjik reseptör afinitesi düşüktür.",
      farmakokinetikNotlar: ["Yarılanma ömrü yaklaşık 35 saattir.", "40 mg/gün üzerinde QTc uzaması riski belirgin arttığı için üst doz kısıtlaması uygulanır."],
      yayginYanEtkiler: [
        { sistem: "Genel / GİS", etkiler: "Ağız kuruluğu, bulantı, terleme artışı" },
        { sistem: "MSS / Cinsel", etkiler: "Uykululuk veya uykusuzluk, titreme, cinsel işlev bozukluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Doza Bağımlı QTc Uzaması (Üst Sınır 40 mg/gün)", onem: "kritik", aciklama: "40 mg/gün üzeri dozlarda (yaşlılarda 20 mg/gün üzeri) ciddi ventriküler aritmi riski artar." },
        { baslik: "Serotonin Sendromu ve Hiponatremi", onem: "kritik", aciklama: "Serotonerjik etkileşim ve yaşlılarda SIADH riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "QT Uzatan İlaçlar, MAOİ'ler, Pimozid", siddet: "Kontrendike", mekanizmaVeEtki: "Torsades de Pointes veya serotonin sendromu riski." },
        { grup: "Simetidin / Omeprazol (CYP2C19 İnhibitörleri)", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Sitalopram düzeyini artırabilir (maks. 20 mg önerilir)." }
      ],
      kontrendikasyonlar: ["MAOİ'ler ve pimozid ile eşzamanlı kullanım.", "Konjenital uzun QT sendromu veya bilinen QT uzaması.", "QT uzatan ilaçlarla birlikte kullanım."],
      hemsirelikBakimi: [
        { baslik: "Maksimum Doz Güvenliği", detay: "Yetişkinlerde 40 mg, 65 yaş üstünde 20 mg üst sınırının aşılmadığı doğrulanmalıdır." },
        { baslik: "Kardiyak Semptom Gözlemi", detay: "Baş dönmesi, çarpıntı veya bayılma şikayetleri derhal hekime bildirilmelidir." }
      ],
      hastaIzlemi: [
        { parametre: "EKG / QTc ve Serum Elektrolitleri", zamanlama: "Riskli olgularda başlangıçta ve doz değişikliğinde", dikkatEdilecekler: "Hipokalemi, hipomagnezemi, QTc uzaması." }
      ]
    }),
    brands: [
      {
        id: "cipram-sitalopram",
        ticariAd: "Cipram",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı tablet (20 mg)",
        farmasotikFormDetay: "20 mg sitaloprama eşdeğer sitalopram hidrobromür içeren çentikli film kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "20 mg Film Kaplı Tablet", bilesim: "20 mg sitaloprama eşdeğer sitalopram HBr", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: [{ ad: "Eslopram / diğer jenerikler", firma: "TİTCK güncel muadilleri", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "paroksetin",
      etkenMadde: "Paroksetin (Paroksetin hidroklorür)",
      enName: "Paroxetine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB05",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB05 — Paroksetin"],
        whoDdd: "20 mg (Oral)"
      },
      dailyMedQuery: "paroxetine",
      pubmedQuery: "paroxetine discontinuation syndrome anticholinergic CYP2D6 pregnancy",
      pubmedTitle: "Paroxetine Discontinuation, Interactions and Safety Monitoring",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de olağan doz günde tek doz 20 mg; maksimum 50 mg/gün." },
        { durum: "OKB, Panik, Sosyal Fobi, TSSB", kubBilgisi: "KÜB'de genellikle 20 mg/gün (panikte 10 mg başlangıç); OKB'de maks. 60 mg, diğer endikasyonlarda 40–50 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresyon tedavisi.", dogrulandi: true },
        { ad: "OKB, Panik Bozukluk, Sosyal Anksiyete, YAB ve TSSB", aciklama: "Geniş anksiyete ve travma spektrumu endikasyonları.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Çok güçlü seçici serotonin geri alım inhibitörüdür; diğer SSRI'lara kıyasla hafif muskarinik antikolinerjik etkiye de sahiptir.",
      farmakokinetikNotlar: [
        "Yarılanma ömrü yaklaşık 21 saattir ve aktif metaboliti yoktur; bu nedenle kesilme sendromu SSRI'lar içinde en belirgin ajanlardandır.",
        "Güçlü bir CYP2D6 inhibitörüdür (tamoksifen aktivasyonunu belirgin şekilde azaltabilir)."
      ],
      yayginYanEtkiler: [
        { sistem: "Antikolinerjik / MSS", etkiler: "Somnolans, ağız kuruluğu, kabızlık, terleme, baş dönmesi" },
        { sistem: "Metabolik / Cinsel", etkiler: "Kilo artışı, libido azalması, erektil/ejakülatör disfonksiyon" }
      ],
      ciddiUyariListesi: [
        { baslik: "Şiddetli Kesilme (Yoksunluk) Belirtileri", onem: "yuksek", aciklama: "Bir dozun bile atlanması veya ani kesilme baş dönmesi, elektrik çarpması hissi, anksiyete ve uykusuzluğa yol açabilir." },
        { baslik: "Gebelikte Kardiyak Malformasyon Riski", onem: "kritik", aciklama: "İlk trimester maruziyetinde konjenital kardiyak septal defekt riski nedeniyle gebelikte zorunlu olmadıkça kaçınılmalıdır." },
        { baslik: "CYP2D6 / Tamoksifen Etkileşimi", onem: "yuksek", aciklama: "Tamoksifenin aktif metaboliti endoksifene dönüşümünü inhibe ederek onkolojik etkinliği azaltabilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler, Tiyoridazin, Pimozid", siddet: "Kontrendike", mekanizmaVeEtki: "Serotonin sendromu ve ciddi kardiyak aritmi riski." },
        { grup: "Tamoksifen", siddet: "Ciddi Etkileşim (Kaçınılmalı)", mekanizmaVeEtki: "Güçlü CYP2D6 inhibisyonu nedeniyle tamoksifen etkinliğinde azalma." },
        { grup: "Metoprolol, TSA, Risperidon, Varfarin/NSAİİ", siddet: "Yüksek", mekanizmaVeEtki: "İlaç düzeylerinde yükselme ve kanama riski artışı." }
      ],
      kontrendikasyonlar: ["Paroksetine aşırı duyarlılık.", "MAOİ'lerle ve tiyoridazin/pimozid ile birlikte kullanım."],
      hemsirelikBakimi: [
        { baslik: "Sabah Tok Karnına Uygulama", detay: "Bulantıyı azaltmak için sabah kahvaltısı ile alınır; sedasyon belirginse hekimle akşam saati görüşülür." },
        { baslik: "Kesinlikle Aniden Kesilmemeli", detay: "Hasta taburculuk eğitiminde ilacın yavaş azaltılmadan bırakılmaması gerektiği önemle anlatılır." }
      ],
      hastaIzlemi: [
        { parametre: "Kesilme Belirtileri ve Tedavi Uyumu", zamanlama: "Doz azaltımında ve takipte", dikkatEdilecekler: "Vertigo, parestezi, irritabilite, uykusuzluk." },
        { parametre: "Kilo ve Antikolinerjik Bulgular", zamanlama: "İzlem vizitlerinde", dikkatEdilecekler: "Kabızlık, kilo alımı, idrar retansiyonu (yaşlılarda)." }
      ]
    }),
    brands: [
      {
        id: "paxera-paroksetin",
        ticariAd: "Paxera",
        ruhsatSahibi: "Ali Raif İlaç San. A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (10, 20, 30, 40 mg)",
        farmasotikFormDetay: "Kademeli doz artış ve azaltımına imkan veren 10, 20, 30 ve 40 mg tablet formları bulunur.",
        mevcutBirimDozlar: [
          { etiket: "10 mg / 20 mg / 30 mg / 40 mg Tablet", bilesim: "Belirtilen dozlara eşdeğer paroksetin HCl", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: [
          { ad: "Paxil", firma: "GSK / ilgili ruhsat", kayitId: null },
          { ad: "Seroxat", firma: "GSK", kayitId: null },
          { ad: "Xetanor", firma: "Actavis / Teva", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "fluvoksamin",
      etkenMadde: "Fluvoksamin (Fluvoksamin maleat)",
      enName: "Fluvoxamine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      atc: {
        kod: "N06AB08",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AB — SSRI", "N06AB08 — Fluvoksamin"],
        whoDdd: "100 mg (0.1 g, Oral)"
      },
      dailyMedQuery: "fluvoxamine",
      pubmedQuery: "fluvoxamine CYP1A2 CYP2C19 drug interactions OCD monitoring",
      pubmedTitle: "Fluvoxamine Pharmacokinetic Interactions and OCD Monitoring",
      kubPozolojiOzeti: [
        { durum: "Depresyon ve OKB (Yetişkin)", kubBilgisi: "KÜB'de başlangıç genellikle gece 50 mg (veya 100 mg); OKB'de günlük 100–300 mg aralığı (150 mg üzeri bölünmüş dozlarda)." }
      ],
      kullanimAlanlari: [
        { ad: "Obsesif-Kompulsif Bozukluk (OKB)", aciklama: "Yetişkin ve çocuk/ergen OKB tedavisi.", dogrulandi: true },
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresyon tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin geri alımını seçici olarak inhibe eder ve sigma-1 reseptör agonizması gösterir.",
      farmakokinetikNotlar: ["CYP1A2 ve CYP2C19 enzimlerinin çok güçlü inhibitörüdür; çok sayıda ilaçla ciddi metabolik etkileşime girer."],
      yayginYanEtkiler: [
        { sistem: "GİS / MSS", etkiler: "Bulantı (en sık), somnolans, baş ağrısı, sinirlilik, iştahsızlık" }
      ],
      ciddiUyariListesi: [
        { baslik: "Güçlü CYP1A2 / CYP2C19 İnhibisyonuna Bağlı Toksisite", onem: "kritik", aciklama: "Tizanidin, ramelteon, klozapin, olanzapin, teofilin ve kafein düzeylerini tehlikeli ölçüde yükseltebilir." },
        { baslik: "İntihar Riski ve Serotonin Sendromu", onem: "kritik", aciklama: "SSRI sınıf uyarısı geçerlidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Tizanidin, MAOİ'ler, Pimozid, Tiyoridazin", siddet: "Kontrendike", mekanizmaVeEtki: "Tizanidin maruziyetini katlayarak ağır hipotansiyon/sedasyon oluşturur; MAOİ ile serotonin sendromu." },
        { grup: "Klozapin, Olanzapin, Teofilin, Varfarin", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "CYP1A2/2C19 inhibisyonu nedeniyle plazma düzeyleri belirgin yükselir." }
      ],
      kontrendikasyonlar: ["Fluvoksamine aşırı duyarlılık.", "Tizanidin ve MAOİ'lerle eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "İlaç Listesi Çapraz Kontrolü", detay: "Özellikle klozapin, teofilin, kas gevşeticiler (tizanidin) ve yoğun kafein tüketimi sorgulanmalıdır." },
        { baslik: "Akşam Uygulaması", detay: "Sedasyon ve bulantıyı azaltmak için tek dozlar genellikle akşam uygulanır." }
      ],
      hastaIzlemi: [
        { parametre: "İlaç Etkileşim ve Toksisite Bulguları", zamanlama: "Eşzamanlı ilaç başlandığında", dikkatEdilecekler: "Aşırı sedasyon, hipotansiyon, taşikardi (teofilin/klozapin toksisitesi)." }
      ]
    }),
    brands: [
      {
        id: "faverin-fluvoksamin",
        ticariAd: "Faverin",
        ruhsatSahibi: "Abbott Laboratuarları İth. İhr. ve Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı tablet (50 mg ve 100 mg)",
        farmasotikFormDetay: "50 mg ve 100 mg fluvoksamin maleat içeren film kaplı tablet.",
        mevcutBirimDozlar: [
          { etiket: "50 mg Film Tablet", bilesim: "50 mg fluvoksamin maleat", ambalaj: "Blister ambalaj" },
          { etiket: "100 mg Film Tablet", bilesim: "100 mg fluvoksamin maleat", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "venlafaksin",
      etkenMadde: "Venlafaksin (Venlafaksin hidroklorür)",
      enName: "Venlafaxine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Serotonin-Noradrenalin Geri Alım İnhibitörleri (SNRI)",
      atc: {
        kod: "N06AX16",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX16 — Venlafaksin"],
        whoDdd: "100 mg (0.1 g, Oral)"
      },
      dailyMedQuery: "venlafaxine",
      pubmedQuery: "venlafaxine hypertension discontinuation syndrome nursing monitoring",
      pubmedTitle: "Venlafaxine Blood Pressure, Discontinuation and Clinical Monitoring",
      kubPozolojiOzeti: [
        { durum: "Majör Depresyon, YAB, Sosyal Fobi, Panik", kubBilgisi: "KÜB'de XR formu için olağan başlangıç günde 1 kez 75 mg (panikte 37.5 mg); yanıt göre kademeli olarak genellikle maks. 225 mg/gün (ağır depresyonda yatanlarda klinik sınırlarla daha yüksek)." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Tedavi ve nüksün önlenmesi.", dogrulandi: true },
        { ad: "Yaygın Anksiyete, Sosyal Anksiyete ve Panik Bozukluk", aciklama: "Anksiyete spektrumu endikasyonları.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Düşük dozlarda ağırlıklı serotonin, orta-yüksek dozlarda hem serotonin hem noradrenalin geri alımını inhibe eder.",
      farmakokinetikNotlar: ["Aktif metaboliti O-desmetilvenlafaksinin yarılanma ömrü ~11 saattir; XR mikropellet kapsül günde tek doz kullanım sağlar.", "Doz bağımlı kan basıncı artışı yapabilir."],
      yayginYanEtkiler: [
        { sistem: "Otonomik / KVS", etkiler: "Terleme, kalp hızı artışı, kan basıncında yükselme" },
        { sistem: "GİS / MSS", etkiler: "Bulantı, ağız kuruluğu, kabızlık, uykusuzluk, baş dönmesi, cinsel işlev bozukluğu" }
      ],
      ciddiUyariListesi: [
        { baslik: "Sürekli Hipertansiyon Riski", onem: "yuksek", aciklama: "Özellikle 150–225 mg/gün ve üzeri dozlarda sistolik/diyastolik kan basıncında kalıcı yükselme gelişebilir." },
        { baslik: "Ciddi Kesilme Sendromu", onem: "yuksek", aciklama: "Kısa yarılanma ömrü nedeniyle gecikmiş veya atlanmış bir dozda bile baş dönmesi, elektriklenme hissi, bulantı ve anksiyete görülebilir." },
        { baslik: "İntihar Riski & Serotonin Sendromu", onem: "kritik", aciklama: "Gençlerde intihar düşüncesi artışı ve serotonerjik toksisite riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Ağır serotonin sendromu ve hipertansif kriz riski (en az 14 gün ara)." },
        { grup: "Diğer Serotonerjik İlaçlar / Antikoagülanlar", siddet: "Yüksek", mekanizmaVeEtki: "Serotonin sendromu ve kanama riski artışı." }
      ],
      kontrendikasyonlar: ["Venlafaksine aşırı duyarlılık.", "MAOİ'lerle eşzamanlı kullanım.", "Kontrolsüz yüksek hipertansiyon (KÜB uyarısı)."],
      hemsirelikBakimi: [
        { baslik: "Kapsüller Çiğnenmemeli ve Ezilmemeli", detay: "Uzatılmış salımlı mikropellet kapsül bütün olarak yemekle birlikte yutulmalıdır." },
        { baslik: "Düzenli Tansiyon Ölçümü", detay: "Özellikle doz artışlarında kan basıncı ve nabız düzenli izlenmelidir." }
      ],
      hastaIzlemi: [
        { parametre: "Kan Basıncı ve Nabız", zamanlama: "Başlangıçta, doz artışlarında ve periyodik", dikkatEdilecekler: "Sürekli TA yüksekliği, taşikardi." },
        { parametre: "Kesilme Semptomları", zamanlama: "Doz atlandığında veya azaltmada", dikkatEdilecekler: "Vertigo, 'beyin şoku' hissi, ajitasyon." }
      ]
    }),
    brands: [
      {
        id: "efexor-xr-venlafaksin",
        ticariAd: "Efexor XR",
        ruhsatSahibi: "Viatris İlaçları Limited Şirketi",
        farmasotikFormOzet: "Uzatılmış salımlı mikropellet kapsül (37.5, 75, 150 mg)",
        farmasotikFormDetay: "Yavaş salımlı mikropellet içeren sert kapsül formu.",
        mevcutBirimDozlar: [
          { etiket: "37.5 mg / 75 mg / 150 mg XR Kapsül", bilesim: "Belirtilen dozlara eşdeğer venlafaksin HCl", ambalaj: "28 kapsül blister" }
        ],
        digerTicariIsimler: [
          { ad: "Sulinex XR", firma: "Nobel İlaç", kayitId: null },
          { ad: "Venegis XR", firma: "Abdi İbrahim", kayitId: null },
          { ad: "Faxiven XR", firma: "Ali Raif", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "duloksetin",
      etkenMadde: "Duloksetin (Duloksetin hidroklorür)",
      enName: "Duloxetine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Serotonin-Noradrenalin Geri Alım İnhibitörleri (SNRI)",
      atc: {
        kod: "N06AX21",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX21 — Duloksetin"],
        whoDdd: "60 mg (Oral)"
      },
      dailyMedQuery: "duloxetine",
      pubmedQuery: "duloxetine hepatotoxicity orthostatic hypotension monitoring",
      pubmedTitle: "Duloxetine Hepatic Safety, Blood Pressure and Nursing Care",
      kubPozolojiOzeti: [
        { durum: "Majör Depresyon ve YAB (Yetişkin)", kubBilgisi: "KÜB'de günde tek doz 60 mg (uyum için ilk hafta 30 mg başlanabilir); maksimum 120 mg/gün." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk ve Yaygın Anksiyete Bozukluğu", aciklama: "Psikiyatrik ana endikasyonlar.", dogrulandi: true },
        { ad: "Diyabetik Periferik Nöropatik Ağrı / Fibromiyalji", aciklama: "Kronik nöropatik ve kas-iskelet ağrıları (form/endikasyona göre).", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin ve noradrenalin geri alımını dengeli biçimde inhibe eder; mide asidinden korumak için gastro-rezistan (enterik) kaplı pelletlerle sunulur.",
      farmakokinetikNotlar: ["CYP1A2 ve CYP2D6 ile metabolize olur ve orta düzeyde CYP2D6 inhibitörüdür.", "Alkolle birlikte karaciğer toksisitesi riski artar."],
      yayginYanEtkiler: [
        { sistem: "GİS / MSS", etkiler: "Bulantı, ağız kuruluğu, kabızlık, iştah azalması, somnolans/insomni, baş dönmesi" },
        { sistem: "Otonomik", etkiler: "Terleme artışı, idrar yapmada hafif zorluk" }
      ],
      ciddiUyariListesi: [
        { baslik: "Hepatotoksisite", onem: "kritik", aciklama: "Transaminaz yüksekliği, kolestatik sarılık ve nadiren fatal karaciğer yetmezliği bildirilmiştir; karaciğer yetmezliğinde ve ağır alkol kullanımında kontrendikedir." },
        { baslik: "Ortostatik Hipotansiyon ve Senkop", onem: "yuksek", aciklama: "Özellikle ilk hafta ve doz artışlarında düşmeye yol açabilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler ve Güçlü CYP1A2 İnhibitörleri (Fluvoksamin, Siprofloksasin)", siddet: "Kontrendike", mekanizmaVeEtki: "Serotonin sendromu ve duloksetin düzeyinde çok yüksek artış." },
        { grup: "Alkol ve Hepatotoksik Ajanlar", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Ağır karaciğer hasarı riski." }
      ],
      kontrendikasyonlar: ["Karaciğer yetmezliğine yol açan karaciğer hastalığı.", "Şiddetli böbrek yetmezliği (CrCl <30 ml/dk).", "MAOİ'ler ve güçlü CYP1A2 inhibitörleri ile birlikte kullanım.", "Kontrolsüz hipertansiyon."],
      hemsirelikBakimi: [
        { baslik: "Gastro-Rezistan Kapsül Bütünlüğü", detay: "Kapsüller açılmamalı, ezilmemeli veya çiğnenmemelidir (enterik kaplama bozulursa mide iritasyonu ve ilaç yıkımı olur)." },
        { baslik: "Alkol ve Karaciğer Belirtileri Eğitimi", detay: "Alkol tüketiminden kaçınılması, sarılık, koyu idrar veya sağ üst kadran ağrısı gelişirse hekime başvurulması öğretilir." }
      ],
      hastaIzlemi: [
        { parametre: "Karaciğer Enzimleri (ALT/AST) ve Tansiyon", zamanlama: "Başlangıçta ve semptom/doz artışında", dikkatEdilecekler: "Sarılık, kaşıntı, ortostatik baş dönmesi." }
      ]
    }),
    brands: [
      {
        id: "cymbalta-duloksetin",
        ticariAd: "Cymbalta",
        ruhsatSahibi: "Lilly İlaç Ticaret Limited Şirketi",
        farmasotikFormOzet: "Gastro-rezistan sert kapsül (30 mg ve 60 mg)",
        farmasotikFormDetay: "Enterik kaplı mikropellet içeren 30 mg ve 60 mg sert kapsül.",
        mevcutBirimDozlar: [
          { etiket: "30 mg Gastro-Rezistan Kapsül", bilesim: "30 mg duloksetine eşdeğer duloksetin HCl", ambalaj: "28 kapsül blister" },
          { etiket: "60 mg Gastro-Rezistan Kapsül", bilesim: "60 mg duloksetine eşdeğer duloksetin HCl", ambalaj: "28 kapsül blister" }
        ],
        digerTicariIsimler: [
          { ad: "Duxet", firma: "Nobel İlaç", kayitId: null },
          { ad: "Duloxx", firma: "Abdi İbrahim", kayitId: null },
          { ad: "Nexetin", firma: "ilgili ruhsat", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "mirtazapin",
      etkenMadde: "Mirtazapin",
      enName: "Mirtazapine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Noradrenerjik ve Spesifik Serotonerjik Antidepresanlar (NaSSA)",
      atc: {
        kod: "N06AX11",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX11 — Mirtazapin"],
        whoDdd: "30 mg (Oral)"
      },
      dailyMedQuery: "mirtazapine",
      pubmedQuery: "mirtazapine weight gain sedation agranulocytosis monitoring",
      pubmedTitle: "Mirtazapine Sedation, Metabolic Effects and Hematologic Safety",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Epizodlar (Yetişkin)", kubBilgisi: "KÜB'de etkili günlük doz 15–45 mg aralığındadır; genellikle gece yatmadan önce tek doz 15 mg veya 30 mg başlanır." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Özellikle uykusuzluk ve iştah kaybının eşlik ettiği depresyonlarda sıklıkla tercih edilir.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Presinaptik alfa-2 otoreseptör ve heteroreseptörlerini bloke ederek noradrenalin ve serotonin salımını artırır; 5-HT2, 5-HT3 ve H1 reseptörlerini antagonize eder.",
      farmakokinetikNotlar: ["H1 blokajına bağlı olarak düşük dozlarda (15 mg) sedasyon belirgindir; yüksek dozlarda noradrenerjik aktivasyon sedasyonu kısmen dengeleyebilir."],
      yayginYanEtkiler: [
        { sistem: "MSS / Metabolik", etkiler: "Belirgin uyku hali/sedasyon, iştah artışı, kilo alımı, ağız kuruluğu, baş dönmesi" }
      ],
      ciddiUyariListesi: [
        { baslik: "Agranülositoz / Kemik İliği Baskılanması (Nadir)", onem: "kritik", aciklama: "Ateş, boğaz ağrısı veya enfeksiyon belirtilerinde tam kan sayımı yapılmalıdır." },
        { baslik: "Belirgin Sedasyon ve Metabolik Artış", onem: "yuksek", aciklama: "Yaşlılarda düşme riski ve uzun dönemde kilo/lipid artışı." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Serotonin sendromu (en az 14 gün ara)." },
        { grup: "Alkol, Benzodiazepinler ve SSS Depresanları", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Aditif sedasyon ve psikomotor bozulma." }
      ],
      kontrendikasyonlar: ["Mirtazapine aşırı duyarlılık.", "MAOİ'lerle eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Yatmadan Önce Uygulama", detay: "Güçlü sedatif etki nedeniyle gece yatmadan önce uygulanır; gece kalkışlarda düşme önlemleri alınır." },
        { baslik: "Soltab (Ağızda Çözünür) Form Kullanımı", detay: "Tablet kuru elle blisterden çıkarılıp dil üzerine konur, hızla çözünür; kırılmamalıdır." }
      ],
      hastaIzlemi: [
        { parametre: "Kilo, İştah ve Enfeksiyon Belirtileri", zamanlama: "Düzenli izlemde; ateş/boğaz ağrısı gelişirse acil CBC", dikkatEdilecekler: "Aşırı kilo artışı, gündüz sedasyonu, lökopeni bulguları." }
      ]
    }),
    brands: [
      {
        id: "remeron-mirtazapin",
        ticariAd: "Remeron",
        ruhsatSahibi: "Organon Turkey İlaçları Limited Şirketi",
        farmasotikFormOzet: "Film tablet ve Soltab ağızda dağılan tablet (15 mg, 30 mg)",
        farmasotikFormDetay: "15 mg ve 30 mg dozlarında film kaplı ve ağızda dağılan (Soltab) tablet formları.",
        mevcutBirimDozlar: [
          { etiket: "15 mg / 30 mg Film & Soltab Tablet", bilesim: "15 mg veya 30 mg mirtazapin", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: [
          { ad: "Redepra", firma: "ilgili ruhsat", kayitId: null },
          { ad: "Zestat", firma: "ilgili ruhsat", kayitId: null },
          { ad: "Mirtel", firma: "ilgili ruhsat", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "trazodon",
      etkenMadde: "Trazodon (Trazodon hidroklorür)",
      enName: "Trazodone",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Serotonin Antagonisti ve Geri Alım İnhibitörü (SARI)",
      atc: {
        kod: "N06AX05",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX05 — Trazodon"],
        whoDdd: "300 mg (0.3 g, Oral)"
      },
      dailyMedQuery: "trazodone",
      pubmedQuery: "trazodone priapism orthostatic hypotension QT monitoring",
      pubmedTitle: "Trazodone Priapism, Orthostasis and Clinical Monitoring",
      kubPozolojiOzeti: [
        { durum: "Depresif Bozukluklar (Yetişkin)", kubBilgisi: "KÜB'de başlangıç genellikle gece 150 mg (bölünmüş veya tek doz); ayaktan hastalarda maks. 300 mg/gün (yatan hastalarda klinik takip ile daha yüksek)." }
      ],
      kullanimAlanlari: [
        { ad: "Depresif Bozukluklar", aciklama: "Anksiyete ve uyku bozukluğunun eşlik ettiği veya etmediği depresyon tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "5-HT2A/2C reseptör antagonisti ve zayıf serotonin geri alım inhibitörüdür; H1 ve alfa-1 adrenerjik blokaj nedeniyle belirgin sedasyon sağlar.",
      farmakokinetikNotlar: ["Yemekten hemen sonra alınması ortostatik hipotansiyon ve baş dönmesi pikini azaltır."],
      yayginYanEtkiler: [
        { sistem: "MSS / KVS", etkiler: "Somnolans, baş dönmesi, ortostatik hipotansiyon, ağız kuruluğu, bulanık görme" }
      ],
      ciddiUyariListesi: [
        { baslik: "Priapizm (Acil Ürolojik Durum)", onem: "kritik", aciklama: "Alfa-1 blokajına bağlı ağrılı ve uzamış ereksiyon gelişebilir; 4 saati aşan durumlarda acil müdahale gerektirir." },
        { baslik: "Ortostatik Hipotansiyon ve QT Uzaması", onem: "yuksek", aciklama: "Özellikle yaşlılarda senkop ve düşme riski; kardiyak aritmisi olanlarda dikkat." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, Ritonavir) & MAOİ'ler", siddet: "Yüksek / Kaçınılmalı", mekanizmaVeEtki: "Trazodon düzeyinde artış, hipotansiyon ve serotonin sendromu riski." },
        { grup: "Antihipertansifler ve SSS Depresanları", siddet: "Orta-Yüksek", mekanizmaVeEtki: "Belirgin hipotansiyon ve aşırı sedasyon." }
      ],
      kontrendikasyonlar: ["Trazodona aşırı duyarlılık.", "Alkol veya hipnotiklerle akut zehirlenme, akut miyokard enfarktüsü (KÜB)."],
      hemsirelikBakimi: [
        { baslik: "Yemek Sonrası Uygulama ve Düşme Önlemi", detay: "Ortostatik hipotansiyonu azaltmak için hafif bir öğün sonrası gece uygulanır; hastaya yataktan yavaş kalkması öğretilir." },
        { baslik: "Priapizm Bilgilendirmesi", detay: "Erkek hastalara uzamış veya ağrılı ereksiyon halinde derhal acil servise başvurmaları gerektiği anlatılır." }
      ],
      hastaIzlemi: [
        { parametre: "Ortostatik Kan Basıncı ve Sedasyon", zamanlama: "İlk haftalarda ve doz artışında", dikkatEdilecekler: "Baş dönmesi, senkop, gündüz uyku hali." }
      ]
    }),
    brands: [
      {
        id: "desyrel-trazodon",
        ticariAd: "Desyrel",
        ruhsatSahibi: "Angelini İlaç San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Tablet (50, 100 mg) ve Uzatılmış Salımlı XL Tablet (150 mg)",
        farmasotikFormDetay: "Çentikli tablet ve uzatılmış salımlı form seçenekleri mevcuttur.",
        mevcutBirimDozlar: [
          { etiket: "50 mg / 100 mg Tablet", bilesim: "50 mg veya 100 mg trazodon HCl", ambalaj: "Blister ambalaj" },
          { etiket: "150 mg XL Uzatılmış Salımlı Tablet", bilesim: "150 mg trazodon HCl", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: [{ ad: "Trittico (yurt dışı / eşdeğer referansları TİTCK'ten teyit edilmeli)", firma: "Angelini", kayitId: null }]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "bupropion",
      etkenMadde: "Bupropion (Bupropion hidroklorür)",
      enName: "Bupropion",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Noradrenalin-Dopamin Geri Alım İnhibitörü (NDRI)",
      atc: {
        kod: "N06AX12",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX12 — Bupropion"],
        whoDdd: "300 mg (0.3 g, Oral)"
      },
      dailyMedQuery: "bupropion",
      pubmedQuery: "bupropion seizure risk bulimia contraindication nursing monitoring",
      pubmedTitle: "Bupropion Seizure Threshold, Hypertension and Nursing Safety",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de XL formu için başlangıç ve olağan doz sabahları günde tek doz 150 mg; gerekirse günde 1 kez 300 mg." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Yetişkinlerde depresyon tedavisi (cinsel yan etki ve sedasyon riski düşüktür).", dogrulandi: true },
        { ad: "Nikotin Bağımlılığı (Formülasyona Göre)", aciklama: "Sigara bırakma tedavisinde yardımcı (ilgili form/endikasyon kapsamında).", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Noradrenalin ve dopamin geri alımını zayıf-orta düzeyde inhibe eder; serotonin üzerinde belirgin etkisi yoktur.",
      farmakokinetikNotlar: ["CYP2B6 ile metabolize olur ve güçlü CYP2D6 inhibitörüdür.", "Doza bağımlı olarak nöbet eşiğini düşürür."],
      yayginYanEtkiler: [
        { sistem: "MSS / Otonomik", etkiler: "Uykusuzluk, ağız kuruluğu, baş ağrısı, tremor, ajitasyon, kilo kaybı" }
      ],
      ciddiUyariListesi: [
        { baslik: "Doza Bağımlı Nöbet Riski", onem: "kritik", aciklama: "Yüksek dozlarda, kafa travması öyküsünde, ani alkol/benzodiazepin kesilmesinde ve yeme bozukluklarında (bulimia/anoreksiya) nöbet riski belirgin artar." },
        { baslik: "Hipertansiyon ve Nöropsikiyatrik Değişiklikler", onem: "yuksek", aciklama: "Kan basıncında yükselme, mani aktivasyonu ve intihar düşüncesi riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Akut toksisite ve hipertansif kriz riski (14 gün ara)." },
        { grup: "Nöbet Eşiğini Düşüren İlaçlar (Antipsikotikler, TSA, Tramadol, Teofilin) & CYP2D6 Substratları", siddet: "Yüksek", mekanizmaVeEtki: "Nöbet riskinde artış ve CYP2D6 substrat düzeylerinde yükselme." }
      ],
      kontrendikasyonlar: [
        "Nöbet bozukluğu veya nöbet öyküsü.",
        "Mevcut veya geçmiş bulimia nervoza ya da anoreksiya nervoza tanısı.",
        "Alkol veya sedatiflerin ani kesilmesi durumu; ağır karaciğer sirozu; MSS tümörü.",
        "MAOİ'lerle eşzamanlı kullanım."
      ],
      hemsirelikBakimi: [
        { baslik: "Sabah Tek Doz ve Tablet Bütünlüğü", detay: "XL tabletler uykusuzluğu önlemek için sabah alınmalı, kesinlikle kırılmamalı/çiğnenmemelidir." },
        { baslik: "Boş Tablet Kabuğu Bilgilendirmesi", detay: "XL matriks kabuğunun dışkıda bütün halde görülebileceği, bunun ilacın emilmediği anlamına gelmediği hastaya açıklanır." }
      ],
      hastaIzlemi: [
        { parametre: "Kan Basıncı ve Nöbet Risk Taraması", zamanlama: "Başlangıçta ve doz artışında", dikkatEdilecekler: "Hipertansiyon, ani alkol kesilmesi, yeme bozukluğu öyküsü." }
      ]
    }),
    brands: [
      {
        id: "wellbutrin-xl-bupropion",
        ticariAd: "Wellbutrin XL",
        ruhsatSahibi: "GlaxoSmithKline İlaçları San. ve Tic. A.Ş.",
        farmasotikFormOzet: "Yavaş salımlı film kaplı tablet (150 mg ve 300 mg)",
        farmasotikFormDetay: "24 saat salımlı XL film kaplı tablet formu.",
        mevcutBirimDozlar: [
          { etiket: "150 mg XL Film Tablet", bilesim: "150 mg bupropion HCl", ambalaj: "30 tablet şişe/blister" },
          { etiket: "300 mg XL Film Tablet", bilesim: "300 mg bupropion HCl", ambalaj: "30 tablet şişe/blister" }
        ],
        digerTicariIsimler: [
          { ad: "Zyban", firma: "GSK (sigara bırakma endikasyonlu form)", kayitId: null },
          { ad: "Buprion", firma: "ilgili jenerik", kayitId: null }
        ]
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "vortioksetin",
      etkenMadde: "Vortioksetin (Vortioksetin hidrobromür)",
      enName: "Vortioxetine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Multimodal Serotonerjik Antidepresan",
      atc: {
        kod: "N06AX26",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX26 — Vortioksetin"],
        whoDdd: "10 mg (Oral)"
      },
      dailyMedQuery: "vortioxetine",
      pubmedQuery: "vortioxetine nausea cognitive depression monitoring",
      pubmedTitle: "Vortioxetine Multimodal Pharmacology and Safety Profile",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Epizodlar (Yetişkin)", kubBilgisi: "KÜB'de başlangıç ve olağan doz günde 1 kez 10 mg (65 yaş üstü için 5 mg başlangıç); bireysel yanıta göre 5–20 mg/gün aralığı." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Yetişkinlerde majör depresyon tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin taşıyıcı inhibisyonuna ek olarak 5-HT1A agonizması, 5-HT1B parsiyel agonizması ve 5-HT3, 5-HT1D, 5-HT7 antagonizması gösterir.",
      farmakokinetikNotlar: ["Ortalama yarılanma ömrü ~66 saattir.", "Ağırlıklı olarak CYP2D6 üzerinden metabolize olur."],
      yayginYanEtkiler: [
        { sistem: "GİS", etkiler: "Bulantı (en sık; genellikle ilk 1–2 haftada geçici), kabızlık, kusma" },
        { sistem: "MSS / Diğer", etkiler: "Baş dönmesi, kaşıntı, anormal rüyalar" }
      ],
      ciddiUyariListesi: [
        { baslik: "Serotonin Sendromu ve İntihar Riski", onem: "kritik", aciklama: "Diğer serotonerjik ilaçlarla toksisite ve ≤24 yaş grubunda erken dönem intihar riski." },
        { baslik: "Hiponatremi / Anormal Kanama", onem: "yuksek", aciklama: "Serotonerjik trombosit etkisi ve yaşlılarda SIADH riski." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler", siddet: "Kontrendike", mekanizmaVeEtki: "Serotonin sendromu (14 gün arındırma)." },
        { grup: "Güçlü CYP2D6 İnhibitörleri (Bupropion, Fluoksetin, Paroksetin)", siddet: "Önemli", mekanizmaVeEtki: "Vortioksetin maruziyetini 2 katına çıkarabilir; doz azaltımı değerlendirilir." }
      ],
      kontrendikasyonlar: ["Vortioksetine aşırı duyarlılık.", "Seçici olmayan veya selektif MAOİ'lerle eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Bulantı Yönetimi", detay: "İlk haftalardaki bulantı genellikle geçicidir; aç veya tok alınabilir ancak yemekle almak toleransı artırabilir." },
        { baslik: "Eşzamanlı Güçlü CYP2D6 İnhibitörü Kontrolü", detay: "Bupropion veya fluoksetin ile birlikte kullanımda yan etki artışı gözlenir." }
      ],
      hastaIzlemi: [
        { parametre: "GİS Toleransı ve İntihar Riski", zamanlama: "İlk 2–4 hafta", dikkatEdilecekler: "İnatçı bulantı/kusma, davranış değişikliği." }
      ]
    }),
    brands: [
      {
        id: "brintellix-vortioksetin",
        ticariAd: "Brintellix",
        ruhsatSahibi: "Lundbeck İlaç Tic. Ltd. Şti.",
        farmasotikFormOzet: "Film kaplı tablet (5, 10, 20 mg)",
        farmasotikFormDetay: "5 mg, 10 mg ve 20 mg film kaplı tablet formları.",
        mevcutBirimDozlar: [
          { etiket: "5 mg / 10 mg / 20 mg Film Tablet", bilesim: "5, 10 veya 20 mg vortioksetine eşdeğer vortioksetin HBr", ambalaj: "28 tablet blister" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "agomelatin",
      etkenMadde: "Agomelatin",
      enName: "Agomelatine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Melatoninerjik Agonist (MT1/MT2) ve 5-HT2C Antagonisti",
      atc: {
        kod: "N06AX22",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AX — Diğer", "N06AX22 — Agomelatin"],
        whoDdd: "25 mg (Oral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Agomelatin ABD'de FDA ruhsatlı değildir; bu nedenle DailyMed yerine TİTCK KÜB/KT, EMA ve PubMed verileri esas alınmıştır.",
      pubmedQuery: "agomelatine hepatotoxicity liver function test monitoring",
      pubmedTitle: "Agomelatine Hepatotoxicity and Mandatory LFT Monitoring",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Epizodlar (Yetişkin)", kubBilgisi: "KÜB'de yatmadan önce günde 1 kez 25 mg; 2 hafta sonra yeterli yanıt alınamazsa yatmadan önce 50 mg'a çıkarılabilir." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Epizodlar", aciklama: "Yetişkinlerde majör depresyon tedavisi.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "MT1 ve MT2 melatonin reseptör agonisti ve 5-HT2C serotonin reseptör antagonistidir; sirkadiyen ritmi düzenler ve prefrontal kortekste noradrenalin/dopamin salımını artırır.",
      farmakokinetikNotlar: ["Ağırlıklı olarak CYP1A2 ile metabolize olur.", "Karaciğer transaminaz yükselmesi riski nedeniyle zorunlu LFT izlem protokolüne tabidir."],
      yayginYanEtkiler: [
        { sistem: "MSS / GİS", etkiler: "Baş ağrısı, baş dönmesi, uyku hali, bulantı, karın ağrısı, sırt ağrısı" }
      ],
      ciddiUyariListesi: [
        { baslik: "Hepatotoksisite ve Zorunlu Karaciğer Fonksiyon Testi (KCFT) İzlemi", onem: "kritik", aciklama: "Tedavi başlangıcı ve sonrasında belirli haftalarda ALT/AST takibi zorunludur; transaminazlar normalin üst sınırının 3 katını aşarsa ilaç derhal kesilmelidir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Güçlü CYP1A2 İnhibitörleri (Fluvoksamin, Siprofloksasin)", siddet: "Kontrendike", mekanizmaVeEtki: "Agomelatin maruziyetini onlarca kat artırarak ağır hepatotoksisite riski doğurur." }
      ],
      kontrendikasyonlar: [
        "Karaciğer yetmezliği (siroz veya aktif karaciğer hastalığı) ya da başlangıç transaminazlarının normalin üst sınırının 3 katından yüksek olması.",
        "Güçlü CYP1A2 inhibitörleri (fluvoksamin, siprofloksasin) ile eşzamanlı kullanım."
      ],
      hemsirelikBakimi: [
        { baslik: "Zorunlu Kan Tetkiki Takibi", detay: "KÜB uyarınca tedavi öncesi ve 3., 6., 12. ve 24. haftalarda (ve doz artışında) KCFT sonuçlarının kontrol edildiği doğrulanmalıdır." },
        { baslik: "Yatmadan Önce Uygulama", detay: "Sirkadiyen etki nedeniyle akşam yatmadan hemen önce uygulanır." }
      ],
      hastaIzlemi: [
        { parametre: "ALT / AST (Karaciğer Fonksiyon Testleri)", zamanlama: "Başlangıç, 3., 6., 12., 24. haftalar ve doz 50 mg'a çıkarıldığında", dikkatEdilecekler: "ALT/AST >3x ULN, koyu idrar, sklerada sarılık, açıklanamayan yorgunluk." }
      ]
    }),
    brands: [
      {
        id: "valdoxan-agomelatin",
        ticariAd: "Valdoxan",
        ruhsatSahibi: "Servier İlaç ve Araştırma A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (25 mg)",
        farmasotikFormDetay: "25 mg agomelatin içeren film kaplı tablet.",
        mevcutBirimDozlar: [{ etiket: "25 mg Film Kaplı Tablet", bilesim: "25 mg agomelatin", ambalaj: "28 tablet blister" }],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "klomipramin",
      etkenMadde: "Klomipramin (Klomipramin hidroklorür)",
      enName: "Clomipramine",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Trisiklik Antidepresanlar (TSA)",
      atc: {
        kod: "N06AA04",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri", "N06AA04 — Klomipramin"],
        whoDdd: "100 mg (0.1 g, Oral / Parenteral)"
      },
      dailyMedQuery: "clomipramine",
      pubmedQuery: "clomipramine OCD anticholinergic cardiotoxicity overdose monitoring",
      pubmedTitle: "Clomipramine Efficacy in OCD and Cardiovascular/Anticholinergic Safety",
      kubPozolojiOzeti: [
        { durum: "OKB, Depresyon, Fobiler, Panik (Yetişkin)", kubBilgisi: "KÜB'de genellikle 25 mg ile başlanır ve kademeli olarak 100–150 mg/gün düzeyine (ağır olgularda maks. 250 mg/gün) titre edilir." }
      ],
      kullanimAlanlari: [
        { ad: "Obsesif-Kompulsif Bozukluk (OKB)", aciklama: "OKB tedavisinde güçlü etkinlik gösteren klasik TSA.", dogrulandi: true },
        { ad: "Depresyon, Panik Bozukluk ve Kronik Ağrı / Katapleksi", aciklama: "KÜB kapsamındaki ek endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin ve noradrenalin geri alımını güçlü biçimde inhibe eder (TSA'lar arasında en serotonerjik ajandır); muskarinik, H1 ve alfa-1 reseptörlerini bloke eder.",
      farmakokinetikNotlar: ["Aktif metaboliti desmetilklomipramin güçlü noradrenalin geri alım inhibitörüdür."],
      yayginYanEtkiler: [
        { sistem: "Antikolinerjik", etkiler: "Ağız kuruluğu, kabızlık, bulanık görme, idrar yapmada güçlük, terleme" },
        { sistem: "MSS / KVS", etkiler: "Sedasyon, kilo alımı, ortostatik hipotansiyon, tremor" }
      ],
      ciddiUyariListesi: [
        { baslik: "Kardiyotoksisite ve Doz Aşımı Riski", onem: "kritik", aciklama: "QRS/QTc uzaması ve fatal aritmiler gelişebilir; intihar riski yüksek hastalara küçük ambalajlar halinde reçetelenmelidir." },
        { baslik: "Nöbet Eşiği Düşmesi ve Serotonin Sendromu", onem: "kritik", aciklama: "Yüksek dozlarda nöbet riski artar; serotonerjik ajanlarla serotonin sendromu gelişebilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler ve Antiaritmikler (Kinidin vb.)", siddet: "Kontrendike", mekanizmaVeEtki: "Hipertansif kriz, serotonin sendromu ve kardiyak iletim bloğu." },
        { grup: "SSRI'lar (özellikle Fluoksetin/Fluvoksamin) ve Antikolinerjikler", siddet: "Ciddi Etkileşim", mekanizmaVeEtki: "Klomipramin toksisitesi ve antikolinerjik deliryum riski." }
      ],
      kontrendikasyonlar: ["Trisiklik antidepresanlara aşırı duyarlılık.", "Yakın tarihli miyokard enfarktüsü, konjenital uzun QT sendromu.", "MAOİ'lerle eşzamanlı kullanım."],
      hemsirelikBakimi: [
        { baslik: "Antikolinerjik ve Ortostatik Önlemler", detay: "Kabızlık için lif/sıvı desteği, yaşlılarda idrar retansiyonu kontrolü ve yataktan yavaş kalkma eğitimi verilir." },
        { baslik: "EKG ve Güvenlik Gözlemi", detay: "İntihar riski yüksek hastalarda doz aşımı potansiyeli nedeniyle ilaç güvenliği sağlanır." }
      ],
      hastaIzlemi: [
        { parametre: "EKG (QRS/QTc), Kan Basıncı ve Barsak/Mesane Fonksiyonu", zamanlama: "Başlangıçta, yüksek dozlarda ve yaşlılarda", dikkatEdilecekler: "Taşikardi, senkop, iletim gecikmesi, paralitik ileus/üriner retansiyon." }
      ]
    }),
    brands: [
      {
        id: "anafranil-klomipramin",
        ticariAd: "Anafranil",
        ruhsatSahibi: "Teofarma İstanbul Tıbbi Maddeler Tic. Ltd. Şti.",
        farmasotikFormOzet: "Kaplı tablet (10, 25 mg) ve SR uzatılmış salımlı tablet (75 mg)",
        farmasotikFormDetay: "10 mg, 25 mg kaplı tablet ve 75 mg SR bölünebilir uzatılmış salımlı tablet formları.",
        mevcutBirimDozlar: [
          { etiket: "10 mg / 25 mg Kaplı Tablet", bilesim: "10 mg veya 25 mg klomipramin HCl", ambalaj: "Blister ambalaj" },
          { etiket: "75 mg SR Tablet", bilesim: "75 mg klomipramin HCl (uzatılmış salım)", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "amitriptilin",
      etkenMadde: "Amitriptilin (Amitriptilin hidroklorür)",
      enName: "Amitriptyline",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Trisiklik Antidepresanlar (TSA)",
      atc: {
        kod: "N06AA09",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri", "N06AA09 — Amitriptilin"],
        whoDdd: "75 mg (Oral / Parenteral)"
      },
      dailyMedQuery: "amitriptyline",
      pubmedQuery: "amitriptyline anticholinergic burden elderly ECG monitoring",
      pubmedTitle: "Amitriptyline Anticholinergic Burden and Cardiac Safety",
      kubPozolojiOzeti: [
        { durum: "Majör Depresif Bozukluk (Yetişkin)", kubBilgisi: "KÜB'de başlangıç genellikle gece 25–50 mg; ayaktan hastalarda 150 mg/gün (nöropatik ağrı/migrende daha düşük 10–75 mg dozlar kayıtlıdır)." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresyon tedavisi.", dogrulandi: true },
        { ad: "Nöropatik Ağrı ve Kronik Gerilim Tipi Baş Ağrısı / Migren Profilaksisi", aciklama: "Düşük dozlarda sık kullanılan ek endikasyonlar.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Serotonin ve noradrenalin geri alımını inhibe eder; belirgin antikolinerjik, antihistaminik ve alfa-1 adrenolitik etkilere sahiptir.",
      farmakokinetikNotlar: ["Aktif metaboliti nortriptiline dönüşür; yaşlılarda yüksek antikolinerjik yük nedeniyle Beers kriterlerine göre dikkat gerektirir."],
      yayginYanEtkiler: [
        { sistem: "Antikolinerjik / MSS", etkiler: "Ağız kuruluğu, yoğun sedasyon, kabızlık, kilo artışı, bulanık görme, baş dönmesi" }
      ],
      ciddiUyariListesi: [
        { baslik: "Yüksek Doz Aşımı Fatalitesi ve Kardiyak İletim Bloğu", onem: "kritik", aciklama: "Aşırı dozda QRS genişlemesi, ventriküler aritmi, nöbet ve koma hızlı gelişebilir." },
        { baslik: "Yaşlılarda Deliryum ve Düşme Riski", onem: "yuksek", aciklama: "Güçlü antikolinerjik etki nedeniyle yaşlı hastalarda konfüzyon ve ortostatik düşmeler sıktır." }
      ],
      ilacEtkilesimleri: [
        { grup: "MAOİ'ler ve Sisaprid / Antiaritmikler", siddet: "Kontrendike", mekanizmaVeEtki: "Ağır serotonin toksisitesi ve kardiyak aritmi." },
        { grup: "Diğer Antikolinerjikler ve Alkol", siddet: "Yüksek", mekanizmaVeEtki: "Deliryum, paralitik ileus ve aşırı SSS depresyonu." }
      ],
      kontrendikasyonlar: ["Yakın tarihli miyokard enfarktüsü, her dereceden kalp bloğu veya koroner arter yetmezliği.", "MAOİ'lerle eşzamanlı kullanım.", "Şiddetli karaciğer hastalığı."],
      hemsirelikBakimi: [
        { baslik: "Gece Uygulaması ve Ağız Bakımı", detay: "Sedasyonu değerlendirmek amacıyla genellikle yatmadan önce uygulanır; ağız kuruluğu için hijyen ve şekersiz sakız/su önerilir." },
        { baslik: "Göz Tansiyonu ve Prostat Sorgulaması", detay: "Dar açılı glokom ve prostat hipertrofisi olan hastalarda kontrendikasyon/kötüleşme açısından hekim bilgilendirilir." }
      ],
      hastaIzlemi: [
        { parametre: "EKG, Kan Basıncı ve Bilişsel Durum", zamanlama: "Başlangıçta (özellikle >40 yaş) ve doz artışında", dikkatEdilecekler: "QRS/QTc uzaması, ortostatik hipotansiyon, deliryum." }
      ]
    }),
    brands: [
      {
        id: "laroxyl-amitriptilin",
        ticariAd: "Laroxyl",
        ruhsatSahibi: "DEVA Holding A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (10 mg ve 25 mg)",
        farmasotikFormDetay: "10 mg ve 25 mg amitriptilin HCl içeren film kaplı tablet formları.",
        mevcutBirimDozlar: [
          { etiket: "10 mg / 25 mg Film Kaplı Tablet", bilesim: "10 mg veya 25 mg amitriptilin HCl", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: []
      }
    ]
  },
  {
    profile: createSubstanceProfile({
      etkenMaddeId: "moklobemid",
      etkenMadde: "Moklobemid",
      enName: "Moclobemide",
      kategoriId: "antidepresanlar",
      farmakolojikGrup: "Antidepresanlar",
      altIlacGrubu: "Geri Dönüşümlü Monoamin Oksidaz-A İnhibitörü (RIMA / MAOİ-A)",
      atc: {
        kod: "N06AG02",
        hiyerarsi: ["N — Sinir Sistemi", "N06 — Psikoanaleptikler", "N06A — Antidepresanlar", "N06AG — Monoamin Oksidaz-A İnhibitörleri", "N06AG02 — Moklobemid"],
        whoDdd: "300 mg (0.3 g, Oral)"
      },
      dailyMedQuery: null,
      noFdaNote: "Moklobemid ABD'de FDA ruhsatlı değildir; bu nedenle TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
      pubmedQuery: "moclobemide RIMA serotonin syndrome tyramine safety",
      pubmedTitle: "Moclobemide Reversible MAO-A Inhibition and Drug Interactions",
      kubPozolojiOzeti: [
        { durum: "Majör Depresyon ve Sosyal Fobi (Yetişkin)", kubBilgisi: "KÜB'de genellikle bölünmüş dozlarda günde 300 mg başlangıç (yemeklerden sonra); 150–600 mg/gün aralığı." }
      ],
      kullanimAlanlari: [
        { ad: "Majör Depresif Bozukluk", aciklama: "Yetişkinlerde depresif sendromların tedavisi.", dogrulandi: true },
        { ad: "Sosyal Fobi (Sosyal Anksiyete Bozukluğu)", aciklama: "KÜB onaylı endikasyon.", dogrulandi: true }
      ],
      etkiMekanizmasiOzet: "Monoamin oksidaz-A enzimini seçici ve geri dönüşümlü olarak inhibe ederek serotonin, noradrenalin ve dopamin yıkımını azaltır.",
      farmakokinetikNotlar: ["Geri dönüşümlü olduğu için klasik geri dönüşümsüz MAOİ'lere göre tiramin kaynaklı 'peynir reaksiyonu' riski düşüktür; ancak aşırı tiraminden yine de kaçınılır."],
      yayginYanEtkiler: [
        { sistem: "MSS / GİS", etkiler: "Uyku bozukluğu, baş dönmesi, baş ağrısı, ağız kuruluğu, bulantı, ajitasyon" }
      ],
      ciddiUyariListesi: [
        { baslik: "Serotonin Sendromu ve Hipertansif Kriz Riski", onem: "kritik", aciklama: "SSRI, SNRI, klomipramin, petidin, tramadol ve dekstrometorfan ile birlikte kullanımı yaşamı tehdit eden serotonin sendromuna yol açabilir." }
      ],
      ilacEtkilesimleri: [
        { grup: "Selejilin, SSRI/SNRI, Klomipramin, Petidin, Tramadol, Triptanlar", siddet: "Kontrendike", mekanizmaVeEtki: "Ölümcül olabilen serotonin sendromu riski." },
        { grup: "Simetidin ve Sempatomimetikler (Efedrin, Psödoefedrin)", siddet: "Yüksek", mekanizmaVeEtki: "Simetidin moklobemid metabolizmasını yarıya indirir; sempatomimetikler kan basıncını yükseltebilir." }
      ],
      kontrendikasyonlar: [
        "Akut konfüzyonel durumlar.",
        "Selejilin, serotonerjik antidepresanlar (SSRI/SNRI/klomipramin), petidin, tramadol ve bupropion ile eşzamanlı kullanım.",
        "Feokromositoma (sempatomimetik risk nedeniyle KÜB uyarısı)."
      ],
      hemsirelikBakimi: [
        { baslik: "Yemeklerden Hemen Sonra Uygulama", detay: "Tiramin duyarlılığı ve GİS rahatsızlığını en aza indirmek için yemek sonrası alınır; uykusuzluğu önlemek için son doz akşam geç saate bırakılmaz." },
        { baslik: "Reçetesiz Soğuk Algınlığı İlacı Uyarısı", detay: "Psödoefedrin/dekstrometorfan içeren grip ilaçlarının kullanılmaması gerektiği hastaya öğretilir." }
      ],
      hastaIzlemi: [
        { parametre: "Kan Basıncı ve İlaç Geçiş Arındırması", zamanlama: "Antidepresan değişimlerinde ve hipertansiflerde", dikkatEdilecekler: "Baş ağrısı, ateş, terleme, ani tansiyon yükselmesi." }
      ]
    }),
    brands: [
      {
        id: "aurorix-moklobemid",
        ticariAd: "Aurorix",
        ruhsatSahibi: "DEVA Holding A.Ş.",
        farmasotikFormOzet: "Film kaplı tablet (150 mg ve 300 mg)",
        farmasotikFormDetay: "150 mg ve 300 mg moklobemid içeren film kaplı tabletler.",
        mevcutBirimDozlar: [
          { etiket: "150 mg / 300 mg Film Tablet", bilesim: "150 mg veya 300 mg moklobemid", ambalaj: "Blister ambalaj" }
        ],
        digerTicariIsimler: [{ ad: "Lobem", firma: "ilgili jenerik", kayitId: null }]
      }
    ]
  }
];

function getAntidepresanRecords() {
  const records = [];
  for (const item of SUBSTANCES) {
    for (const brand of item.brands) {
      records.push(buildBrandRecord(item.profile, brand));
    }
  }
  return records;
}

module.exports = { getAntidepresanRecords };
