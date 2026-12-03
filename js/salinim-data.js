// Kontrollü ilaç salınım sistemleri — sayfa verisi.
// Örnek ilaç id'leri data/ilaclar.json kayıtlarına bağlanır (ilac.html?id=...).
// Kaynaklar: ürün etiketleri (FDA/DailyMed), TİTCK KÜB/KT kayıtları ve hakemli yayınlar.
window.SALINIM_SISTEMLERI = [
  {
    id: "xr",
    ad: "XR Sistemi",
    kisaltma: "XR / XL / ER",
    acilim: "Extended Release — Uzatılmış Salım",
    ozet: "Etken madde saatlere yayılarak salınır; çoğu zaman günde 1 doz yeterlidir.",
    nedir:
      "İlacın etken maddesi bir anda değil, uzun bir süreye yayılarak kana geçecek şekilde tasarlanır. XR, XL ve ER aynı fikre verilen üretici kısaltmalarıdır.",
    nasil:
      "Tablet veya kapsül, salımı yavaşlatan bir yapı içerir. Üründen ürüne değişen üç yaygın yol vardır: (1) Matriks tablet: su ile temas edince etken maddenin çevresinde jel benzeri bir tabaka oluşur; ilaç bu tabakadan yavaş yavaş yayılır ve tabaka da yavaş aşınır. (2) Pelet/mikropelet kapsül: küçük taneciklerin kaplama zarı salımı kontrol eder (örn. Efexor XR). (3) Ozmotik pompa tablet (OROS; ayrı karta bakın). Hangi teknolojinin kullanıldığı ürünün KÜB'ünde yazar.",
    saglar: [
      "Kandaki ilaç düzeyindeki iniş çıkışlar azalır",
      "Genellikle günde tek doz yeterli olur, doz atlama riski azalır",
      "Bazı ilaçlarda ani doruk düzeyine bağlı yan etkiler hafifleyebilir"
    ],
    dikkat: [
      "Bütün yutulur; ezilmez, çiğnenmez, bölünmez (ürün özellikle bölünebilir demiyorsa)",
      "Ezmek veya çiğnemek tüm dozu bir anda salabilir ve doz aşımı etkisi yaratabilir",
      "Hızlı etkili formdan XR forma (veya tersine) geçiş hekim kararıyla yapılır",
      "Ketiapin gibi etken maddelerin XR formları farklı ticari isimlerle de bulunur; muadil için ilaç kartındaki listeye bakın"
    ],
    ornekler: [
      { ad: "Efexor XR", id: "efexor-xr-venlafaksin" },
      { ad: "Seroquel (XR formu)", id: "seroquel-ketiapin" },
      { ad: "Wellbutrin XL", id: "wellbutrin-xl-bupropion" },
      { ad: "Desyrel (XL formu)", id: "desyrel-trazodon" },
      { ad: "Circadin", id: "circadin-melatonin" },
      { ad: "Guago", id: "guago-guanfasin" },
      { ad: "Arislow ER", id: "arislow-guanfasin" },
      { ad: "Reminyl", id: "reminyl-galantamin" }
    ],
    kaynaklar: [
      { t: "Efexor XR etiketi (Pfizer)", u: "https://labeling.pfizer.com/ShowLabeling.aspx?id=100" },
      { t: "HPMC matriks tablet ile ketiapin salımı (PMC)", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11545565/" },
      { t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }
    ]
  },
  {
    id: "sr",
    ad: "SR Sistemi",
    kisaltma: "SR",
    acilim: "Sustained Release — Sürekli (Yavaş) Salım",
    ozet: "Etken madde uzun süre boyunca sürekli ve yavaş bırakılır.",
    nedir:
      "SR, etken maddenin uzun bir süre boyunca sürekli ve yavaş salınmasını hedefleyen tabletler için kullanılan kısaltmadır. Pratikte XR ile çok benzerdir; ayrım üreticiye göre değişir.",
    nasil:
      "Tablet, salımı yavaşlatan bir yapı (genellikle matriks) ile üretilir ve ilaç saatler içinde kademeli olarak bırakılır. Bazı SR tabletler bölünebilir olarak tasarlanır; bu, ürüne özgüdür ve KÜB/KT'de yazar.",
    saglar: [
      "Daha seyrek doz (günde 1–2 kez)",
      "Daha dengeli kan düzeyi",
      "Doz ayarında bölünebilir SR tabletlerle esneklik"
    ],
    dikkat: [
      "Çiğnenmez ve ezilmez",
      "Bölünüp bölünemeyeceği ürüne bağlıdır; KT'ye bakılmadan bölünmez",
      "Kullanım saati ve doz hekim talimatına göre sabit tutulur"
    ],
    ornekler: [{ ad: "Anafranil (SR tablet)", id: "anafranil-klomipramin" }],
    kaynaklar: [{ t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }]
  },
  {
    id: "cr",
    ad: "CR Sistemi",
    kisaltma: "CR / Chrono",
    acilim: "Controlled Release — Kontrollü Salım",
    ozet: "Etken madde önceden belirlenmiş bir hızda salınır; kan düzeyi dengede tutulur.",
    nedir:
      "Salım hızı, ilacın kan düzeyini dar bir aralıkta tutmak için planlanarak tasarlanır. Antiepileptik ve duygudurum düzenleyici ilaçlarda (karbamazepin, valproat) sık görülür.",
    nasil:
      "Tablet, etken maddeyi bir anda değil zaman içinde bırakan değiştirilmiş salımlı bir yapı taşır (örn. Tegretol CR Divitab, Depakin Chrono). İlaç mideden bağırsağa ilerlerken planlanan hızla kana geçer; böylece alım sayısı azalır ve doz sonrası ani doruk düzeyi yumuşar.",
    saglar: [
      "Dalgalanma azaldığı için bazı ilaçlarda baş dönmesi, çift görme gibi doruk düzeyi yan etkileri azalabilir",
      "Günde 1–2 doz ile kullanım kolaylığı",
      "Kan düzeyi izlenen ilaçlarda daha öngörülebilir düzeyler"
    ],
    dikkat: [
      "Çiğnenmez ve ezilmez",
      "Bölünebilirlik ürüne göre değişir (KT'ye bakın)",
      "Hızlı etkili formdan geçişte doz ve kan düzeyi takibi hekim tarafından yapılır"
    ],
    ornekler: [
      { ad: "Tegretol CR", id: "tegretol-karbamazepin" },
      { ad: "Depakin Chrono", id: "depakin-valproik-asit" },
      { ad: "Convulex", id: "convulex-valproik-asit" }
    ],
    kaynaklar: [{ t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }]
  },
  {
    id: "pelet",
    ad: "Pelet / Retard / LA Sistemi",
    kisaltma: "Retard / LA / MR",
    acilim: "Modifiye (Çok Fazlı) Salım — Pelet / Boncuk Kapsül",
    ozet: "Kapsülün içindeki farklı boncuklar ilacı farklı zamanlarda bırakır.",
    nedir:
      "Kapsülde, etken maddeyi farklı hızlarda salan çok sayıda küçük pelet (boncuk) bulunur. Retard, LA (Long Acting) ve MR (Modified Release) üreticilerin bu tür ürünler için kullandığı adlardır.",
    nasil:
      "Ritalin LA'da dozun yarısı hemen salınan boncuklarda, yarısı enterik kaplı gecikmeli boncuklardadır (etiket). Medikinet Retard da hızlı ve yavaş salımlı peletleri yaklaşık yarı yarıya içerir. Efexor XR'da salım, boncukları saran kaplama zarından yayılma ile kontrol edilir ve pH'a bağlı değildir. Böylece sabah alınan tek doz, iki dalga halinde gün boyu etki verir.",
    saglar: [
      "Hızlı başlangıç ve ardından uzayan etki (iki fazlı profil)",
      "Okul veya iş saatinde ikinci doz gerekmez",
      "Yutma güçlüğünde bazı ürünlerde kapsül açılabilir"
    ],
    dikkat: [
      "Kapsül ve içindeki boncuklar çiğnenmez, ezilmez",
      "Yutma güçlüğünde kapsül açılıp yumuşak gıdaya (örn. elma püresi) serpilebilir; karışım çiğnenmeden hemen yutulur. Bu, ürüne özgüdür (Ritalin LA ve Efexor XR etiketlerinde belirtilir), KT'yi kontrol edin",
      "Uyku düzenini bozmamak için sabah alınması gereken ürünlerde saat kuralına uyulur"
    ],
    ornekler: [
      { ad: "Ritalin LA", id: "ritalin-metilfenidat" },
      { ad: "Medikinet Retard", id: "medikinet-metilfenidat" },
      { ad: "Efexor XR", id: "efexor-xr-venlafaksin" }
    ],
    kaynaklar: [
      { t: "Ritalin LA FDA etiketi", u: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2019/021284s016s029lbl.pdf" },
      { t: "Efexor XR etiketi (Pfizer)", u: "https://labeling.pfizer.com/ShowLabeling.aspx?id=100" },
      { t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }
    ]
  },
  {
    id: "oros",
    ad: "OROS Sistemi",
    kisaltma: "OROS",
    acilim: "Osmotic-controlled Release Oral delivery System — Ozmotik Pompa",
    ozet: "Tabletin içindeki küçük bir delikten, ozmotik basınçla sabit hızda salım yapılır.",
    nedir:
      "Sert, şekil değiştirmeyen bir tablettir. Dış kabuk yarı geçirgendir (yalnızca suyu geçirir) ve üzerinde lazerle açılmış küçük bir delik bulunur.",
    nasil:
      "Mide-bağırsakta su, kabuktan ozmozla içeri girer. İki katmanlı tablette alttaki 'itici' katman şişerek ilaç katmanını delikten dışarı iter. Concerta'da dış yüzeydeki ince ilaç tabakası hemen salınır, çekirdek ise saatler boyunca artan hızda ilaç verir. Salım hızı mide-bağırsaktaki asitlik veya hareketten büyük ölçüde bağımsızdır.",
    saglar: [
      "Günde tek doz ile gün boyu süren etki",
      "Salım hızı çevre koşullarından az etkilenir",
      "Dengeli kan düzeyi"
    ],
    dikkat: [
      "Kesinlikle ezilmez, çiğnenmez, bölünmez; delik veya kabuk bozulursa tüm doz bir anda salınabilir",
      "Boş tablet kabuğunun dışkıda görülmesi normaldir; ilaç salınmıştır",
      "Şekil değiştirmeyen sert yapı nedeniyle ciddi mide-bağırsak daralması olanlarda dikkat gerekir; hekime bildirin"
    ],
    ornekler: [
      { ad: "Concerta", id: "concerta-metilfenidat" },
      { ad: "Invega", id: "invega-paliperidon" }
    ],
    kaynaklar: [
      { t: "OROS / osmotik salım sistemleri (Wikipedia)", u: "https://en.wikipedia.org/wiki/Osmotic-controlled_release_oral_delivery_system" },
      { t: "Concerta prospektüsü (FDA arşivi)", u: "https://webarchive.library.unt.edu/eot2008/20081028112133/http:/www.fda.gov/MEDWATCH/safety/2006/Sep_PIs/Concerta_PI.pdf" },
      { t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }
    ]
  },
  {
    id: "depo",
    ad: "Depo Enjeksiyon Sistemi",
    kisaltma: "LAI / Depot",
    acilim: "Long-Acting Injectable — Uzun Etkili Enjeksiyon",
    ozet: "Kas içine yapılan tek enjeksiyon, ilacı haftalar boyunca yavaşça bırakır.",
    nedir:
      "İlaç kas içine enjekte edilir ve orada bir depo oluşturur; etken madde bu depodan haftalar boyunca kana geçer. Aylık ya da 3 aylık uygulanabilen ürünler vardır.",
    nasil:
      "Haloperidol dekanoatta etken madde yağda (susam yağı) çözünmüş uzun zincirli bir ester olarak verilir; etikete göre 'yavaş ve sürekli salım' olur, kan düzeyi yaklaşık 6. günde zirve yapar, yarı ömür yaklaşık 3 haftadır ve genellikle 4 haftada bir uygulanır. Paliperidon palmitat ise suda çok az çözünen nanokristal süspansiyondur; parçacıklar enjeksiyon yerinde yavaş çözündüğü için aylık (Xeplion) veya 3 aylık (Trevicta) uygulama mümkün olur. Zuklopentiksol ve flupentiksol depo ürünleri de benzer şekilde yağ bazlı depo mantığıyla çalışır.",
    saglar: [
      "Her gün ilaç almayı unutma sorununu ortadan kaldırır",
      "Kan düzeyi daha stabil olur",
      "Hekim/hemşire ilacın alındığını doğrudan görür"
    ],
    dikkat: [
      "Yalnızca sağlık personeli tarafından uygulanır",
      "Uygulandıktan sonra geri alınamaz; yan etki olursa etkisi haftalarca sürebilir",
      "Birçok depo üründe önce aynı ilacın oral formuyla tolerans denenir (ürüne göre KÜB'e bakın)",
      "Enjeksiyon yerinde ağrı, şişlik görülebilir"
    ],
    ornekler: [
      { ad: "Xeplion / Trevicta", id: "xeplion-paliperidon-palmitat" },
      { ad: "Norodol Decanoate", id: "norodol-haloperidol" },
      { ad: "Clopixol Depot", id: "clopixol-zuklopentiksol" },
      { ad: "Fluanxol Depot", id: "fluanxol-flupentiksol" }
    ],
    kaynaklar: [
      { t: "Haloperidol dekanoat etiketi (DailyMed)", u: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f9876b88-3caa-4c08-9a59-9b4a455e101d" },
      { t: "Paliperidon palmitat (Taylor & Francis)", u: "https://taylorandfrancis.com/knowledge/Medicine_and_healthcare/Pharmaceutical_medicine/Paliperidone_palmitate" },
      { t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }
    ]
  },
  {
    id: "flaster",
    ad: "Transdermal Flaster Sistemi",
    kisaltma: "TTS / Patch",
    acilim: "Transdermal Therapeutic System — Deriden Salım",
    ozet: "Cilde yapıştırılan flaster ilacı 24 saat boyunca deriden kana verir.",
    nedir:
      "İlaç ağızdan değil, cilt üzerinden alınır. Flaster, etken maddeyi sabit hızda ve gün boyu cilde bırakacak şekilde katmanlı yapılmıştır.",
    nasil:
      "Exelon flasteri dört katmanlıdır: dış koruyucu film, rivastigmini tutan akrilik matriks, cilde yapışmayı sağlayan silikon yapışkan ve kullanmadan önce çıkarılan koruyucu tabaka. Absorpsiyon yaklaşık yarım-bir saatlik gecikmeden sonra başlar, kan düzeyi saatler içinde yükselip günün geri kalanında yavaşça düşer. Ağızdan alınan forma göre dalgalanma daha azdır.",
    saglar: [
      "Günde tek uygulama; yutma güçlüğü olanlar için uygundur",
      "Mide-bağırsak yan etkileri (bulantı, kusma) oral forma göre daha az olabilir",
      "Dalgalanmasız kan düzeyi"
    ],
    dikkat: [
      "Her gün aynı saatte, yeni flasterle değiştirilir; eskisi çıkarılır",
      "Temiz, kuru, kılsız ve sağlam cilde (sırt, kol, göğüs) yapıştırılır; aynı bölge en az 14 gün tekrar kullanılmaz",
      "Unutulursa hemen yenisi yapıştırılır; iki flaster birden kullanılmaz",
      "Kullanılmış flaster ikiye katlanıp çocuk ve evcil hayvanlardan uzak atılır"
    ],
    ornekler: [{ ad: "Exelon Flaster", id: "exelon-rivastigmin" }],
    kaynaklar: [
      { t: "Exelon patch etiketi (DailyMed)", u: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5d7c4d41-2df4-42d4-9a3d-0a567519bf2d" },
      { t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }
    ]
  },
  {
    id: "enterik",
    ad: "Enterik Kaplı (DR) Sistem",
    kisaltma: "DR / EC / Gastro-rezistan",
    acilim: "Delayed Release — Gecikmeli Salım (Gastro-rezistan)",
    ozet: "Midenin asidinde çözünmeyen kaplama sayesinde ilaç bağırsağa ulaşınca salınır.",
    nedir:
      "Bu sistem salımı yavaşlatmaz, geciktirir. Asite dirençli kaplama midede sağlam kalır, ince bağırsağın daha nötr ortamında çözünür. Bu yüzden uzatılmış salımlı (XR) sistemle aynı şey değildir.",
    nasil:
      "Tablet veya mikropelet, mide asidine dayanıklı bir polimerle kaplanır. Kaplama bağırsakta çözülünce etken madde salınır. Cymbalta'da enterik kaplı mikropelet kapsül, Campral ve Depakin enterik tablet gibi ürünlerde enterik kaplı tablet kullanılır.",
    saglar: [
      "Asitte bozulan etken maddeyi mide asidinden korur",
      "Mide tahrişini azaltabilir",
      "Etki başlangıcı bağırsağa geçişe bağlı olarak gecikebilir"
    ],
    dikkat: [
      "Çiğnenmez, ezilmez; kapsül ürünler açılmadan bütün yutulur",
      "Etki başlangıcı normal tabletten daha geç olabilir; bu beklenen bir durumdur",
      "Alım şekli (yemekle/aç karnına) ürüne göre değişir, KT'ye bakın"
    ],
    ornekler: [
      { ad: "Cymbalta", id: "cymbalta-duloksetin" },
      { ad: "Campral", id: "campral-akamprosat" },
      { ad: "Depakin (enterik)", id: "depakin-valproik-asit" },
      { ad: "Convulex", id: "convulex-valproik-asit" }
    ],
    kaynaklar: [{ t: "TİTCK KÜB/KT", u: "https://www.titck.gov.tr/kubkt" }]
  }
];
