// Doğrudan file:// protokolü ile açıldığında CORS engelini aşmak için yedek veri yükleyicisi.
// Sunucu (http://) üzerinden çalışırken uygulama öncelikle data/ilaclar.json dosyasını okur.
window.__PSIKI_ILAC_FALLBACK__ = {
  "meta": {
    "projeAdi": "Psikiyatrik İlaçlar Dijital El Kitabı",
    "surum": "1.0.0",
    "sonGuncelleme": "2026-12-02",
    "toplamKayit": 73,
    "toplamEtkenMadde": 60,
    "kapsam": "Türkiye'de kullanılan psikiyatrik ilaçlar için TİTCK KÜB/KT, WHO ATC, PubMed ve DailyMed esaslı dijital başvuru kaynağı",
    "yasalUyari": "Bu platformdaki bilgiler yalnızca sağlık profesyonelleri için başvuru ve eğitim amaçlıdır. Doz ve endikasyon bilgileri tanı veya tedavi önerisi niteliği taşımaz; klinik kararlar ve reçeteleme yalnızca yetkili hekimin değerlendirmesi ve güncel resmi TİTCK KÜB/KT belgeleri doğrultusunda yapılmalıdır."
  },
  "kategoriler": [
    {
      "id": "antidepresanlar",
      "ad": "Antidepresanlar",
      "aciklama": "SSRI, SNRI, NaSSA, SARI, NDRI, multimodal, melatoninerjik, TSA ve MAOİ antidepresanlar"
    },
    {
      "id": "antipsikotikler",
      "ad": "Antipsikotikler",
      "aciklama": "Atipik (ikinci kuşak) ve tipik (birinci kuşak) oral ve uzun etkili depo antipsikotikler"
    },
    {
      "id": "anksiyolitikler",
      "ad": "Anksiyolitikler",
      "aciklama": "Benzodiazepinler, azapiron (buspiron), hidroksizin ve opipramol"
    },
    {
      "id": "duygudurum-duzenleyiciler",
      "ad": "Duygudurum Düzenleyiciler",
      "aciklama": "Lityum karbonat ve duygudurum düzenleyici antikonvülsan ajanlar"
    },
    {
      "id": "uyku-ilaclari",
      "ad": "Uyku İlaçları",
      "aciklama": "Melatonin, Z-ilaçları ve sedatif-hipnotik ajanlar"
    },
    {
      "id": "dehb-ilaclari",
      "ad": "DEHB İlaçları",
      "aciklama": "Psikostimülanlar (metilfenidat) ve non-stimülan DEHB ilaçları (atomoksetin, guanfasin)"
    },
    {
      "id": "diger-psikiyatrik-ilaclar",
      "ad": "Diğer Psikiyatrik İlaçlar",
      "aciklama": "Demans ilaçları, alkol/madde bağımlılığı tedavisi, antikolinerjik EPS ve uyanıklık ajanları"
    }
  ],
  "etkenMaddeGruplari": {
    "fluoksetin": {
      "etkenMaddeAd": "Fluoksetin (Fluoksetin hidroklorür)",
      "atcKodu": "N06AB03",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Depreks",
          "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
          "kayitId": "depreks-fluoksetin-20mg",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Prozac",
          "ruhsatSahibi": "Lilly İlaç Ticaret Ltd. Şti.",
          "kayitId": "prozac-fluoksetin-20mg",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Zedprex",
          "ruhsatSahibi": "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
          "kayitId": "zedprex-fluoksetin-20mg",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Fulsac",
          "ruhsatSahibi": "Biofarma İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Florak",
          "ruhsatSahibi": "Deva Holding (Güncel piyasa durumu TİTCK'ten teyit edilmeli)",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "sertralin": {
      "etkenMaddeAd": "Sertralin (Sertralin hidroklorür)",
      "atcKodu": "N06AB06",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Lustral",
          "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
          "kayitId": "lustral-sertralin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Selectra",
          "ruhsatSahibi": "Sanovel İlaç San. ve Tic. A.Ş.",
          "kayitId": "selectra-sertralin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Misol",
          "ruhsatSahibi": "Nobel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Seralin",
          "ruhsatSahibi": "Deva / ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Serdep",
          "ruhsatSahibi": "Biofarma",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "essitalopram": {
      "etkenMaddeAd": "Essitalopram (Essitalopram oksalat)",
      "atcKodu": "N06AB10",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Cipralex",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "cipralex-essitalopram",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Citoles",
          "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
          "kayitId": "citoles-essitalopram",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Secita",
          "ruhsatSahibi": "Nobel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Esmax",
          "ruhsatSahibi": "Ali Raif",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Anzyl",
          "ruhsatSahibi": "İlko",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Esram",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "sitalopram": {
      "etkenMaddeAd": "Sitalopram (Sitalopram hidrobromür)",
      "atcKodu": "N06AB04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Cipram",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "cipram-sitalopram",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Eslopram / diğer jenerikler",
          "ruhsatSahibi": "TİTCK güncel muadilleri",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "paroksetin": {
      "etkenMaddeAd": "Paroksetin (Paroksetin hidroklorür)",
      "atcKodu": "N06AB05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Paxera",
          "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
          "kayitId": "paxera-paroksetin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Paxil",
          "ruhsatSahibi": "GSK / ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Seroxat",
          "ruhsatSahibi": "GSK",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Xetanor",
          "ruhsatSahibi": "Actavis / Teva",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "fluvoksamin": {
      "etkenMaddeAd": "Fluvoksamin (Fluvoksamin maleat)",
      "atcKodu": "N06AB08",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Faverin",
          "ruhsatSahibi": "Abbott Laboratuarları İth. İhr. ve Tic. Ltd. Şti.",
          "kayitId": "faverin-fluvoksamin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "venlafaksin": {
      "etkenMaddeAd": "Venlafaksin (Venlafaksin hidroklorür)",
      "atcKodu": "N06AX16",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Efexor XR",
          "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
          "kayitId": "efexor-xr-venlafaksin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Sulinex XR",
          "ruhsatSahibi": "Nobel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Venegis XR",
          "ruhsatSahibi": "Abdi İbrahim",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Faxiven XR",
          "ruhsatSahibi": "Ali Raif",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "duloksetin": {
      "etkenMaddeAd": "Duloksetin (Duloksetin hidroklorür)",
      "atcKodu": "N06AX21",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Cymbalta",
          "ruhsatSahibi": "Lilly İlaç Ticaret Limited Şirketi",
          "kayitId": "cymbalta-duloksetin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Duxet",
          "ruhsatSahibi": "Nobel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Duloxx",
          "ruhsatSahibi": "Abdi İbrahim",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Nexetin",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "mirtazapin": {
      "etkenMaddeAd": "Mirtazapin",
      "atcKodu": "N06AX11",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Remeron",
          "ruhsatSahibi": "Organon Turkey İlaçları Limited Şirketi",
          "kayitId": "remeron-mirtazapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Redepra",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Zestat",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Mirtel",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "trazodon": {
      "etkenMaddeAd": "Trazodon (Trazodon hidroklorür)",
      "atcKodu": "N06AX05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Desyrel",
          "ruhsatSahibi": "Angelini İlaç San. ve Tic. A.Ş.",
          "kayitId": "desyrel-trazodon",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Trittico (yurt dışı / eşdeğer referansları TİTCK'ten teyit edilmeli)",
          "ruhsatSahibi": "Angelini",
          "kayitId": null,
          "durum": "Doğrulanmamış — Piyasa durumu teyit edilmeli"
        }
      ]
    },
    "bupropion": {
      "etkenMaddeAd": "Bupropion (Bupropion hidroklorür)",
      "atcKodu": "N06AX12",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Wellbutrin XL",
          "ruhsatSahibi": "GlaxoSmithKline İlaçları San. ve Tic. A.Ş.",
          "kayitId": "wellbutrin-xl-bupropion",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Zyban",
          "ruhsatSahibi": "GSK (sigara bırakma endikasyonlu form)",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Buprion",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "vortioksetin": {
      "etkenMaddeAd": "Vortioksetin (Vortioksetin hidrobromür)",
      "atcKodu": "N06AX26",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Brintellix",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "brintellix-vortioksetin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "agomelatin": {
      "etkenMaddeAd": "Agomelatin",
      "atcKodu": "N06AX22",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Valdoxan",
          "ruhsatSahibi": "Servier İlaç ve Araştırma A.Ş.",
          "kayitId": "valdoxan-agomelatin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "klomipramin": {
      "etkenMaddeAd": "Klomipramin (Klomipramin hidroklorür)",
      "atcKodu": "N06AA04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Anafranil",
          "ruhsatSahibi": "Teofarma İstanbul Tıbbi Maddeler Tic. Ltd. Şti.",
          "kayitId": "anafranil-klomipramin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "amitriptilin": {
      "etkenMaddeAd": "Amitriptilin (Amitriptilin hidroklorür)",
      "atcKodu": "N06AA09",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Laroxyl",
          "ruhsatSahibi": "DEVA Holding A.Ş.",
          "kayitId": "laroxyl-amitriptilin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "moklobemid": {
      "etkenMaddeAd": "Moklobemid",
      "atcKodu": "N06AG02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Aurorix",
          "ruhsatSahibi": "DEVA Holding A.Ş.",
          "kayitId": "aurorix-moklobemid",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Lobem",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "risperidon": {
      "etkenMaddeAd": "Risperidon",
      "atcKodu": "N05AX08",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Risperdal",
          "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
          "kayitId": "risperdal-risperidon",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Rileptid",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ricus",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Restela",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "paliperidon": {
      "etkenMaddeAd": "Paliperidon / Paliperidon palmitat",
      "atcKodu": "N05AX13",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Invega",
          "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
          "kayitId": "invega-paliperidon",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Xeplion",
          "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
          "kayitId": "xeplion-paliperidon-palmitat",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Trevicta (3 aylık depo formu)",
          "ruhsatSahibi": "Johnson & Johnson",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "olanzapin": {
      "etkenMaddeAd": "Olanzapin",
      "atcKodu": "N05AH03",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Zyprexa",
          "ruhsatSahibi": "Lilly İlaç Ticaret Ltd. Şti.",
          "kayitId": "zyprexa-olanzapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Rexapin",
          "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
          "kayitId": "rexapin-olanzapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Ozaprin",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Oferta",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "ketiapin": {
      "etkenMaddeAd": "Ketiapin (Ketiapin fumarat)",
      "atcKodu": "N05AH04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Seroquel",
          "ruhsatSahibi": "AstraZeneca İlaç San. ve Tic. Ltd. Şti.",
          "kayitId": "seroquel-ketiapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Cedrina",
          "ruhsatSahibi": "Sanovel İlaç San. ve Tic. A.Ş.",
          "kayitId": "cedrina-ketiapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Cedrina XR",
          "ruhsatSahibi": "Sanovel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ketilept",
          "ruhsatSahibi": "Farma-Tek İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Gyrex",
          "ruhsatSahibi": "Santa Farma İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ankep",
          "ruhsatSahibi": "Angelini İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ketap",
          "ruhsatSahibi": "Helba İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ketya",
          "ruhsatSahibi": "Abdi İbrahim İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Ketya XR",
          "ruhsatSahibi": "Abdi İbrahim İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Quelept",
          "ruhsatSahibi": "İlko İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Quelept XR",
          "ruhsatSahibi": "İlko İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Quet",
          "ruhsatSahibi": "Deva Holding",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Quet XR",
          "ruhsatSahibi": "Deva Holding",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Sequa",
          "ruhsatSahibi": "Neutec İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Serex",
          "ruhsatSahibi": "Gensenta İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Keday XR",
          "ruhsatSahibi": "Nobel İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Quetamin",
          "ruhsatSahibi": "Humanis Sağlık",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Seroquel XR",
          "ruhsatSahibi": "AstraZeneca İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "aripiprazol": {
      "etkenMaddeAd": "Aripiprazol",
      "atcKodu": "N05AX12",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Abilify",
          "ruhsatSahibi": "Abdi İbrahim Otsuka İlaç San. ve Tic. A.Ş.",
          "kayitId": "abilify-aripiprazol",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Abizol",
          "ruhsatSahibi": "Nobel İlaç Sanayii ve Ticaret A.Ş.",
          "kayitId": "abizol-aripiprazol",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Ignis",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Arisppa",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "klozapin": {
      "etkenMaddeAd": "Klozapin",
      "atcKodu": "N05AH02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Leponex",
          "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
          "kayitId": "leponex-klozapin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Clonex",
          "ruhsatSahibi": "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
          "kayitId": "clonex-klozapin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "amisulpirid": {
      "etkenMaddeAd": "Amisülpirid",
      "atcKodu": "N05AL05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Solian",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
          "kayitId": "solian-amisulpirid",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "sulpirid": {
      "etkenMaddeAd": "Sülpirid",
      "atcKodu": "N05AL01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Dogmatil",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
          "kayitId": "dogmatil-sulpirid",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Sülpir",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "ziprasidon": {
      "etkenMaddeAd": "Ziprasidon (Ziprasidon hidroklorür / mesilat)",
      "atcKodu": "N05AE04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Zeldox",
          "ruhsatSahibi": "Pfizer İlaçları Ltd. Şti.",
          "kayitId": "zeldox-ziprasidon",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "kariprazin": {
      "etkenMaddeAd": "Kariprazin (Kariprazin hidroklorür)",
      "atcKodu": "N05AX15",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Kaprazdi",
          "ruhsatSahibi": "DEVA Holding A.Ş.",
          "kayitId": "kaprazdi-kariprazin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Reagila (Avrupa/uluslararası ticari adı; Türkiye'de Kaprazdi adıyla ruhsatlı)",
          "ruhsatSahibi": "Gedeon Richter",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "haloperidol": {
      "etkenMaddeAd": "Haloperidol",
      "atcKodu": "N05AD01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Norodol",
          "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
          "kayitId": "norodol-haloperidol",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "klorpromazin": {
      "etkenMaddeAd": "Klorpromazin (Klorpromazin hidroklorür)",
      "atcKodu": "N05AA01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Largactil",
          "ruhsatSahibi": "Eczacıbaşı İlaç Pazarlama A.Ş.",
          "kayitId": "largactil-klorpromazin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "zuklopentiksol": {
      "etkenMaddeAd": "Zuklopentiksol (Dihidroklorür / Asetat / Dekanoat)",
      "atcKodu": "N05AF05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Clopixol",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "clopixol-zuklopentiksol",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "flupentiksol": {
      "etkenMaddeAd": "Flupentiksol (Dihidroklorür / Dekanoat)",
      "atcKodu": "N05AF01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Fluanxol",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "fluanxol-flupentiksol",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "alprazolam": {
      "etkenMaddeAd": "Alprazolam",
      "atcKodu": "N05BA12",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Xanax",
          "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
          "kayitId": "xanax-alprazolam",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "diazepam": {
      "etkenMaddeAd": "Diazepam",
      "atcKodu": "N05BA01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Diazem",
          "ruhsatSahibi": "DEVA Holding A.Ş.",
          "kayitId": "diazem-diazepam",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Nervium",
          "ruhsatSahibi": "Saba İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "lorazepam": {
      "etkenMaddeAd": "Lorazepam",
      "atcKodu": "N05BA06",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Ativan Expidet",
          "ruhsatSahibi": "Pfizer PFE İlaçları A.Ş.",
          "kayitId": "ativan-expidet-lorazepam",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "klonazepam": {
      "etkenMaddeAd": "Klonazepam",
      "atcKodu": "N03AE01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Rivotril",
          "ruhsatSahibi": "DEVA Holding A.Ş. (F. Hoffmann-La Roche Ltd. lisansı ile)",
          "kayitId": "rivotril-klonazepam",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Rivoclon",
          "ruhsatSahibi": "Saba İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "klorazepat": {
      "etkenMaddeAd": "Klorazepat dipotasyum",
      "atcKodu": "N05BA05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Tranxilene",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
          "kayitId": "tranxilene-klorazepat",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "hidroksizin": {
      "etkenMaddeAd": "Hidroksizin (Hidroksizin dihidroklorür)",
      "atcKodu": "N05BB01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Atarax",
          "ruhsatSahibi": "Recordati İlaç San. ve Tic. A.Ş. / Avixa İlaç (güncel ruhsat devri TİTCK'ten teyit edilmeli)",
          "kayitId": "atarax-hidroksizin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "buspiron": {
      "etkenMaddeAd": "Buspiron (Buspiron hidroklorür)",
      "atcKodu": "N05BE01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Buspon",
          "ruhsatSahibi": "DEVA Holding A.Ş.",
          "kayitId": "buspon-buspiron",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "opipramol": {
      "etkenMaddeAd": "Opipramol (Opipramol dihidroklorür)",
      "atcKodu": "N06AA05",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Insidon",
          "ruhsatSahibi": "EİP Eczacıbaşı İlaç Pazarlama A.Ş.",
          "kayitId": "insidon-opipramol",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "lityum": {
      "etkenMaddeAd": "Lityum karbonat",
      "atcKodu": "N05AN01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Lithuril",
          "ruhsatSahibi": "Koçak Farma İlaç ve Kimya San. A.Ş.",
          "kayitId": "lithuril-lityum-karbonat",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "valproat": {
      "etkenMaddeAd": "Valproik asit / Sodyum valproat",
      "atcKodu": "N03AG01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Depakin / Depakin Chrono",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
          "kayitId": "depakin-valproik-asit",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Convulex",
          "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
          "kayitId": "convulex-valproik-asit",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "lamotrijin": {
      "etkenMaddeAd": "Lamotrijin",
      "atcKodu": "N03AX09",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Lamictal / Lamictal DC",
          "ruhsatSahibi": "GlaxoSmithKline (GSK) İlaçları San. ve Tic. A.Ş.",
          "kayitId": "lamictal-lamotrijin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Lamotrin",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "karbamazepin": {
      "etkenMaddeAd": "Karbamazepin",
      "atcKodu": "N03AF01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Tegretol / Tegretol CR",
          "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
          "kayitId": "tegretol-karbamazepin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Karbalex",
          "ruhsatSahibi": "Gerot / ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "okskarbazepin": {
      "etkenMaddeAd": "Okskarbazepin",
      "atcKodu": "N03AF02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Trileptal",
          "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
          "kayitId": "trileptal-okskarbazepin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "melatonin": {
      "etkenMaddeAd": "Melatonin",
      "atcKodu": "N05CH01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Circadin",
          "ruhsatSahibi": "Ferring İlaç San. ve Tic. Ltd. Şti.",
          "kayitId": "circadin-melatonin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "zolpidem": {
      "etkenMaddeAd": "Zolpidem tartrat",
      "atcKodu": "N05CF02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Stilnox",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye tedarik durumu değişken)",
          "kayitId": "stilnox-zolpidem",
          "durum": "Aktif Kayıt (Piyasa Uyarılı)"
        },
        {
          "ticariAd": "Sanval (piyasa bulunurluğu teyit edilmeli)",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Doğrulanmamış — Piyasa durumu teyit edilmeli"
        }
      ]
    },
    "zopiklon": {
      "etkenMaddeAd": "Zopiklon",
      "atcKodu": "N05CF01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Imovane",
          "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye piyasasına arzı durduruldu)",
          "kayitId": "imovane-zopiklon",
          "durum": "Aktif Kayıt (Piyasa Uyarılı)"
        }
      ]
    },
    "midazolam": {
      "etkenMaddeAd": "Midazolam (Midazolam hidroklorür)",
      "atcKodu": "N05CD08",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Dormicum",
          "ruhsatSahibi": "DEVA Holding A.Ş. / Roche",
          "kayitId": "dormicum-midazolam",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Demizolam / Sedozolam",
          "ruhsatSahibi": "ilgili hastane müstahzarları",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "metilfenidat": {
      "etkenMaddeAd": "Metilfenidat (Metilfenidat hidroklorür)",
      "atcKodu": "N06BA04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Ritalin / Ritalin LA",
          "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
          "kayitId": "ritalin-metilfenidat",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Concerta",
          "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
          "kayitId": "concerta-metilfenidat",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Medikinet Retard",
          "ruhsatSahibi": "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
          "kayitId": "medikinet-metilfenidat",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "atomoksetin": {
      "etkenMaddeAd": "Atomoksetin (Atomoksetin hidroklorür)",
      "atcKodu": "N06BA09",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Strattera",
          "ruhsatSahibi": "Lilly İlaç Ticaret Limited Şirketi",
          "kayitId": "strattera-atomoksetin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Atoksin",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Attex",
          "ruhsatSahibi": "Abdi İbrahim",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "guanfasin": {
      "etkenMaddeAd": "Guanfasin (Guanfasin hidroklorür)",
      "atcKodu": "C02AC02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Guago",
          "ruhsatSahibi": "Farma-Tek İlaç San. ve Tic. A.Ş.",
          "kayitId": "guago-guanfasin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Arislow ER",
          "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
          "kayitId": "arislow-guanfasin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "donepezil": {
      "etkenMaddeAd": "Donepezil (Donepezil hidroklorür)",
      "atcKodu": "N06DA02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Aricept",
          "ruhsatSahibi": "Pfizer PFE İlaçları A.Ş.",
          "kayitId": "aricept-donepezil",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Doenza",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Alzil",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "rivastigmin": {
      "etkenMaddeAd": "Rivastigmin",
      "atcKodu": "N06DA03",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Exelon",
          "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
          "kayitId": "exelon-rivastigmin",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "galantamin": {
      "etkenMaddeAd": "Galantamin (Galantamin hidrobromür)",
      "atcKodu": "N06DA04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Reminyl",
          "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
          "kayitId": "reminyl-galantamin",
          "durum": "Aktif Kayıt (Piyasa Uyarılı)"
        }
      ]
    },
    "memantin": {
      "etkenMaddeAd": "Memantin (Memantin hidroklorür)",
      "atcKodu": "N06DX01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Ebixa",
          "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
          "kayitId": "ebixa-memantin",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Memaxa",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        },
        {
          "ticariAd": "Melanda",
          "ruhsatSahibi": "ilgili jenerik",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    },
    "buprenorfin-nalokson": {
      "etkenMaddeAd": "Buprenorfin / Nalokson",
      "atcKodu": "N07BC51",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Suboxone",
          "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
          "kayitId": "suboxone-buprenorfin-nalokson",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "naltrekson": {
      "etkenMaddeAd": "Naltrekson (Naltrekson hidroklorür)",
      "atcKodu": "N07BB04",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Nokrev",
          "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
          "kayitId": "nokrev-naltrekson",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Ethylex (güncel piyasa/ithal durumu TİTCK'ten teyit edilmeli)",
          "ruhsatSahibi": "ilgili ruhsat",
          "kayitId": null,
          "durum": "Doğrulanmamış — Piyasa durumu teyit edilmeli"
        }
      ]
    },
    "akamprosat": {
      "etkenMaddeAd": "Akamprosat kalsiyum",
      "atcKodu": "N07BB03",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Campral",
          "ruhsatSahibi": "Merck İlaç Ecza ve Kimya Tic. A.Ş.",
          "kayitId": "campral-akamprosat",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "disulfiram": {
      "etkenMaddeAd": "Disülfiram",
      "atcKodu": "N07BB01",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Antabus",
          "ruhsatSahibi": "Nobel İlaç Sanayii ve Ticaret A.Ş.",
          "kayitId": "antabus-disulfiram",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "biperiden": {
      "etkenMaddeAd": "Biperiden (Biperiden hidroklorür / laktat)",
      "atcKodu": "N04AA02",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Akineton",
          "ruhsatSahibi": "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
          "kayitId": "akineton-biperiden",
          "durum": "Aktif Kayıt"
        }
      ]
    },
    "modafinil": {
      "etkenMaddeAd": "Modafinil",
      "atcKodu": "N06BA07",
      "bilinenTurkiyePreperatlari": [
        {
          "ticariAd": "Modiodal",
          "ruhsatSahibi": "Teva İlaçları Sanayi ve Ticaret A.Ş.",
          "kayitId": "modiodal-modafinil",
          "durum": "Aktif Kayıt"
        },
        {
          "ticariAd": "Modiwake",
          "ruhsatSahibi": "Gen İlaç",
          "kayitId": null,
          "durum": "Eşdeğer referans (henüz ayrı kayıt açılmadı)"
        }
      ]
    }
  },
  "ilaclar": [
    {
      "id": "depreks-fluoksetin-20mg",
      "ticariAd": "Depreks",
      "etkenMadde": "Fluoksetin (Fluoksetin hidroklorür)",
      "etkenMaddeId": "fluoksetin",
      "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Prozac",
          "firma": "Lilly İlaç",
          "kayitId": "prozac-fluoksetin-20mg"
        },
        {
          "ad": "Zedprex",
          "firma": "ADEKA İlaç",
          "kayitId": "zedprex-fluoksetin-20mg"
        },
        {
          "ad": "Fulsac",
          "firma": "Biofarma İlaç",
          "kayitId": null
        },
        {
          "ad": "Florak",
          "firma": "Deva Holding (Güncel piyasa durumu TİTCK'ten teyit edilmeli)",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB03 — Fluoksetin"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Sert kapsül (Oral uygulama)",
        "detay": "Yeşil-bej / yeşil-beyaz renkli sert kapsül; 16 ve 24 kapsüllük blister ambalajlarda sunulur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "20 mg Sert Kapsül",
            "bilesim": "20 mg fluoksetine eşdeğer 22,36 mg fluoksetin HCl",
            "ambalaj": "16 ve 24 kapsül blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan başlangıç dozu günde 1 kez 20 mg; hekim değerlendirmesiyle kademeli olarak günde en fazla 60 mg'a kadar çıkılabilir."
          },
          {
            "durum": "Obsesif-Kompulsif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç dozu günde 20 mg, yanıt değerlendirmesine göre günde en fazla 60 mg."
          },
          {
            "durum": "Bulimia Nervoza (Yetişkin)",
            "kubBilgisi": "Psikoterapinin yanında destekleyici olarak günde 60 mg dozu kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde majör depresyon dönemlerinin tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkinlerde obsesyon ve kompulsiyonların tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Bulimia Nervoza",
            "aciklama": "Aşırı yeme ve telafi davranışlarının azaltılmasında psikoterapiye ek.",
            "dogrulandi": true
          },
          {
            "ad": "Premenstrüel Disforik Bozukluk",
            "aciklama": "Adet öncesi şiddetli duygudurum ve gerginlik belirtileri.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Depreks KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik nöronal serotonin (5-HT) geri alımını seçici olarak inhibe ederek sinaptik aralıkta serotonin düzeyini artırır.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti norfluoksetin ile birlikte eliminasyon yarılanma ömrü oldukça uzundur (haftalar sürebilir).",
          "Karaciğerde CYP2D6 enziminin güçlü inhibitörüdür.",
          "İlaç kesildikten sonra arındırma (washout) süresi diğer SSRI'lara göre uzundur."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "Bulantı, ishal, iştah azalması, kilo kaybı veya değişimi"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Baş ağrısı, uykusuzluk veya uyku hali, anksiyete, huzursuzluk, titreme"
          },
          {
            "sistem": "Üreme / Cinsel İşlev",
            "etkiler": "Libido azalması, orgazm/ejakülasyon gecikmesi"
          }
        ],
        "kaynak": "TİTCK Depreks KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)",
            "onem": "kritik",
            "aciklama": "Tedavinin erken haftalarında ve doz değişimlerinde çocuk, ergen ve 24 yaş altı genç erişkinlerde intihar düşünce/davranış riski artabilir; tüm yaşlar izlenmelidir."
          },
          {
            "baslik": "Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Diğer serotonerjik ajanlarla birlikte kullanımda hipertermi, rijidite, miyoklonus, otonomik instabilite ve konfüzyon gelişebilir."
          },
          {
            "baslik": "Hiponatremi / SIADH",
            "onem": "yuksek",
            "aciklama": "Özellikle yaşlılarda ve diüretik kullananlarda serum sodyum düşüklüğüne yol açabilir."
          },
          {
            "baslik": "Anormal Kanama ve Mani Aktivasyonu",
            "onem": "orta",
            "aciklama": "Trombosit agregasyonu etkilenebilir; bipolar bozuklukta manik kayma tetiklenebilir."
          }
        ],
        "kaynak": "TİTCK Depreks KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Geri Dönüşümsüz / Seçici Olmayan MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ölümcül serotonin sendromu riski. Fluoksetin kesildikten sonra en az 5 hafta arındırma gerekir."
          },
          {
            "grup": "Kalp Yetmezliğinde Metoprolol",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "CYP2D6 inhibisyonu nedeniyle metoprolol maruziyeti artar."
          },
          {
            "grup": "Pimozid ve Tiyoridazin",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Plazma düzeyi artışı ve QT uzaması/aritmi riski."
          },
          {
            "grup": "CYP2D6 Substratları & Serotonerjik İlaçlar",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "TSA, risperidon, flekainid, tramadol, triptanlar ve lityum düzey/toksisite artışı."
          }
        ],
        "kaynak": "TİTCK Depreks KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Fluoksetine veya yardımcı maddelere aşırı duyarlılık.",
          "Seçici olmayan geri dönüşümsüz MAOİ'lerle eşzamanlı kullanım ve arındırma süresi ihlali.",
          "Kalp yetmezliğinde metoprolol ile birlikte kullanım; pimozid/tiyoridazin kombinasyonları."
        ],
        "kaynak": "TİTCK Depreks KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması",
            "detay": "Aktive edici/uykusuzluk yapıcı etkisi nedeniyle hekim aksini belirtmedikçe genellikle sabah saatlerinde su ile uygulanır."
          },
          {
            "baslik": "Uzun Yarılanma Ömrü Eğitimi",
            "detay": "İlaç kesilse bile haftalarca vücutta kaldığı için yeni başlanacak ilaçlar mutlaka hekime bildirilmelidir."
          },
          {
            "baslik": "Kilo ve Davranış Takibi",
            "detay": "Erken iştah kaybı, kilo değişimi, ajitasyon ve intihar düşüncesi belirtileri yakından gözlenir."
          }
        ],
        "kaynak": "TİTCK Depreks KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "İntihar Düşüncesi ve Aktivasyon",
            "zamanlama": "İlk 1–4 hafta ve doz değişimlerinde sık",
            "dikkatEdilecekler": "Anksiyete, akatizi, dürtüsellik, kendine zarar verme düşünceleri."
          },
          {
            "parametre": "Serotonin Sendromu ve Hiponatremi",
            "zamanlama": "Başlangıçta ve riskli yaşlı hastalarda",
            "dikkatEdilecekler": "Ateş, kas sertliği, tremor; yaşlılarda konfüzyon/dengesizlik ve serum Na+."
          },
          {
            "parametre": "Vücut Ağırlığı",
            "zamanlama": "Düzenli vizitlerde",
            "dikkatEdilecekler": "İştahsızlık ve belirgin kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Depreks — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Abdi İbrahim İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB03 (Fluoxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
            "dogrulamaNotu": "ATC kodu (N06AB03) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Fluoxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=fluoxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Fluoxetine: Mechanism, Monitoring, and Nursing Considerations",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=fluoxetine%20serotonin%20syndrome%20nursing%20monitoring%20CYP2D6",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "60 mg/gün",
        "cocukMaksDoz": "8 yaş ve üzeri depresyonda 20 mg/gün; 8 yaş altı önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah (uykusuzluk yapabildiği için akşam alınmaz)",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "prozac-fluoksetin-20mg",
      "ticariAd": "Prozac",
      "etkenMadde": "Fluoksetin (Fluoksetin hidroklorür)",
      "etkenMaddeId": "fluoksetin",
      "ruhsatSahibi": "Lilly İlaç Ticaret Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Depreks",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": "depreks-fluoksetin-20mg"
        },
        {
          "ad": "Zedprex",
          "firma": "ADEKA İlaç",
          "kayitId": "zedprex-fluoksetin-20mg"
        },
        {
          "ad": "Fulsac",
          "firma": "Biofarma İlaç",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB03 — Fluoksetin"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (Oral uygulama)",
        "detay": "Referans (orijinal) fluoksetin müstahzarı; 20 mg kapsül formunda sunulur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "20 mg Kapsül",
            "bilesim": "20 mg fluoksetine eşdeğer fluoksetin HCl",
            "ambalaj": "TİTCK onaylı blister ambalajlar (kapsül sayısı ambalaja göre değişir)"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan başlangıç dozu günde 1 kez 20 mg; hekim değerlendirmesiyle kademeli olarak günde en fazla 60 mg'a kadar çıkılabilir."
          },
          {
            "durum": "Obsesif-Kompulsif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç dozu günde 20 mg, yanıt değerlendirmesine göre günde en fazla 60 mg."
          },
          {
            "durum": "Bulimia Nervoza (Yetişkin)",
            "kubBilgisi": "Psikoterapinin yanında destekleyici olarak günde 60 mg dozu kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde majör depresyon dönemlerinin tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkinlerde obsesyon ve kompulsiyonların tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Bulimia Nervoza",
            "aciklama": "Aşırı yeme ve telafi davranışlarının azaltılmasında psikoterapiye ek.",
            "dogrulandi": true
          },
          {
            "ad": "Premenstrüel Disforik Bozukluk",
            "aciklama": "Adet öncesi şiddetli duygudurum ve gerginlik belirtileri.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Prozac KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik nöronal serotonin (5-HT) geri alımını seçici olarak inhibe ederek sinaptik aralıkta serotonin düzeyini artırır.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti norfluoksetin ile birlikte eliminasyon yarılanma ömrü oldukça uzundur (haftalar sürebilir).",
          "Karaciğerde CYP2D6 enziminin güçlü inhibitörüdür.",
          "İlaç kesildikten sonra arındırma (washout) süresi diğer SSRI'lara göre uzundur."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "Bulantı, ishal, iştah azalması, kilo kaybı veya değişimi"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Baş ağrısı, uykusuzluk veya uyku hali, anksiyete, huzursuzluk, titreme"
          },
          {
            "sistem": "Üreme / Cinsel İşlev",
            "etkiler": "Libido azalması, orgazm/ejakülasyon gecikmesi"
          }
        ],
        "kaynak": "TİTCK Prozac KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)",
            "onem": "kritik",
            "aciklama": "Tedavinin erken haftalarında ve doz değişimlerinde çocuk, ergen ve 24 yaş altı genç erişkinlerde intihar düşünce/davranış riski artabilir; tüm yaşlar izlenmelidir."
          },
          {
            "baslik": "Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Diğer serotonerjik ajanlarla birlikte kullanımda hipertermi, rijidite, miyoklonus, otonomik instabilite ve konfüzyon gelişebilir."
          },
          {
            "baslik": "Hiponatremi / SIADH",
            "onem": "yuksek",
            "aciklama": "Özellikle yaşlılarda ve diüretik kullananlarda serum sodyum düşüklüğüne yol açabilir."
          },
          {
            "baslik": "Anormal Kanama ve Mani Aktivasyonu",
            "onem": "orta",
            "aciklama": "Trombosit agregasyonu etkilenebilir; bipolar bozuklukta manik kayma tetiklenebilir."
          }
        ],
        "kaynak": "TİTCK Prozac KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Geri Dönüşümsüz / Seçici Olmayan MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ölümcül serotonin sendromu riski. Fluoksetin kesildikten sonra en az 5 hafta arındırma gerekir."
          },
          {
            "grup": "Kalp Yetmezliğinde Metoprolol",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "CYP2D6 inhibisyonu nedeniyle metoprolol maruziyeti artar."
          },
          {
            "grup": "Pimozid ve Tiyoridazin",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Plazma düzeyi artışı ve QT uzaması/aritmi riski."
          },
          {
            "grup": "CYP2D6 Substratları & Serotonerjik İlaçlar",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "TSA, risperidon, flekainid, tramadol, triptanlar ve lityum düzey/toksisite artışı."
          }
        ],
        "kaynak": "TİTCK Prozac KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Fluoksetine veya yardımcı maddelere aşırı duyarlılık.",
          "Seçici olmayan geri dönüşümsüz MAOİ'lerle eşzamanlı kullanım ve arındırma süresi ihlali.",
          "Kalp yetmezliğinde metoprolol ile birlikte kullanım; pimozid/tiyoridazin kombinasyonları."
        ],
        "kaynak": "TİTCK Prozac KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması",
            "detay": "Aktive edici/uykusuzluk yapıcı etkisi nedeniyle hekim aksini belirtmedikçe genellikle sabah saatlerinde su ile uygulanır."
          },
          {
            "baslik": "Uzun Yarılanma Ömrü Eğitimi",
            "detay": "İlaç kesilse bile haftalarca vücutta kaldığı için yeni başlanacak ilaçlar mutlaka hekime bildirilmelidir."
          },
          {
            "baslik": "Kilo ve Davranış Takibi",
            "detay": "Erken iştah kaybı, kilo değişimi, ajitasyon ve intihar düşüncesi belirtileri yakından gözlenir."
          }
        ],
        "kaynak": "TİTCK Prozac KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "İntihar Düşüncesi ve Aktivasyon",
            "zamanlama": "İlk 1–4 hafta ve doz değişimlerinde sık",
            "dikkatEdilecekler": "Anksiyete, akatizi, dürtüsellik, kendine zarar verme düşünceleri."
          },
          {
            "parametre": "Serotonin Sendromu ve Hiponatremi",
            "zamanlama": "Başlangıçta ve riskli yaşlı hastalarda",
            "dikkatEdilecekler": "Ateş, kas sertliği, tremor; yaşlılarda konfüzyon/dengesizlik ve serum Na+."
          },
          {
            "parametre": "Vücut Ağırlığı",
            "zamanlama": "Düzenli vizitlerde",
            "dikkatEdilecekler": "İştahsızlık ve belirgin kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Prozac — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lilly İlaç Ticaret Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB03 (Fluoxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
            "dogrulamaNotu": "ATC kodu (N06AB03) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Fluoxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=fluoxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Fluoxetine: Mechanism, Monitoring, and Nursing Considerations",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=fluoxetine%20serotonin%20syndrome%20nursing%20monitoring%20CYP2D6",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "60 mg/gün",
        "cocukMaksDoz": "8 yaş ve üzeri depresyonda 20 mg/gün; 8 yaş altı önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah (uykusuzluk yapabildiği için akşam alınmaz)",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "zedprex-fluoksetin-20mg",
      "ticariAd": "Zedprex",
      "etkenMadde": "Fluoksetin (Fluoksetin hidroklorür)",
      "etkenMaddeId": "fluoksetin",
      "ruhsatSahibi": "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Depreks",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": "depreks-fluoksetin-20mg"
        },
        {
          "ad": "Prozac",
          "firma": "Lilly İlaç",
          "kayitId": "prozac-fluoksetin-20mg"
        },
        {
          "ad": "Fulsac",
          "firma": "Biofarma İlaç",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB03 — Fluoksetin"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül ve Oral Çözelti",
        "detay": "20 mg kapsül formu ve ayrıca pediyatrik/yutma güçlüğü olan olgular için oral çözelti formu kayıtlıdır.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "20 mg Kapsül",
            "bilesim": "20 mg fluoksetine eşdeğer fluoksetin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "20 mg/5 ml Oral Çözelti",
            "bilesim": "Sıvı oral formülasyon (doz hacmi TİTCK KÜB üzerinden teyit edilmelidir)",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan başlangıç dozu günde 1 kez 20 mg; hekim değerlendirmesiyle kademeli olarak günde en fazla 60 mg'a kadar çıkılabilir."
          },
          {
            "durum": "Obsesif-Kompulsif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç dozu günde 20 mg, yanıt değerlendirmesine göre günde en fazla 60 mg."
          },
          {
            "durum": "Bulimia Nervoza (Yetişkin)",
            "kubBilgisi": "Psikoterapinin yanında destekleyici olarak günde 60 mg dozu kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde majör depresyon dönemlerinin tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkinlerde obsesyon ve kompulsiyonların tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Bulimia Nervoza",
            "aciklama": "Aşırı yeme ve telafi davranışlarının azaltılmasında psikoterapiye ek.",
            "dogrulandi": true
          },
          {
            "ad": "Premenstrüel Disforik Bozukluk",
            "aciklama": "Adet öncesi şiddetli duygudurum ve gerginlik belirtileri.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Zedprex KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik nöronal serotonin (5-HT) geri alımını seçici olarak inhibe ederek sinaptik aralıkta serotonin düzeyini artırır.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti norfluoksetin ile birlikte eliminasyon yarılanma ömrü oldukça uzundur (haftalar sürebilir).",
          "Karaciğerde CYP2D6 enziminin güçlü inhibitörüdür.",
          "İlaç kesildikten sonra arındırma (washout) süresi diğer SSRI'lara göre uzundur."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "Bulantı, ishal, iştah azalması, kilo kaybı veya değişimi"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Baş ağrısı, uykusuzluk veya uyku hali, anksiyete, huzursuzluk, titreme"
          },
          {
            "sistem": "Üreme / Cinsel İşlev",
            "etkiler": "Libido azalması, orgazm/ejakülasyon gecikmesi"
          }
        ],
        "kaynak": "TİTCK Zedprex KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)",
            "onem": "kritik",
            "aciklama": "Tedavinin erken haftalarında ve doz değişimlerinde çocuk, ergen ve 24 yaş altı genç erişkinlerde intihar düşünce/davranış riski artabilir; tüm yaşlar izlenmelidir."
          },
          {
            "baslik": "Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Diğer serotonerjik ajanlarla birlikte kullanımda hipertermi, rijidite, miyoklonus, otonomik instabilite ve konfüzyon gelişebilir."
          },
          {
            "baslik": "Hiponatremi / SIADH",
            "onem": "yuksek",
            "aciklama": "Özellikle yaşlılarda ve diüretik kullananlarda serum sodyum düşüklüğüne yol açabilir."
          },
          {
            "baslik": "Anormal Kanama ve Mani Aktivasyonu",
            "onem": "orta",
            "aciklama": "Trombosit agregasyonu etkilenebilir; bipolar bozuklukta manik kayma tetiklenebilir."
          }
        ],
        "kaynak": "TİTCK Zedprex KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Geri Dönüşümsüz / Seçici Olmayan MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ölümcül serotonin sendromu riski. Fluoksetin kesildikten sonra en az 5 hafta arındırma gerekir."
          },
          {
            "grup": "Kalp Yetmezliğinde Metoprolol",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "CYP2D6 inhibisyonu nedeniyle metoprolol maruziyeti artar."
          },
          {
            "grup": "Pimozid ve Tiyoridazin",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Plazma düzeyi artışı ve QT uzaması/aritmi riski."
          },
          {
            "grup": "CYP2D6 Substratları & Serotonerjik İlaçlar",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "TSA, risperidon, flekainid, tramadol, triptanlar ve lityum düzey/toksisite artışı."
          }
        ],
        "kaynak": "TİTCK Zedprex KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Fluoksetine veya yardımcı maddelere aşırı duyarlılık.",
          "Seçici olmayan geri dönüşümsüz MAOİ'lerle eşzamanlı kullanım ve arındırma süresi ihlali.",
          "Kalp yetmezliğinde metoprolol ile birlikte kullanım; pimozid/tiyoridazin kombinasyonları."
        ],
        "kaynak": "TİTCK Zedprex KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması",
            "detay": "Aktive edici/uykusuzluk yapıcı etkisi nedeniyle hekim aksini belirtmedikçe genellikle sabah saatlerinde su ile uygulanır."
          },
          {
            "baslik": "Uzun Yarılanma Ömrü Eğitimi",
            "detay": "İlaç kesilse bile haftalarca vücutta kaldığı için yeni başlanacak ilaçlar mutlaka hekime bildirilmelidir."
          },
          {
            "baslik": "Kilo ve Davranış Takibi",
            "detay": "Erken iştah kaybı, kilo değişimi, ajitasyon ve intihar düşüncesi belirtileri yakından gözlenir."
          }
        ],
        "kaynak": "TİTCK Zedprex KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "İntihar Düşüncesi ve Aktivasyon",
            "zamanlama": "İlk 1–4 hafta ve doz değişimlerinde sık",
            "dikkatEdilecekler": "Anksiyete, akatizi, dürtüsellik, kendine zarar verme düşünceleri."
          },
          {
            "parametre": "Serotonin Sendromu ve Hiponatremi",
            "zamanlama": "Başlangıçta ve riskli yaşlı hastalarda",
            "dikkatEdilecekler": "Ateş, kas sertliği, tremor; yaşlılarda konfüzyon/dengesizlik ve serum Na+."
          },
          {
            "parametre": "Vücut Ağırlığı",
            "zamanlama": "Düzenli vizitlerde",
            "dikkatEdilecekler": "İştahsızlık ve belirgin kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Zedprex — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (ADEKA İlaç Sanayi ve Ticaret A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB03 (Fluoxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB03",
            "dogrulamaNotu": "ATC kodu (N06AB03) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Fluoxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=fluoxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Fluoxetine: Mechanism, Monitoring, and Nursing Considerations",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=fluoxetine%20serotonin%20syndrome%20nursing%20monitoring%20CYP2D6",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Zedprex oral çözelti formunun güncel şişe hacmi ve yardımcı madde detayları TİTCK KÜB PDF üzerinden teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "60 mg/gün",
        "cocukMaksDoz": "8 yaş ve üzeri depresyonda 20 mg/gün; 8 yaş altı önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah (uykusuzluk yapabildiği için akşam alınmaz)",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "lustral-sertralin",
      "ticariAd": "Lustral",
      "etkenMadde": "Sertralin (Sertralin hidroklorür)",
      "etkenMaddeId": "sertralin",
      "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Selectra",
          "firma": "Sanovel İlaç",
          "kayitId": "selectra-sertralin"
        },
        {
          "ad": "Misol",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Seralin",
          "firma": "Deva / ilgili ruhsat",
          "kayitId": null
        },
        {
          "ad": "Serdep",
          "firma": "Biofarma",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB06",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB06 — Sertralin"
        ],
        "whoDdd": "50 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB06",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (50 mg ve Lustral Special 100 mg)",
        "detay": "Oral kullanım için 50 mg ve 100 mg tablet formlarında sunulan referans sertralin müstahzarıdır.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg Film Tablet",
            "bilesim": "50 mg sertraline eşdeğer sertralin HCl",
            "ambalaj": "28 tablet blister"
          },
          {
            "etiket": "100 mg Film Tablet (Lustral Special)",
            "bilesim": "100 mg sertraline eşdeğer sertralin HCl",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresyon ve OKB (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde tek doz 50 mg başlangıç; haftalık değerlendirmeyle maksimum günde 200 mg."
          },
          {
            "durum": "Panik Bozukluk, TSSB, Sosyal Fobi",
            "kubBilgisi": "KÜB'de ilk hafta günde 25 mg ile başlanıp ardından günde 50 mg'a çıkıldığı (maksimum 200 mg/gün) kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresyon tedavisi ve nüks önleme.",
            "dogrulandi": true
          },
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkin ve KÜB yaş sınırındaki pediyatrik OKB.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk, TSSB ve Sosyal Anksiyete",
            "aciklama": "Agorafobili/agorafobisiz panik bozukluk, travma sonrası stres bozukluğu ve sosyal fobi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Lustral KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Nöronal serotonin (5-HT) geri alımını güçlü ve seçici olarak inhibe eder; dopamin ve noradrenalin geri alımı üzerindeki etkisi zayıftır.",
        "farmakokinetikNotlar": [
          "Ortalama eliminasyon yarılanma ömrü yaklaşık 26 saattir (günde tek doz uygulamaya uygundur).",
          "Diğer bazı SSRI'lara kıyasla CYP450 inhibisyon profili daha ılımlıdır (ancak yüksek dozlarda CYP2D6 inhibisyonu görülebilir).",
          "Gıda ile alımı emilim stabilitesini destekler ve GİS yan etkilerini azaltabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "İshal (SSRI'lar arasında görece sık), bulantı, dispepsi, ağız kuruluğu"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Uykusuzluk, sersemlik, baş ağrısı, tremor"
          },
          {
            "sistem": "Üreme / Genel",
            "etkiler": "Ejakülasyon gecikmesi, libido azalması, aşırı terleme"
          }
        ],
        "kaynak": "TİTCK Lustral KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)",
            "onem": "kritik",
            "aciklama": "Tedavinin ilk haftalarında ve doz artışlarında gençlerde davranış değişikliği ve intihar riski yakından izlenmelidir."
          },
          {
            "baslik": "Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "MAOİ'ler veya diğer serotonerjik ajanlarla birlikte kullanımda ölümcül olabilen serotonin toksisitesi gelişebilir."
          },
          {
            "baslik": "Hiponatremi / Anormal Kanama",
            "onem": "yuksek",
            "aciklama": "Yaşlılarda SIADH'a bağlı hiponatremi ve NSAİİ/antikoagülanlarla birlikte kanama riski artar."
          },
          {
            "baslik": "Kesilme Belirtileri",
            "onem": "orta",
            "aciklama": "Ani kesilmede baş dönmesi, parestezi, ajitasyon ve grip benzeri belirtiler gelişebilir; kademeli azaltılmalıdır."
          }
        ],
        "kaynak": "TİTCK Lustral KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "MAOİ'lerle serotonin sendromu (en az 14 gün arındırma); pimozid ile plazma düzeyi artışı."
          },
          {
            "grup": "Varfarin, Aspirin, NSAİİ'ler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Trombosit serotonin azalması ve INR yükselmesi nedeniyle kanama riski."
          },
          {
            "grup": "Serotonerjik Ajanlar (Tramadol, Triptanlar, Lityum)",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Serotonin sendromu riskini artırır."
          }
        ],
        "kaynak": "TİTCK Lustral KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Sertraline veya yardımcı maddelere aşırı duyarlılık.",
          "MAOİ'lerle eşzamanlı kullanım ve son 14 gün içinde MAOİ kullanımı.",
          "Pimozid ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Lustral KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yemeklerle Birlikte veya Tok Uygulama",
            "detay": "Bulantı ve GİS rahatsızlığını azaltmak için günün aynı saatinde (genellikle sabah veya akşam hastanın toleransına göre) düzenli uygulanır."
          },
          {
            "baslik": "İshal ve Hidrasyon Takibi",
            "detay": "İlk haftalarda sık görülen diyare nedeniyle sıvı alımı ve elektrolit dengesi izlenmelidir."
          },
          {
            "baslik": "Kademeli Kesilme Eğitimi",
            "detay": "İlacın aniden bırakılmaması, kesilecekse hekim planıyla azaltılması gerektiği vurgulanır."
          }
        ],
        "kaynak": "TİTCK Lustral KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Ruhsal Durum ve İntihar Riski",
            "zamanlama": "İlk 2–4 hafta ve doz değişimlerinde",
            "dikkatEdilecekler": "Akatizi, ajitasyon, uyku bozukluğu, intihar düşüncesi."
          },
          {
            "parametre": "GİS Toleransı ve Serum Sodyum",
            "zamanlama": "İlk haftalarda; yaşlılarda periyodik",
            "dikkatEdilecekler": "İnatçı ishal, dehidratasyon; yaşlılarda konfüzyon/hiponatremi."
          },
          {
            "parametre": "Kanama / INR",
            "zamanlama": "Antikoagülan kullananlarda başlangıç ve doz değişimi",
            "dikkatEdilecekler": "Ekimoz, epistaksis, melena ve INR artışı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Lustral — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Viatris İlaçları Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB06 (Sertraline)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB06",
            "dogrulamaNotu": "ATC kodu (N06AB06) ve WHO DDD bilgisi (50 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Sertraline Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=sertraline",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Sertraline Clinical Pharmacology, Safety and Nursing Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=sertraline%20nursing%20monitoring%20QT%20diarrhea%20serotonin%20syndrome",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "200 mg/gün",
        "cocukMaksDoz": "Yalnızca OKB'de 6–17 yaş: 200 mg/gün (6–12 yaşta 25 mg ile başlanır); diğer endikasyonlarda önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekle alınabilir",
        "enSikYanEtkiler": [
          "İshal / bulantı",
          "Uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "selectra-sertralin",
      "ticariAd": "Selectra",
      "etkenMadde": "Sertralin (Sertralin hidroklorür)",
      "etkenMaddeId": "sertralin",
      "ruhsatSahibi": "Sanovel İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Lustral",
          "firma": "Viatris İlaçları",
          "kayitId": "lustral-sertralin"
        },
        {
          "ad": "Misol",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Seralin",
          "firma": "Sanofi/ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB06",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB06 — Sertralin"
        ],
        "whoDdd": "50 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB06",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (25 mg, 50 mg, 100 mg)",
        "detay": "Düşük doz başlangıç titrasyonunu kolaylaştıran 25 mg seçeneğini de içeren film kaplı tablet formlarıdır.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 mg Film Tablet",
            "bilesim": "25 mg sertraline eşdeğer sertralin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "50 mg Film Tablet",
            "bilesim": "50 mg sertraline eşdeğer sertralin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "100 mg Film Tablet",
            "bilesim": "100 mg sertraline eşdeğer sertralin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresyon ve OKB (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde tek doz 50 mg başlangıç; haftalık değerlendirmeyle maksimum günde 200 mg."
          },
          {
            "durum": "Panik Bozukluk, TSSB, Sosyal Fobi",
            "kubBilgisi": "KÜB'de ilk hafta günde 25 mg ile başlanıp ardından günde 50 mg'a çıkıldığı (maksimum 200 mg/gün) kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresyon tedavisi ve nüks önleme.",
            "dogrulandi": true
          },
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkin ve KÜB yaş sınırındaki pediyatrik OKB.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk, TSSB ve Sosyal Anksiyete",
            "aciklama": "Agorafobili/agorafobisiz panik bozukluk, travma sonrası stres bozukluğu ve sosyal fobi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Selectra KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Nöronal serotonin (5-HT) geri alımını güçlü ve seçici olarak inhibe eder; dopamin ve noradrenalin geri alımı üzerindeki etkisi zayıftır.",
        "farmakokinetikNotlar": [
          "Ortalama eliminasyon yarılanma ömrü yaklaşık 26 saattir (günde tek doz uygulamaya uygundur).",
          "Diğer bazı SSRI'lara kıyasla CYP450 inhibisyon profili daha ılımlıdır (ancak yüksek dozlarda CYP2D6 inhibisyonu görülebilir).",
          "Gıda ile alımı emilim stabilitesini destekler ve GİS yan etkilerini azaltabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "İshal (SSRI'lar arasında görece sık), bulantı, dispepsi, ağız kuruluğu"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Uykusuzluk, sersemlik, baş ağrısı, tremor"
          },
          {
            "sistem": "Üreme / Genel",
            "etkiler": "Ejakülasyon gecikmesi, libido azalması, aşırı terleme"
          }
        ],
        "kaynak": "TİTCK Selectra KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "İntihar Düşüncesi ve Davranışı Riski (≤24 Yaş)",
            "onem": "kritik",
            "aciklama": "Tedavinin ilk haftalarında ve doz artışlarında gençlerde davranış değişikliği ve intihar riski yakından izlenmelidir."
          },
          {
            "baslik": "Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "MAOİ'ler veya diğer serotonerjik ajanlarla birlikte kullanımda ölümcül olabilen serotonin toksisitesi gelişebilir."
          },
          {
            "baslik": "Hiponatremi / Anormal Kanama",
            "onem": "yuksek",
            "aciklama": "Yaşlılarda SIADH'a bağlı hiponatremi ve NSAİİ/antikoagülanlarla birlikte kanama riski artar."
          },
          {
            "baslik": "Kesilme Belirtileri",
            "onem": "orta",
            "aciklama": "Ani kesilmede baş dönmesi, parestezi, ajitasyon ve grip benzeri belirtiler gelişebilir; kademeli azaltılmalıdır."
          }
        ],
        "kaynak": "TİTCK Selectra KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "MAOİ'lerle serotonin sendromu (en az 14 gün arındırma); pimozid ile plazma düzeyi artışı."
          },
          {
            "grup": "Varfarin, Aspirin, NSAİİ'ler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Trombosit serotonin azalması ve INR yükselmesi nedeniyle kanama riski."
          },
          {
            "grup": "Serotonerjik Ajanlar (Tramadol, Triptanlar, Lityum)",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Serotonin sendromu riskini artırır."
          }
        ],
        "kaynak": "TİTCK Selectra KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Sertraline veya yardımcı maddelere aşırı duyarlılık.",
          "MAOİ'lerle eşzamanlı kullanım ve son 14 gün içinde MAOİ kullanımı.",
          "Pimozid ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Selectra KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yemeklerle Birlikte veya Tok Uygulama",
            "detay": "Bulantı ve GİS rahatsızlığını azaltmak için günün aynı saatinde (genellikle sabah veya akşam hastanın toleransına göre) düzenli uygulanır."
          },
          {
            "baslik": "İshal ve Hidrasyon Takibi",
            "detay": "İlk haftalarda sık görülen diyare nedeniyle sıvı alımı ve elektrolit dengesi izlenmelidir."
          },
          {
            "baslik": "Kademeli Kesilme Eğitimi",
            "detay": "İlacın aniden bırakılmaması, kesilecekse hekim planıyla azaltılması gerektiği vurgulanır."
          }
        ],
        "kaynak": "TİTCK Selectra KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Ruhsal Durum ve İntihar Riski",
            "zamanlama": "İlk 2–4 hafta ve doz değişimlerinde",
            "dikkatEdilecekler": "Akatizi, ajitasyon, uyku bozukluğu, intihar düşüncesi."
          },
          {
            "parametre": "GİS Toleransı ve Serum Sodyum",
            "zamanlama": "İlk haftalarda; yaşlılarda periyodik",
            "dikkatEdilecekler": "İnatçı ishal, dehidratasyon; yaşlılarda konfüzyon/hiponatremi."
          },
          {
            "parametre": "Kanama / INR",
            "zamanlama": "Antikoagülan kullananlarda başlangıç ve doz değişimi",
            "dikkatEdilecekler": "Ekimoz, epistaksis, melena ve INR artışı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Selectra — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanovel İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB06 (Sertraline)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB06",
            "dogrulamaNotu": "ATC kodu (N06AB06) ve WHO DDD bilgisi (50 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Sertraline Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=sertraline",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Sertraline Clinical Pharmacology, Safety and Nursing Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=sertraline%20nursing%20monitoring%20QT%20diarrhea%20serotonin%20syndrome",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "200 mg/gün",
        "cocukMaksDoz": "Yalnızca OKB'de 6–17 yaş: 200 mg/gün (6–12 yaşta 25 mg ile başlanır); diğer endikasyonlarda önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekle alınabilir",
        "enSikYanEtkiler": [
          "İshal / bulantı",
          "Uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "cipralex-essitalopram",
      "ticariAd": "Cipralex",
      "etkenMadde": "Essitalopram (Essitalopram oksalat)",
      "etkenMaddeId": "essitalopram",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Citoles",
          "firma": "Abdi İbrahim",
          "kayitId": "citoles-essitalopram"
        },
        {
          "ad": "Secita",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Esmax",
          "firma": "Ali Raif",
          "kayitId": null
        },
        {
          "ad": "Anzyl",
          "firma": "İlko",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB10",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB10 — Essitalopram"
        ],
        "whoDdd": "10 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB10",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (10 mg ve 20 mg)",
        "detay": "Oral kullanım için 10 mg ve 20 mg film kaplı tablet formlarında sunulan referans essitalopram ürünüdür.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg Film Kaplı Tablet",
            "bilesim": "10 mg essitaloprama eşdeğer essitalopram oksalat",
            "ambalaj": "28 ve 56 tablet blister"
          },
          {
            "etiket": "20 mg Film Kaplı Tablet",
            "bilesim": "20 mg essitaloprama eşdeğer essitalopram oksalat",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresyon, Sosyal Anksiyete, YAB (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan doz günde tek doz 10 mg; yanıt değerlendirmesine göre günde en fazla 20 mg (yaşlılarda maks. 10 mg uyarısı bulunur)."
          },
          {
            "durum": "Panik Bozukluk",
            "kubBilgisi": "KÜB'de ilk hafta günde 5 mg başlangıç, ardından 10 mg/gün (maksimum 20 mg/gün) kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde depresyon tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk",
            "aciklama": "Agorafobili veya agorafobisiz panik bozukluk.",
            "dogrulandi": true
          },
          {
            "ad": "Sosyal Anksiyete ve Yaygın Anksiyete Bozukluğu",
            "aciklama": "Sosyal fobi, YAB ve OKB endikasyonları.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Cipralex KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Rasemik sitalopramın aktif S-enantiomeri olup serotonin taşıyıcısını yüksek seçicilikle inhibe eder.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 27–32 saattir.",
          "CYP2C19, CYP3A4 ve CYP2D6 üzerinden metabolize olur; CYP2C19 zayıf metabolize edicilerde ve yaşlılarda (>65 yaş) maksimum günlük doz 10 mg ile sınırlandırılır.",
          "Yüksek dozlarda doza bağımlı QTc uzaması riski taşır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "Bulantı, iştah değişiklikleri, kabızlık veya ishal"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Uykusuzluk, somnolans, baş dönmesi, esneme"
          },
          {
            "sistem": "Üreme / Otonomik",
            "etkiler": "Terleme artışı, libido azalması, anorgazmi/ejakülasyon bozukluğu"
          }
        ],
        "kaynak": "TİTCK Cipralex KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Doza Bağımlı QTc Uzaması ve Torsades de Pointes",
            "onem": "kritik",
            "aciklama": "Konjenital uzun QT sendromu, bradikardi, hipokalemi/hipomagnezemi veya QT uzatan diğer ilaçlarla birlikte kullanımda aritmi riski artar."
          },
          {
            "baslik": "İntihar Düşüncesi Riski (≤24 Yaş) & Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Gençlerde erken dönemde intihar düşüncesi riski ve serotonerjik kombinasyonlarda serotonin sendromu riski."
          },
          {
            "baslik": "Hiponatremi / SIADH",
            "onem": "yuksek",
            "aciklama": "Yaşlı kadın hastalarda ve diüretik kullananlarda sodyum düşüklüğü."
          }
        ],
        "kaynak": "TİTCK Cipralex KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu ve kardiyotoksisite."
          },
          {
            "grup": "QT Aralığını Uzatan İlaçlar (Sınıf IA/III Antiaritmikler, Haloperidol, Siprofloksasin, Makrolidler)",
            "siddet": "Kontrendike / Yüksek Risk",
            "mekanizmaVeEtki": "Aditif QTc uzaması ve ventriküler aritmi riski."
          },
          {
            "grup": "CYP2C19 İnhibitörleri (Omeprazol, Esomeprazol, Fluvoksamin)",
            "siddet": "Önemli",
            "mekanizmaVeEtki": "Essitalopram plazma düzeyini artırabilir."
          }
        ],
        "kaynak": "TİTCK Cipralex KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Essitalopram veya sitaloprama aşırı duyarlılık.",
          "MAOİ'lerle ve pimozid ile eşzamanlı kullanım.",
          "Bilinen QT aralığı uzaması, konjenital uzun QT sendromu veya QT'yi uzatan ilaçlarla birlikte kullanım."
        ],
        "kaynak": "TİTCK Cipralex KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kardiyak Öykü ve Elektrolit Kontrolü",
            "detay": "Kardiyak öyküsü olanlarda veya yaşlılarda tedavi öncesi EKG ve serum K+/Mg2+ kontrolü hekimle koordine edilmelidir."
          },
          {
            "baslik": "Oral Damla Kullanımında Hassas Ölçüm",
            "detay": "Damla formunda damlalık dik tutularak tam damla sayısı sayılmalı, su/meyve suyu ile karıştırılmalıdır."
          },
          {
            "baslik": "Yaşlılarda Doz Sınırı Farkındalığı",
            "detay": "65 yaş üstü hastalarda 10 mg üzeri dozların QTc nedeniyle uygun görülmediği bilinmelidir."
          }
        ],
        "kaynak": "TİTCK Cipralex KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG (QTc) ve Elektrolitler",
            "zamanlama": "Kardiyak riskli hastalarda başlangıç ve doz artışında",
            "dikkatEdilecekler": "Çarpıntı, senkop, QTc >450–500 ms bulguları."
          },
          {
            "parametre": "Davranışsal Değişim ve İntihar Riski",
            "zamanlama": "İlk 1–4 hafta",
            "dikkatEdilecekler": "Anksiyete artışı, akatizi, intihar düşüncesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Cipralex — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB10 (Escitalopram)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB10",
            "dogrulamaNotu": "ATC kodu (N06AB10) ve WHO DDD bilgisi (10 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Escitalopram Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=escitalopram",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Escitalopram Safety, QTc Risk and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=escitalopram%20QTc%20prolongation%20nursing%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün (65 yaş üstü: 10 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekten bağımsız",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "citoles-essitalopram",
      "ticariAd": "Citoles",
      "etkenMadde": "Essitalopram (Essitalopram oksalat)",
      "etkenMaddeId": "essitalopram",
      "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Cipralex",
          "firma": "Lundbeck İlaç",
          "kayitId": "cipralex-essitalopram"
        },
        {
          "ad": "Secita",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Esram",
          "firma": "ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB10",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB10 — Essitalopram"
        ],
        "whoDdd": "10 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB10",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (5, 10, 20 mg) ve Oral damla (10 mg/ml)",
        "detay": "Düşük doz 5 mg tablet ve titrasyona uygun 10 mg/ml oral damla çözelti formlarına da sahip eşdeğer üründür.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg / 10 mg / 20 mg Film Tablet",
            "bilesim": "5, 10 veya 20 mg essitalopram",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "10 mg/ml Oral Damla",
            "bilesim": "1 ml (yaklaşık 20 damla) = 10 mg essitalopram",
            "ambalaj": "Damlalıklı şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresyon, Sosyal Anksiyete, YAB (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan doz günde tek doz 10 mg; yanıt değerlendirmesine göre günde en fazla 20 mg (yaşlılarda maks. 10 mg uyarısı bulunur)."
          },
          {
            "durum": "Panik Bozukluk",
            "kubBilgisi": "KÜB'de ilk hafta günde 5 mg başlangıç, ardından 10 mg/gün (maksimum 20 mg/gün) kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde depresyon tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk",
            "aciklama": "Agorafobili veya agorafobisiz panik bozukluk.",
            "dogrulandi": true
          },
          {
            "ad": "Sosyal Anksiyete ve Yaygın Anksiyete Bozukluğu",
            "aciklama": "Sosyal fobi, YAB ve OKB endikasyonları.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Citoles KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Rasemik sitalopramın aktif S-enantiomeri olup serotonin taşıyıcısını yüksek seçicilikle inhibe eder.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 27–32 saattir.",
          "CYP2C19, CYP3A4 ve CYP2D6 üzerinden metabolize olur; CYP2C19 zayıf metabolize edicilerde ve yaşlılarda (>65 yaş) maksimum günlük doz 10 mg ile sınırlandırılır.",
          "Yüksek dozlarda doza bağımlı QTc uzaması riski taşır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Gastrointestinal",
            "etkiler": "Bulantı, iştah değişiklikleri, kabızlık veya ishal"
          },
          {
            "sistem": "Merkezi Sinir Sistemi",
            "etkiler": "Uykusuzluk, somnolans, baş dönmesi, esneme"
          },
          {
            "sistem": "Üreme / Otonomik",
            "etkiler": "Terleme artışı, libido azalması, anorgazmi/ejakülasyon bozukluğu"
          }
        ],
        "kaynak": "TİTCK Citoles KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Doza Bağımlı QTc Uzaması ve Torsades de Pointes",
            "onem": "kritik",
            "aciklama": "Konjenital uzun QT sendromu, bradikardi, hipokalemi/hipomagnezemi veya QT uzatan diğer ilaçlarla birlikte kullanımda aritmi riski artar."
          },
          {
            "baslik": "İntihar Düşüncesi Riski (≤24 Yaş) & Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Gençlerde erken dönemde intihar düşüncesi riski ve serotonerjik kombinasyonlarda serotonin sendromu riski."
          },
          {
            "baslik": "Hiponatremi / SIADH",
            "onem": "yuksek",
            "aciklama": "Yaşlı kadın hastalarda ve diüretik kullananlarda sodyum düşüklüğü."
          }
        ],
        "kaynak": "TİTCK Citoles KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu ve kardiyotoksisite."
          },
          {
            "grup": "QT Aralığını Uzatan İlaçlar (Sınıf IA/III Antiaritmikler, Haloperidol, Siprofloksasin, Makrolidler)",
            "siddet": "Kontrendike / Yüksek Risk",
            "mekanizmaVeEtki": "Aditif QTc uzaması ve ventriküler aritmi riski."
          },
          {
            "grup": "CYP2C19 İnhibitörleri (Omeprazol, Esomeprazol, Fluvoksamin)",
            "siddet": "Önemli",
            "mekanizmaVeEtki": "Essitalopram plazma düzeyini artırabilir."
          }
        ],
        "kaynak": "TİTCK Citoles KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Essitalopram veya sitaloprama aşırı duyarlılık.",
          "MAOİ'lerle ve pimozid ile eşzamanlı kullanım.",
          "Bilinen QT aralığı uzaması, konjenital uzun QT sendromu veya QT'yi uzatan ilaçlarla birlikte kullanım."
        ],
        "kaynak": "TİTCK Citoles KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kardiyak Öykü ve Elektrolit Kontrolü",
            "detay": "Kardiyak öyküsü olanlarda veya yaşlılarda tedavi öncesi EKG ve serum K+/Mg2+ kontrolü hekimle koordine edilmelidir."
          },
          {
            "baslik": "Oral Damla Kullanımında Hassas Ölçüm",
            "detay": "Damla formunda damlalık dik tutularak tam damla sayısı sayılmalı, su/meyve suyu ile karıştırılmalıdır."
          },
          {
            "baslik": "Yaşlılarda Doz Sınırı Farkındalığı",
            "detay": "65 yaş üstü hastalarda 10 mg üzeri dozların QTc nedeniyle uygun görülmediği bilinmelidir."
          }
        ],
        "kaynak": "TİTCK Citoles KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG (QTc) ve Elektrolitler",
            "zamanlama": "Kardiyak riskli hastalarda başlangıç ve doz artışında",
            "dikkatEdilecekler": "Çarpıntı, senkop, QTc >450–500 ms bulguları."
          },
          {
            "parametre": "Davranışsal Değişim ve İntihar Riski",
            "zamanlama": "İlk 1–4 hafta",
            "dikkatEdilecekler": "Anksiyete artışı, akatizi, intihar düşüncesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Citoles — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Abdi İbrahim İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB10 (Escitalopram)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB10",
            "dogrulamaNotu": "ATC kodu (N06AB10) ve WHO DDD bilgisi (10 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Escitalopram Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=escitalopram",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Escitalopram Safety, QTc Risk and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=escitalopram%20QTc%20prolongation%20nursing%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün (65 yaş üstü: 10 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); yemekten bağımsız",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "cipram-sitalopram",
      "ticariAd": "Cipram",
      "etkenMadde": "Sitalopram (Sitalopram hidrobromür)",
      "etkenMaddeId": "sitalopram",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Eslopram / diğer jenerikler",
          "firma": "TİTCK güncel muadilleri",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB04 — Sitalopram"
        ],
        "whoDdd": "20 mg (Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (20 mg)",
        "detay": "20 mg sitaloprama eşdeğer sitalopram hidrobromür içeren çentikli film kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "20 mg Film Kaplı Tablet",
            "bilesim": "20 mg sitaloprama eşdeğer sitalopram HBr",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç günde tek doz 20 mg; QT riski nedeniyle yetişkinlerde maksimum günlük doz 40 mg, 65 yaş üstü ve karaciğer yetmezliğinde maksimum 20 mg olarak sınırlandırılmıştır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresif dönemlerin tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk",
            "aciklama": "Agorafobili veya agorafobisiz panik bozukluk.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Cipram KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Rasemik seçici serotonin geri alım inhibitörüdür; histaminik, muskarinik ve adrenerjik reseptör afinitesi düşüktür.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 35 saattir.",
          "40 mg/gün üzerinde QTc uzaması riski belirgin arttığı için üst doz kısıtlaması uygulanır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Genel / GİS",
            "etkiler": "Ağız kuruluğu, bulantı, terleme artışı"
          },
          {
            "sistem": "MSS / Cinsel",
            "etkiler": "Uykululuk veya uykusuzluk, titreme, cinsel işlev bozukluğu"
          }
        ],
        "kaynak": "TİTCK Cipram KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Doza Bağımlı QTc Uzaması (Üst Sınır 40 mg/gün)",
            "onem": "kritik",
            "aciklama": "40 mg/gün üzeri dozlarda (yaşlılarda 20 mg/gün üzeri) ciddi ventriküler aritmi riski artar."
          },
          {
            "baslik": "Serotonin Sendromu ve Hiponatremi",
            "onem": "kritik",
            "aciklama": "Serotonerjik etkileşim ve yaşlılarda SIADH riski."
          }
        ],
        "kaynak": "TİTCK Cipram KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Uzatan İlaçlar, MAOİ'ler, Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Torsades de Pointes veya serotonin sendromu riski."
          },
          {
            "grup": "Simetidin / Omeprazol (CYP2C19 İnhibitörleri)",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Sitalopram düzeyini artırabilir (maks. 20 mg önerilir)."
          }
        ],
        "kaynak": "TİTCK Cipram KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "MAOİ'ler ve pimozid ile eşzamanlı kullanım.",
          "Konjenital uzun QT sendromu veya bilinen QT uzaması.",
          "QT uzatan ilaçlarla birlikte kullanım."
        ],
        "kaynak": "TİTCK Cipram KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Maksimum Doz Güvenliği",
            "detay": "Yetişkinlerde 40 mg, 65 yaş üstünde 20 mg üst sınırının aşılmadığı doğrulanmalıdır."
          },
          {
            "baslik": "Kardiyak Semptom Gözlemi",
            "detay": "Baş dönmesi, çarpıntı veya bayılma şikayetleri derhal hekime bildirilmelidir."
          }
        ],
        "kaynak": "TİTCK Cipram KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG / QTc ve Serum Elektrolitleri",
            "zamanlama": "Riskli olgularda başlangıçta ve doz değişikliğinde",
            "dikkatEdilecekler": "Hipokalemi, hipomagnezemi, QTc uzaması."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Cipram — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB04 (Citalopram)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB04",
            "dogrulamaNotu": "ATC kodu (N06AB04) ve WHO DDD bilgisi (20 mg (Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Citalopram Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=citalopram",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Citalopram Cardiac Safety and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=citalopram%20QT%20prolongation%20dose%20limit%2040%20mg%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "40 mg/gün (65 yaş üstü ve karaciğer yetmezliğinde 20 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam)",
        "enSikYanEtkiler": [
          "Ağız kuruluğu",
          "Bulantı / terleme artışı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "paxera-paroksetin",
      "ticariAd": "Paxera",
      "etkenMadde": "Paroksetin (Paroksetin hidroklorür)",
      "etkenMaddeId": "paroksetin",
      "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Paxil",
          "firma": "GSK / ilgili ruhsat",
          "kayitId": null
        },
        {
          "ad": "Seroxat",
          "firma": "GSK",
          "kayitId": null
        },
        {
          "ad": "Xetanor",
          "firma": "Actavis / Teva",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB05 — Paroksetin"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (10, 20, 30, 40 mg)",
        "detay": "Kademeli doz artış ve azaltımına imkan veren 10, 20, 30 ve 40 mg tablet formları bulunur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg / 20 mg / 30 mg / 40 mg Tablet",
            "bilesim": "Belirtilen dozlara eşdeğer paroksetin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de olağan doz günde tek doz 20 mg; maksimum 50 mg/gün."
          },
          {
            "durum": "OKB, Panik, Sosyal Fobi, TSSB",
            "kubBilgisi": "KÜB'de genellikle 20 mg/gün (panikte 10 mg başlangıç); OKB'de maks. 60 mg, diğer endikasyonlarda 40–50 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresyon tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "OKB, Panik Bozukluk, Sosyal Anksiyete, YAB ve TSSB",
            "aciklama": "Geniş anksiyete ve travma spektrumu endikasyonları.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Paxera KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Çok güçlü seçici serotonin geri alım inhibitörüdür; diğer SSRI'lara kıyasla hafif muskarinik antikolinerjik etkiye de sahiptir.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 21 saattir ve aktif metaboliti yoktur; bu nedenle kesilme sendromu SSRI'lar içinde en belirgin ajanlardandır.",
          "Güçlü bir CYP2D6 inhibitörüdür (tamoksifen aktivasyonunu belirgin şekilde azaltabilir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Antikolinerjik / MSS",
            "etkiler": "Somnolans, ağız kuruluğu, kabızlık, terleme, baş dönmesi"
          },
          {
            "sistem": "Metabolik / Cinsel",
            "etkiler": "Kilo artışı, libido azalması, erektil/ejakülatör disfonksiyon"
          }
        ],
        "kaynak": "TİTCK Paxera KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Kesilme (Yoksunluk) Belirtileri",
            "onem": "yuksek",
            "aciklama": "Bir dozun bile atlanması veya ani kesilme baş dönmesi, elektrik çarpması hissi, anksiyete ve uykusuzluğa yol açabilir."
          },
          {
            "baslik": "Gebelikte Kardiyak Malformasyon Riski",
            "onem": "kritik",
            "aciklama": "İlk trimester maruziyetinde konjenital kardiyak septal defekt riski nedeniyle gebelikte zorunlu olmadıkça kaçınılmalıdır."
          },
          {
            "baslik": "CYP2D6 / Tamoksifen Etkileşimi",
            "onem": "yuksek",
            "aciklama": "Tamoksifenin aktif metaboliti endoksifene dönüşümünü inhibe ederek onkolojik etkinliği azaltabilir."
          }
        ],
        "kaynak": "TİTCK Paxera KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler, Tiyoridazin, Pimozid",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu ve ciddi kardiyak aritmi riski."
          },
          {
            "grup": "Tamoksifen",
            "siddet": "Ciddi Etkileşim (Kaçınılmalı)",
            "mekanizmaVeEtki": "Güçlü CYP2D6 inhibisyonu nedeniyle tamoksifen etkinliğinde azalma."
          },
          {
            "grup": "Metoprolol, TSA, Risperidon, Varfarin/NSAİİ",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "İlaç düzeylerinde yükselme ve kanama riski artışı."
          }
        ],
        "kaynak": "TİTCK Paxera KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Paroksetine aşırı duyarlılık.",
          "MAOİ'lerle ve tiyoridazin/pimozid ile birlikte kullanım."
        ],
        "kaynak": "TİTCK Paxera KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Tok Karnına Uygulama",
            "detay": "Bulantıyı azaltmak için sabah kahvaltısı ile alınır; sedasyon belirginse hekimle akşam saati görüşülür."
          },
          {
            "baslik": "Kesinlikle Aniden Kesilmemeli",
            "detay": "Hasta taburculuk eğitiminde ilacın yavaş azaltılmadan bırakılmaması gerektiği önemle anlatılır."
          }
        ],
        "kaynak": "TİTCK Paxera KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kesilme Belirtileri ve Tedavi Uyumu",
            "zamanlama": "Doz azaltımında ve takipte",
            "dikkatEdilecekler": "Vertigo, parestezi, irritabilite, uykusuzluk."
          },
          {
            "parametre": "Kilo ve Antikolinerjik Bulgular",
            "zamanlama": "İzlem vizitlerinde",
            "dikkatEdilecekler": "Kabızlık, kilo alımı, idrar retansiyonu (yaşlılarda)."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Paxera — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Ali Raif İlaç San. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB05 (Paroxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB05",
            "dogrulamaNotu": "ATC kodu (N06AB05) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Paroxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=paroxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Paroxetine Discontinuation, Interactions and Safety Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=paroxetine%20discontinuation%20syndrome%20anticholinergic%20CYP2D6%20pregnancy",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "50 mg/gün (OKB ve panik bozuklukta 60 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah kahvaltıyla birlikte",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Bulantı / ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "faverin-fluvoksamin",
      "ticariAd": "Faverin",
      "etkenMadde": "Fluvoksamin (Fluvoksamin maleat)",
      "etkenMaddeId": "fluvoksamin",
      "ruhsatSahibi": "Abbott Laboratuarları İth. İhr. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Seçici Serotonin Geri Alım İnhibitörleri (SSRI)",
      "atcKodu": {
        "kod": "N06AB08",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AB — SSRI",
          "N06AB08 — Fluvoksamin"
        ],
        "whoDdd": "100 mg (0.1 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB08",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (50 mg ve 100 mg)",
        "detay": "50 mg ve 100 mg fluvoksamin maleat içeren film kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg Film Tablet",
            "bilesim": "50 mg fluvoksamin maleat",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "100 mg Film Tablet",
            "bilesim": "100 mg fluvoksamin maleat",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresyon ve OKB (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç genellikle gece 50 mg (veya 100 mg); OKB'de günlük 100–300 mg aralığı (150 mg üzeri bölünmüş dozlarda)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "Yetişkin ve çocuk/ergen OKB tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresyon tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Faverin KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin geri alımını seçici olarak inhibe eder ve sigma-1 reseptör agonizması gösterir.",
        "farmakokinetikNotlar": [
          "CYP1A2 ve CYP2C19 enzimlerinin çok güçlü inhibitörüdür; çok sayıda ilaçla ciddi metabolik etkileşime girer."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı (en sık), somnolans, baş ağrısı, sinirlilik, iştahsızlık"
          }
        ],
        "kaynak": "TİTCK Faverin KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Güçlü CYP1A2 / CYP2C19 İnhibisyonuna Bağlı Toksisite",
            "onem": "kritik",
            "aciklama": "Tizanidin, ramelteon, klozapin, olanzapin, teofilin ve kafein düzeylerini tehlikeli ölçüde yükseltebilir."
          },
          {
            "baslik": "İntihar Riski ve Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "SSRI sınıf uyarısı geçerlidir."
          }
        ],
        "kaynak": "TİTCK Faverin KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Tizanidin, MAOİ'ler, Pimozid, Tiyoridazin",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Tizanidin maruziyetini katlayarak ağır hipotansiyon/sedasyon oluşturur; MAOİ ile serotonin sendromu."
          },
          {
            "grup": "Klozapin, Olanzapin, Teofilin, Varfarin",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "CYP1A2/2C19 inhibisyonu nedeniyle plazma düzeyleri belirgin yükselir."
          }
        ],
        "kaynak": "TİTCK Faverin KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Fluvoksamine aşırı duyarlılık.",
          "Tizanidin ve MAOİ'lerle eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Faverin KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "İlaç Listesi Çapraz Kontrolü",
            "detay": "Özellikle klozapin, teofilin, kas gevşeticiler (tizanidin) ve yoğun kafein tüketimi sorgulanmalıdır."
          },
          {
            "baslik": "Akşam Uygulaması",
            "detay": "Sedasyon ve bulantıyı azaltmak için tek dozlar genellikle akşam uygulanır."
          }
        ],
        "kaynak": "TİTCK Faverin KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "İlaç Etkileşim ve Toksisite Bulguları",
            "zamanlama": "Eşzamanlı ilaç başlandığında",
            "dikkatEdilecekler": "Aşırı sedasyon, hipotansiyon, taşikardi (teofilin/klozapin toksisitesi)."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Faverin — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Abbott Laboratuarları İth. İhr. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AB08 (Fluvoxamine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AB08",
            "dogrulamaNotu": "ATC kodu (N06AB08) ve WHO DDD bilgisi (100 mg (0.1 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Fluvoxamine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=fluvoxamine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Fluvoxamine Pharmacokinetic Interactions and OCD Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=fluvoxamine%20CYP1A2%20CYP2C19%20drug%20interactions%20OCD%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "300 mg/gün (150 mg üzeri dozlar bölünerek)",
        "cocukMaksDoz": "Yalnızca OKB'de 8 yaş ve üzeri: 200 mg/gün",
        "kullanimSaati": "Tek doz ise akşam / yatmadan önce; 150 mg üzerinde sabah-akşam 2 doza bölünür",
        "enSikYanEtkiler": [
          "Bulantı",
          "Uyku hali"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "efexor-xr-venlafaksin",
      "ticariAd": "Efexor XR",
      "etkenMadde": "Venlafaksin (Venlafaksin hidroklorür)",
      "etkenMaddeId": "venlafaksin",
      "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Sulinex XR",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Venegis XR",
          "firma": "Abdi İbrahim",
          "kayitId": null
        },
        {
          "ad": "Faxiven XR",
          "firma": "Ali Raif",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Serotonin-Noradrenalin Geri Alım İnhibitörleri (SNRI)",
      "atcKodu": {
        "kod": "N06AX16",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX16 — Venlafaksin"
        ],
        "whoDdd": "100 mg (0.1 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX16",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı mikropellet kapsül (37.5, 75, 150 mg)",
        "detay": "Yavaş salımlı mikropellet içeren sert kapsül formu.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "37.5 mg / 75 mg / 150 mg XR Kapsül",
            "bilesim": "Belirtilen dozlara eşdeğer venlafaksin HCl",
            "ambalaj": "28 kapsül blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresyon, YAB, Sosyal Fobi, Panik",
            "kubBilgisi": "KÜB'de XR formu için olağan başlangıç günde 1 kez 75 mg (panikte 37.5 mg); yanıt göre kademeli olarak genellikle maks. 225 mg/gün (ağır depresyonda yatanlarda klinik sınırlarla daha yüksek)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Tedavi ve nüksün önlenmesi.",
            "dogrulandi": true
          },
          {
            "ad": "Yaygın Anksiyete, Sosyal Anksiyete ve Panik Bozukluk",
            "aciklama": "Anksiyete spektrumu endikasyonları.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Efexor XR KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Düşük dozlarda ağırlıklı serotonin, orta-yüksek dozlarda hem serotonin hem noradrenalin geri alımını inhibe eder.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti O-desmetilvenlafaksinin yarılanma ömrü ~11 saattir; XR mikropellet kapsül günde tek doz kullanım sağlar.",
          "Doz bağımlı kan basıncı artışı yapabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Otonomik / KVS",
            "etkiler": "Terleme, kalp hızı artışı, kan basıncında yükselme"
          },
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı, ağız kuruluğu, kabızlık, uykusuzluk, baş dönmesi, cinsel işlev bozukluğu"
          }
        ],
        "kaynak": "TİTCK Efexor XR KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Sürekli Hipertansiyon Riski",
            "onem": "yuksek",
            "aciklama": "Özellikle 150–225 mg/gün ve üzeri dozlarda sistolik/diyastolik kan basıncında kalıcı yükselme gelişebilir."
          },
          {
            "baslik": "Ciddi Kesilme Sendromu",
            "onem": "yuksek",
            "aciklama": "Kısa yarılanma ömrü nedeniyle gecikmiş veya atlanmış bir dozda bile baş dönmesi, elektriklenme hissi, bulantı ve anksiyete görülebilir."
          },
          {
            "baslik": "İntihar Riski & Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Gençlerde intihar düşüncesi artışı ve serotonerjik toksisite riski."
          }
        ],
        "kaynak": "TİTCK Efexor XR KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ağır serotonin sendromu ve hipertansif kriz riski (en az 14 gün ara)."
          },
          {
            "grup": "Diğer Serotonerjik İlaçlar / Antikoagülanlar",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Serotonin sendromu ve kanama riski artışı."
          }
        ],
        "kaynak": "TİTCK Efexor XR KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Venlafaksine aşırı duyarlılık.",
          "MAOİ'lerle eşzamanlı kullanım.",
          "Kontrolsüz yüksek hipertansiyon (KÜB uyarısı)."
        ],
        "kaynak": "TİTCK Efexor XR KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kapsüller Çiğnenmemeli ve Ezilmemeli",
            "detay": "Uzatılmış salımlı mikropellet kapsül bütün olarak yemekle birlikte yutulmalıdır."
          },
          {
            "baslik": "Düzenli Tansiyon Ölçümü",
            "detay": "Özellikle doz artışlarında kan basıncı ve nabız düzenli izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Efexor XR KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı ve Nabız",
            "zamanlama": "Başlangıçta, doz artışlarında ve periyodik",
            "dikkatEdilecekler": "Sürekli TA yüksekliği, taşikardi."
          },
          {
            "parametre": "Kesilme Semptomları",
            "zamanlama": "Doz atlandığında veya azaltmada",
            "dikkatEdilecekler": "Vertigo, 'beyin şoku' hissi, ajitasyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Efexor XR — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Viatris İlaçları Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX16 (Venlafaxine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX16",
            "dogrulamaNotu": "ATC kodu (N06AX16) ve WHO DDD bilgisi (100 mg (0.1 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Venlafaxine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=venlafaxine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Venlafaxine Blood Pressure, Discontinuation and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=venlafaxine%20hypertension%20discontinuation%20syndrome%20nursing%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "225 mg/gün (XR form; yatan ağır hastalarda hekim kararıyla daha yüksek)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah yemekle birlikte; kapsül bütün yutulur",
        "enSikYanEtkiler": [
          "Bulantı",
          "Terleme artışı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "cymbalta-duloksetin",
      "ticariAd": "Cymbalta",
      "etkenMadde": "Duloksetin (Duloksetin hidroklorür)",
      "etkenMaddeId": "duloksetin",
      "ruhsatSahibi": "Lilly İlaç Ticaret Limited Şirketi",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Duxet",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Duloxx",
          "firma": "Abdi İbrahim",
          "kayitId": null
        },
        {
          "ad": "Nexetin",
          "firma": "ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Serotonin-Noradrenalin Geri Alım İnhibitörleri (SNRI)",
      "atcKodu": {
        "kod": "N06AX21",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX21 — Duloksetin"
        ],
        "whoDdd": "60 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX21",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Gastro-rezistan sert kapsül (30 mg ve 60 mg)",
        "detay": "Enterik kaplı mikropellet içeren 30 mg ve 60 mg sert kapsül.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "30 mg Gastro-Rezistan Kapsül",
            "bilesim": "30 mg duloksetine eşdeğer duloksetin HCl",
            "ambalaj": "28 kapsül blister"
          },
          {
            "etiket": "60 mg Gastro-Rezistan Kapsül",
            "bilesim": "60 mg duloksetine eşdeğer duloksetin HCl",
            "ambalaj": "28 kapsül blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresyon ve YAB (Yetişkin)",
            "kubBilgisi": "KÜB'de günde tek doz 60 mg (uyum için ilk hafta 30 mg başlanabilir); maksimum 120 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk ve Yaygın Anksiyete Bozukluğu",
            "aciklama": "Psikiyatrik ana endikasyonlar.",
            "dogrulandi": true
          },
          {
            "ad": "Diyabetik Periferik Nöropatik Ağrı / Fibromiyalji",
            "aciklama": "Kronik nöropatik ve kas-iskelet ağrıları (form/endikasyona göre).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Cymbalta KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin ve noradrenalin geri alımını dengeli biçimde inhibe eder; mide asidinden korumak için gastro-rezistan (enterik) kaplı pelletlerle sunulur.",
        "farmakokinetikNotlar": [
          "CYP1A2 ve CYP2D6 ile metabolize olur ve orta düzeyde CYP2D6 inhibitörüdür.",
          "Alkolle birlikte karaciğer toksisitesi riski artar."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı, ağız kuruluğu, kabızlık, iştah azalması, somnolans/insomni, baş dönmesi"
          },
          {
            "sistem": "Otonomik",
            "etkiler": "Terleme artışı, idrar yapmada hafif zorluk"
          }
        ],
        "kaynak": "TİTCK Cymbalta KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Hepatotoksisite",
            "onem": "kritik",
            "aciklama": "Transaminaz yüksekliği, kolestatik sarılık ve nadiren fatal karaciğer yetmezliği bildirilmiştir; karaciğer yetmezliğinde ve ağır alkol kullanımında kontrendikedir."
          },
          {
            "baslik": "Ortostatik Hipotansiyon ve Senkop",
            "onem": "yuksek",
            "aciklama": "Özellikle ilk hafta ve doz artışlarında düşmeye yol açabilir."
          }
        ],
        "kaynak": "TİTCK Cymbalta KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Güçlü CYP1A2 İnhibitörleri (Fluvoksamin, Siprofloksasin)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu ve duloksetin düzeyinde çok yüksek artış."
          },
          {
            "grup": "Alkol ve Hepatotoksik Ajanlar",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Ağır karaciğer hasarı riski."
          }
        ],
        "kaynak": "TİTCK Cymbalta KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Karaciğer yetmezliğine yol açan karaciğer hastalığı.",
          "Şiddetli böbrek yetmezliği (CrCl <30 ml/dk).",
          "MAOİ'ler ve güçlü CYP1A2 inhibitörleri ile birlikte kullanım.",
          "Kontrolsüz hipertansiyon."
        ],
        "kaynak": "TİTCK Cymbalta KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Gastro-Rezistan Kapsül Bütünlüğü",
            "detay": "Kapsüller açılmamalı, ezilmemeli veya çiğnenmemelidir (enterik kaplama bozulursa mide iritasyonu ve ilaç yıkımı olur)."
          },
          {
            "baslik": "Alkol ve Karaciğer Belirtileri Eğitimi",
            "detay": "Alkol tüketiminden kaçınılması, sarılık, koyu idrar veya sağ üst kadran ağrısı gelişirse hekime başvurulması öğretilir."
          }
        ],
        "kaynak": "TİTCK Cymbalta KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Karaciğer Enzimleri (ALT/AST) ve Tansiyon",
            "zamanlama": "Başlangıçta ve semptom/doz artışında",
            "dikkatEdilecekler": "Sarılık, kaşıntı, ortostatik baş dönmesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Cymbalta — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lilly İlaç Ticaret Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX21 (Duloxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX21",
            "dogrulamaNotu": "ATC kodu (N06AX21) ve WHO DDD bilgisi (60 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Duloxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=duloxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Duloxetine Hepatic Safety, Blood Pressure and Nursing Care",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=duloxetine%20hepatotoxicity%20orthostatic%20hypotension%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "120 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah önerilir); bulantıyı azaltmak için yemekle",
        "enSikYanEtkiler": [
          "Bulantı",
          "Ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "remeron-mirtazapin",
      "ticariAd": "Remeron",
      "etkenMadde": "Mirtazapin",
      "etkenMaddeId": "mirtazapin",
      "ruhsatSahibi": "Organon Turkey İlaçları Limited Şirketi",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Redepra",
          "firma": "ilgili ruhsat",
          "kayitId": null
        },
        {
          "ad": "Zestat",
          "firma": "ilgili ruhsat",
          "kayitId": null
        },
        {
          "ad": "Mirtel",
          "firma": "ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Noradrenerjik ve Spesifik Serotonerjik Antidepresanlar (NaSSA)",
      "atcKodu": {
        "kod": "N06AX11",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX11 — Mirtazapin"
        ],
        "whoDdd": "30 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX11",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet ve Soltab ağızda dağılan tablet (15 mg, 30 mg)",
        "detay": "15 mg ve 30 mg dozlarında film kaplı ve ağızda dağılan (Soltab) tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "15 mg / 30 mg Film & Soltab Tablet",
            "bilesim": "15 mg veya 30 mg mirtazapin",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de etkili günlük doz 15–45 mg aralığındadır; genellikle gece yatmadan önce tek doz 15 mg veya 30 mg başlanır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Özellikle uykusuzluk ve iştah kaybının eşlik ettiği depresyonlarda sıklıkla tercih edilir.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Remeron KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik alfa-2 otoreseptör ve heteroreseptörlerini bloke ederek noradrenalin ve serotonin salımını artırır; 5-HT2, 5-HT3 ve H1 reseptörlerini antagonize eder.",
        "farmakokinetikNotlar": [
          "H1 blokajına bağlı olarak düşük dozlarda (15 mg) sedasyon belirgindir; yüksek dozlarda noradrenerjik aktivasyon sedasyonu kısmen dengeleyebilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Metabolik",
            "etkiler": "Belirgin uyku hali/sedasyon, iştah artışı, kilo alımı, ağız kuruluğu, baş dönmesi"
          }
        ],
        "kaynak": "TİTCK Remeron KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Agranülositoz / Kemik İliği Baskılanması (Nadir)",
            "onem": "kritik",
            "aciklama": "Ateş, boğaz ağrısı veya enfeksiyon belirtilerinde tam kan sayımı yapılmalıdır."
          },
          {
            "baslik": "Belirgin Sedasyon ve Metabolik Artış",
            "onem": "yuksek",
            "aciklama": "Yaşlılarda düşme riski ve uzun dönemde kilo/lipid artışı."
          }
        ],
        "kaynak": "TİTCK Remeron KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu (en az 14 gün ara)."
          },
          {
            "grup": "Alkol, Benzodiazepinler ve SSS Depresanları",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Aditif sedasyon ve psikomotor bozulma."
          }
        ],
        "kaynak": "TİTCK Remeron KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Mirtazapine aşırı duyarlılık.",
          "MAOİ'lerle eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Remeron KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yatmadan Önce Uygulama",
            "detay": "Güçlü sedatif etki nedeniyle gece yatmadan önce uygulanır; gece kalkışlarda düşme önlemleri alınır."
          },
          {
            "baslik": "Soltab (Ağızda Çözünür) Form Kullanımı",
            "detay": "Tablet kuru elle blisterden çıkarılıp dil üzerine konur, hızla çözünür; kırılmamalıdır."
          }
        ],
        "kaynak": "TİTCK Remeron KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kilo, İştah ve Enfeksiyon Belirtileri",
            "zamanlama": "Düzenli izlemde; ateş/boğaz ağrısı gelişirse acil CBC",
            "dikkatEdilecekler": "Aşırı kilo artışı, gündüz sedasyonu, lökopeni bulguları."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Remeron — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Organon Turkey İlaçları Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX11 (Mirtazapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX11",
            "dogrulamaNotu": "ATC kodu (N06AX11) ve WHO DDD bilgisi (30 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Mirtazapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=mirtazapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Mirtazapine Sedation, Metabolic Effects and Hematologic Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=mirtazapine%20weight%20gain%20sedation%20agranulocytosis%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "45 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, yatmadan önce (sedatif etkisi nedeniyle)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "İştah artışı / kilo alımı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "desyrel-trazodon",
      "ticariAd": "Desyrel",
      "etkenMadde": "Trazodon (Trazodon hidroklorür)",
      "etkenMaddeId": "trazodon",
      "ruhsatSahibi": "Angelini İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Trittico (yurt dışı / eşdeğer referansları TİTCK'ten teyit edilmeli)",
          "firma": "Angelini",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Serotonin Antagonisti ve Geri Alım İnhibitörü (SARI)",
      "atcKodu": {
        "kod": "N06AX05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX05 — Trazodon"
        ],
        "whoDdd": "300 mg (0.3 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (50, 100 mg) ve Uzatılmış Salımlı XL Tablet (150 mg)",
        "detay": "Çentikli tablet ve uzatılmış salımlı form seçenekleri mevcuttur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg / 100 mg Tablet",
            "bilesim": "50 mg veya 100 mg trazodon HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "150 mg XL Uzatılmış Salımlı Tablet",
            "bilesim": "150 mg trazodon HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Depresif Bozukluklar (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç genellikle gece 150 mg (bölünmüş veya tek doz); ayaktan hastalarda maks. 300 mg/gün (yatan hastalarda klinik takip ile daha yüksek)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Depresif Bozukluklar",
            "aciklama": "Anksiyete ve uyku bozukluğunun eşlik ettiği veya etmediği depresyon tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Desyrel KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "5-HT2A/2C reseptör antagonisti ve zayıf serotonin geri alım inhibitörüdür; H1 ve alfa-1 adrenerjik blokaj nedeniyle belirgin sedasyon sağlar.",
        "farmakokinetikNotlar": [
          "Yemekten hemen sonra alınması ortostatik hipotansiyon ve baş dönmesi pikini azaltır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / KVS",
            "etkiler": "Somnolans, baş dönmesi, ortostatik hipotansiyon, ağız kuruluğu, bulanık görme"
          }
        ],
        "kaynak": "TİTCK Desyrel KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Priapizm (Acil Ürolojik Durum)",
            "onem": "kritik",
            "aciklama": "Alfa-1 blokajına bağlı ağrılı ve uzamış ereksiyon gelişebilir; 4 saati aşan durumlarda acil müdahale gerektirir."
          },
          {
            "baslik": "Ortostatik Hipotansiyon ve QT Uzaması",
            "onem": "yuksek",
            "aciklama": "Özellikle yaşlılarda senkop ve düşme riski; kardiyak aritmisi olanlarda dikkat."
          }
        ],
        "kaynak": "TİTCK Desyrel KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, Ritonavir) & MAOİ'ler",
            "siddet": "Yüksek / Kaçınılmalı",
            "mekanizmaVeEtki": "Trazodon düzeyinde artış, hipotansiyon ve serotonin sendromu riski."
          },
          {
            "grup": "Antihipertansifler ve SSS Depresanları",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Belirgin hipotansiyon ve aşırı sedasyon."
          }
        ],
        "kaynak": "TİTCK Desyrel KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Trazodona aşırı duyarlılık.",
          "Alkol veya hipnotiklerle akut zehirlenme, akut miyokard enfarktüsü (KÜB)."
        ],
        "kaynak": "TİTCK Desyrel KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yemek Sonrası Uygulama ve Düşme Önlemi",
            "detay": "Ortostatik hipotansiyonu azaltmak için hafif bir öğün sonrası gece uygulanır; hastaya yataktan yavaş kalkması öğretilir."
          },
          {
            "baslik": "Priapizm Bilgilendirmesi",
            "detay": "Erkek hastalara uzamış veya ağrılı ereksiyon halinde derhal acil servise başvurmaları gerektiği anlatılır."
          }
        ],
        "kaynak": "TİTCK Desyrel KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Ortostatik Kan Basıncı ve Sedasyon",
            "zamanlama": "İlk haftalarda ve doz artışında",
            "dikkatEdilecekler": "Baş dönmesi, senkop, gündüz uyku hali."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Desyrel — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Angelini İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX05 (Trazodone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX05",
            "dogrulamaNotu": "ATC kodu (N06AX05) ve WHO DDD bilgisi (300 mg (0.3 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Trazodone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=trazodone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Trazodone Priapism, Orthostasis and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=trazodone%20priapism%20orthostatic%20hypotension%20QT%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "300 mg/gün (ayaktan hasta); yatan hastada hekim kararıyla 600 mg/gün'e kadar",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Yemekten hemen sonra; dozun büyük kısmı veya tamamı yatmadan önce (XL form akşam tek doz)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Baş dönmesi / ortostatik hipotansiyon"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "wellbutrin-xl-bupropion",
      "ticariAd": "Wellbutrin XL",
      "etkenMadde": "Bupropion (Bupropion hidroklorür)",
      "etkenMaddeId": "bupropion",
      "ruhsatSahibi": "GlaxoSmithKline İlaçları San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Zyban",
          "firma": "GSK (sigara bırakma endikasyonlu form)",
          "kayitId": null
        },
        {
          "ad": "Buprion",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Noradrenalin-Dopamin Geri Alım İnhibitörü (NDRI)",
      "atcKodu": {
        "kod": "N06AX12",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX12 — Bupropion"
        ],
        "whoDdd": "300 mg (0.3 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX12",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Yavaş salımlı film kaplı tablet (150 mg ve 300 mg)",
        "detay": "24 saat salımlı XL film kaplı tablet formu.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "150 mg XL Film Tablet",
            "bilesim": "150 mg bupropion HCl",
            "ambalaj": "30 tablet şişe/blister"
          },
          {
            "etiket": "300 mg XL Film Tablet",
            "bilesim": "300 mg bupropion HCl",
            "ambalaj": "30 tablet şişe/blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de XL formu için başlangıç ve olağan doz sabahları günde tek doz 150 mg; gerekirse günde 1 kez 300 mg."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde depresyon tedavisi (cinsel yan etki ve sedasyon riski düşüktür).",
            "dogrulandi": true
          },
          {
            "ad": "Nikotin Bağımlılığı (Formülasyona Göre)",
            "aciklama": "Sigara bırakma tedavisinde yardımcı (ilgili form/endikasyon kapsamında).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Wellbutrin XL KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Noradrenalin ve dopamin geri alımını zayıf-orta düzeyde inhibe eder; serotonin üzerinde belirgin etkisi yoktur.",
        "farmakokinetikNotlar": [
          "CYP2B6 ile metabolize olur ve güçlü CYP2D6 inhibitörüdür.",
          "Doza bağımlı olarak nöbet eşiğini düşürür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Otonomik",
            "etkiler": "Uykusuzluk, ağız kuruluğu, baş ağrısı, tremor, ajitasyon, kilo kaybı"
          }
        ],
        "kaynak": "TİTCK Wellbutrin XL KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Doza Bağımlı Nöbet Riski",
            "onem": "kritik",
            "aciklama": "Yüksek dozlarda, kafa travması öyküsünde, ani alkol/benzodiazepin kesilmesinde ve yeme bozukluklarında (bulimia/anoreksiya) nöbet riski belirgin artar."
          },
          {
            "baslik": "Hipertansiyon ve Nöropsikiyatrik Değişiklikler",
            "onem": "yuksek",
            "aciklama": "Kan basıncında yükselme, mani aktivasyonu ve intihar düşüncesi riski."
          }
        ],
        "kaynak": "TİTCK Wellbutrin XL KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Akut toksisite ve hipertansif kriz riski (14 gün ara)."
          },
          {
            "grup": "Nöbet Eşiğini Düşüren İlaçlar (Antipsikotikler, TSA, Tramadol, Teofilin) & CYP2D6 Substratları",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Nöbet riskinde artış ve CYP2D6 substrat düzeylerinde yükselme."
          }
        ],
        "kaynak": "TİTCK Wellbutrin XL KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Nöbet bozukluğu veya nöbet öyküsü.",
          "Mevcut veya geçmiş bulimia nervoza ya da anoreksiya nervoza tanısı.",
          "Alkol veya sedatiflerin ani kesilmesi durumu; ağır karaciğer sirozu; MSS tümörü.",
          "MAOİ'lerle eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Wellbutrin XL KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Tek Doz ve Tablet Bütünlüğü",
            "detay": "XL tabletler uykusuzluğu önlemek için sabah alınmalı, kesinlikle kırılmamalı/çiğnenmemelidir."
          },
          {
            "baslik": "Boş Tablet Kabuğu Bilgilendirmesi",
            "detay": "XL matriks kabuğunun dışkıda bütün halde görülebileceği, bunun ilacın emilmediği anlamına gelmediği hastaya açıklanır."
          }
        ],
        "kaynak": "TİTCK Wellbutrin XL KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı ve Nöbet Risk Taraması",
            "zamanlama": "Başlangıçta ve doz artışında",
            "dikkatEdilecekler": "Hipertansiyon, ani alkol kesilmesi, yeme bozukluğu öyküsü."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Wellbutrin XL — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (GlaxoSmithKline İlaçları San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX12 (Bupropion)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX12",
            "dogrulamaNotu": "ATC kodu (N06AX12) ve WHO DDD bilgisi (300 mg (0.3 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Bupropion Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=bupropion",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Bupropion Seizure Threshold, Hypertension and Nursing Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=bupropion%20seizure%20risk%20bulimia%20contraindication%20nursing%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "300 mg/gün (XL form)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah (uykusuzluk riski nedeniyle akşam alınmaz); tablet bütün yutulur",
        "enSikYanEtkiler": [
          "Uykusuzluk",
          "Ağız kuruluğu / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "brintellix-vortioksetin",
      "ticariAd": "Brintellix",
      "etkenMadde": "Vortioksetin (Vortioksetin hidrobromür)",
      "etkenMaddeId": "vortioksetin",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Multimodal Serotonerjik Antidepresan",
      "atcKodu": {
        "kod": "N06AX26",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX26 — Vortioksetin"
        ],
        "whoDdd": "10 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX26",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (5, 10, 20 mg)",
        "detay": "5 mg, 10 mg ve 20 mg film kaplı tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg / 10 mg / 20 mg Film Tablet",
            "bilesim": "5, 10 veya 20 mg vortioksetine eşdeğer vortioksetin HBr",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç ve olağan doz günde 1 kez 10 mg (65 yaş üstü için 5 mg başlangıç); bireysel yanıta göre 5–20 mg/gün aralığı."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde majör depresyon tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Brintellix KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin taşıyıcı inhibisyonuna ek olarak 5-HT1A agonizması, 5-HT1B parsiyel agonizması ve 5-HT3, 5-HT1D, 5-HT7 antagonizması gösterir.",
        "farmakokinetikNotlar": [
          "Ortalama yarılanma ömrü ~66 saattir.",
          "Ağırlıklı olarak CYP2D6 üzerinden metabolize olur."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS",
            "etkiler": "Bulantı (en sık; genellikle ilk 1–2 haftada geçici), kabızlık, kusma"
          },
          {
            "sistem": "MSS / Diğer",
            "etkiler": "Baş dönmesi, kaşıntı, anormal rüyalar"
          }
        ],
        "kaynak": "TİTCK Brintellix KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Serotonin Sendromu ve İntihar Riski",
            "onem": "kritik",
            "aciklama": "Diğer serotonerjik ilaçlarla toksisite ve ≤24 yaş grubunda erken dönem intihar riski."
          },
          {
            "baslik": "Hiponatremi / Anormal Kanama",
            "onem": "yuksek",
            "aciklama": "Serotonerjik trombosit etkisi ve yaşlılarda SIADH riski."
          }
        ],
        "kaynak": "TİTCK Brintellix KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Serotonin sendromu (14 gün arındırma)."
          },
          {
            "grup": "Güçlü CYP2D6 İnhibitörleri (Bupropion, Fluoksetin, Paroksetin)",
            "siddet": "Önemli",
            "mekanizmaVeEtki": "Vortioksetin maruziyetini 2 katına çıkarabilir; doz azaltımı değerlendirilir."
          }
        ],
        "kaynak": "TİTCK Brintellix KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Vortioksetine aşırı duyarlılık.",
          "Seçici olmayan veya selektif MAOİ'lerle eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Brintellix KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Bulantı Yönetimi",
            "detay": "İlk haftalardaki bulantı genellikle geçicidir; aç veya tok alınabilir ancak yemekle almak toleransı artırabilir."
          },
          {
            "baslik": "Eşzamanlı Güçlü CYP2D6 İnhibitörü Kontrolü",
            "detay": "Bupropion veya fluoksetin ile birlikte kullanımda yan etki artışı gözlenir."
          }
        ],
        "kaynak": "TİTCK Brintellix KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "GİS Toleransı ve İntihar Riski",
            "zamanlama": "İlk 2–4 hafta",
            "dikkatEdilecekler": "İnatçı bulantı/kusma, davranış değişikliği."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Brintellix — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX26 (Vortioxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX26",
            "dogrulamaNotu": "ATC kodu (N06AX26) ve WHO DDD bilgisi (10 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Vortioxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=vortioxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Vortioxetine Multimodal Pharmacology and Safety Profile",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=vortioxetine%20nausea%20cognitive%20depression%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün (65 yaş üstü: başlangıç 5 mg)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte; yemekten bağımsız",
        "enSikYanEtkiler": [
          "Bulantı",
          "Kabızlık / ishal"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "valdoxan-agomelatin",
      "ticariAd": "Valdoxan",
      "etkenMadde": "Agomelatin",
      "etkenMaddeId": "agomelatin",
      "ruhsatSahibi": "Servier İlaç ve Araştırma A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Melatoninerjik Agonist (MT1/MT2) ve 5-HT2C Antagonisti",
      "atcKodu": {
        "kod": "N06AX22",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AX — Diğer",
          "N06AX22 — Agomelatin"
        ],
        "whoDdd": "25 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX22",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (25 mg)",
        "detay": "25 mg agomelatin içeren film kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 mg Film Kaplı Tablet",
            "bilesim": "25 mg agomelatin",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Epizodlar (Yetişkin)",
            "kubBilgisi": "KÜB'de yatmadan önce günde 1 kez 25 mg; 2 hafta sonra yeterli yanıt alınamazsa yatmadan önce 50 mg'a çıkarılabilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Epizodlar",
            "aciklama": "Yetişkinlerde majör depresyon tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Valdoxan KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "MT1 ve MT2 melatonin reseptör agonisti ve 5-HT2C serotonin reseptör antagonistidir; sirkadiyen ritmi düzenler ve prefrontal kortekste noradrenalin/dopamin salımını artırır.",
        "farmakokinetikNotlar": [
          "Ağırlıklı olarak CYP1A2 ile metabolize olur.",
          "Karaciğer transaminaz yükselmesi riski nedeniyle zorunlu LFT izlem protokolüne tabidir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / GİS",
            "etkiler": "Baş ağrısı, baş dönmesi, uyku hali, bulantı, karın ağrısı, sırt ağrısı"
          }
        ],
        "kaynak": "TİTCK Valdoxan KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Hepatotoksisite ve Zorunlu Karaciğer Fonksiyon Testi (KCFT) İzlemi",
            "onem": "kritik",
            "aciklama": "Tedavi başlangıcı ve sonrasında belirli haftalarda ALT/AST takibi zorunludur; transaminazlar normalin üst sınırının 3 katını aşarsa ilaç derhal kesilmelidir."
          }
        ],
        "kaynak": "TİTCK Valdoxan KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP1A2 İnhibitörleri (Fluvoksamin, Siprofloksasin)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Agomelatin maruziyetini onlarca kat artırarak ağır hepatotoksisite riski doğurur."
          }
        ],
        "kaynak": "TİTCK Valdoxan KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Karaciğer yetmezliği (siroz veya aktif karaciğer hastalığı) ya da başlangıç transaminazlarının normalin üst sınırının 3 katından yüksek olması.",
          "Güçlü CYP1A2 inhibitörleri (fluvoksamin, siprofloksasin) ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Valdoxan KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Zorunlu Kan Tetkiki Takibi",
            "detay": "KÜB uyarınca tedavi öncesi ve 3., 6., 12. ve 24. haftalarda (ve doz artışında) KCFT sonuçlarının kontrol edildiği doğrulanmalıdır."
          },
          {
            "baslik": "Yatmadan Önce Uygulama",
            "detay": "Sirkadiyen etki nedeniyle akşam yatmadan hemen önce uygulanır."
          }
        ],
        "kaynak": "TİTCK Valdoxan KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "ALT / AST (Karaciğer Fonksiyon Testleri)",
            "zamanlama": "Başlangıç, 3., 6., 12., 24. haftalar ve doz 50 mg'a çıkarıldığında",
            "dikkatEdilecekler": "ALT/AST >3x ULN, koyu idrar, sklerada sarılık, açıklanamayan yorgunluk."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Valdoxan — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Servier İlaç ve Araştırma A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AX22 (Agomelatine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AX22",
            "dogrulamaNotu": "ATC kodu (N06AX22) ve WHO DDD bilgisi (25 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Agomelatine",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Agomelatin ABD'de FDA ruhsatlı değildir; bu nedenle DailyMed yerine TİTCK KÜB/KT, EMA ve PubMed verileri esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Agomelatine Hepatotoxicity and Mandatory LFT Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=agomelatine%20hepatotoxicity%20liver%20function%20test%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "50 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, akşam yatmadan önce",
        "enSikYanEtkiler": [
          "Baş ağrısı",
          "Bulantı / baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "anafranil-klomipramin",
      "ticariAd": "Anafranil",
      "etkenMadde": "Klomipramin (Klomipramin hidroklorür)",
      "etkenMaddeId": "klomipramin",
      "ruhsatSahibi": "Teofarma İstanbul Tıbbi Maddeler Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Trisiklik Antidepresanlar (TSA)",
      "atcKodu": {
        "kod": "N06AA04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri",
          "N06AA04 — Klomipramin"
        ],
        "whoDdd": "100 mg (0.1 g, Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kaplı tablet (10, 25 mg) ve SR uzatılmış salımlı tablet (75 mg)",
        "detay": "10 mg, 25 mg kaplı tablet ve 75 mg SR bölünebilir uzatılmış salımlı tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg / 25 mg Kaplı Tablet",
            "bilesim": "10 mg veya 25 mg klomipramin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "75 mg SR Tablet",
            "bilesim": "75 mg klomipramin HCl (uzatılmış salım)",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "OKB, Depresyon, Fobiler, Panik (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle 25 mg ile başlanır ve kademeli olarak 100–150 mg/gün düzeyine (ağır olgularda maks. 250 mg/gün) titre edilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Obsesif-Kompulsif Bozukluk (OKB)",
            "aciklama": "OKB tedavisinde güçlü etkinlik gösteren klasik TSA.",
            "dogrulandi": true
          },
          {
            "ad": "Depresyon, Panik Bozukluk ve Kronik Ağrı / Katapleksi",
            "aciklama": "KÜB kapsamındaki ek endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Anafranil KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin ve noradrenalin geri alımını güçlü biçimde inhibe eder (TSA'lar arasında en serotonerjik ajandır); muskarinik, H1 ve alfa-1 reseptörlerini bloke eder.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti desmetilklomipramin güçlü noradrenalin geri alım inhibitörüdür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Antikolinerjik",
            "etkiler": "Ağız kuruluğu, kabızlık, bulanık görme, idrar yapmada güçlük, terleme"
          },
          {
            "sistem": "MSS / KVS",
            "etkiler": "Sedasyon, kilo alımı, ortostatik hipotansiyon, tremor"
          }
        ],
        "kaynak": "TİTCK Anafranil KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kardiyotoksisite ve Doz Aşımı Riski",
            "onem": "kritik",
            "aciklama": "QRS/QTc uzaması ve fatal aritmiler gelişebilir; intihar riski yüksek hastalara küçük ambalajlar halinde reçetelenmelidir."
          },
          {
            "baslik": "Nöbet Eşiği Düşmesi ve Serotonin Sendromu",
            "onem": "kritik",
            "aciklama": "Yüksek dozlarda nöbet riski artar; serotonerjik ajanlarla serotonin sendromu gelişebilir."
          }
        ],
        "kaynak": "TİTCK Anafranil KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Antiaritmikler (Kinidin vb.)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Hipertansif kriz, serotonin sendromu ve kardiyak iletim bloğu."
          },
          {
            "grup": "SSRI'lar (özellikle Fluoksetin/Fluvoksamin) ve Antikolinerjikler",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Klomipramin toksisitesi ve antikolinerjik deliryum riski."
          }
        ],
        "kaynak": "TİTCK Anafranil KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Trisiklik antidepresanlara aşırı duyarlılık.",
          "Yakın tarihli miyokard enfarktüsü, konjenital uzun QT sendromu.",
          "MAOİ'lerle eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Anafranil KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Antikolinerjik ve Ortostatik Önlemler",
            "detay": "Kabızlık için lif/sıvı desteği, yaşlılarda idrar retansiyonu kontrolü ve yataktan yavaş kalkma eğitimi verilir."
          },
          {
            "baslik": "EKG ve Güvenlik Gözlemi",
            "detay": "İntihar riski yüksek hastalarda doz aşımı potansiyeli nedeniyle ilaç güvenliği sağlanır."
          }
        ],
        "kaynak": "TİTCK Anafranil KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG (QRS/QTc), Kan Basıncı ve Barsak/Mesane Fonksiyonu",
            "zamanlama": "Başlangıçta, yüksek dozlarda ve yaşlılarda",
            "dikkatEdilecekler": "Taşikardi, senkop, iletim gecikmesi, paralitik ileus/üriner retansiyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Anafranil — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Teofarma İstanbul Tıbbi Maddeler Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AA04 (Clomipramine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA04",
            "dogrulamaNotu": "ATC kodu (N06AA04) ve WHO DDD bilgisi (100 mg (0.1 g, Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Clomipramine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=clomipramine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Clomipramine Efficacy in OCD and Cardiovascular/Anticholinergic Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=clomipramine%20OCD%20anticholinergic%20cardiotoxicity%20overdose%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "250 mg/gün (ağır olgularda; ayaktan hastada genellikle 150 mg/gün)",
        "cocukMaksDoz": "Yalnızca OKB'de çocuk/ergen: 3 mg/kg/gün veya 100 mg/gün (hangisi daha düşükse); depresyonda önerilmez",
        "kullanimSaati": "Yemekle birlikte bölünmüş dozlarda; idamede tek doz akşam / yatmadan önce",
        "enSikYanEtkiler": [
          "Ağız kuruluğu",
          "Uyku hali / terleme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "laroxyl-amitriptilin",
      "ticariAd": "Laroxyl",
      "etkenMadde": "Amitriptilin (Amitriptilin hidroklorür)",
      "etkenMaddeId": "amitriptilin",
      "ruhsatSahibi": "DEVA Holding A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Trisiklik Antidepresanlar (TSA)",
      "atcKodu": {
        "kod": "N06AA09",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri",
          "N06AA09 — Amitriptilin"
        ],
        "whoDdd": "75 mg (Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA09",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (10 mg ve 25 mg)",
        "detay": "10 mg ve 25 mg amitriptilin HCl içeren film kaplı tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg / 25 mg Film Kaplı Tablet",
            "bilesim": "10 mg veya 25 mg amitriptilin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresif Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç genellikle gece 25–50 mg; ayaktan hastalarda 150 mg/gün (nöropatik ağrı/migrende daha düşük 10–75 mg dozlar kayıtlıdır)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresyon tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Nöropatik Ağrı ve Kronik Gerilim Tipi Baş Ağrısı / Migren Profilaksisi",
            "aciklama": "Düşük dozlarda sık kullanılan ek endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Laroxyl KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin ve noradrenalin geri alımını inhibe eder; belirgin antikolinerjik, antihistaminik ve alfa-1 adrenolitik etkilere sahiptir.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti nortriptiline dönüşür; yaşlılarda yüksek antikolinerjik yük nedeniyle Beers kriterlerine göre dikkat gerektirir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Antikolinerjik / MSS",
            "etkiler": "Ağız kuruluğu, yoğun sedasyon, kabızlık, kilo artışı, bulanık görme, baş dönmesi"
          }
        ],
        "kaynak": "TİTCK Laroxyl KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Yüksek Doz Aşımı Fatalitesi ve Kardiyak İletim Bloğu",
            "onem": "kritik",
            "aciklama": "Aşırı dozda QRS genişlemesi, ventriküler aritmi, nöbet ve koma hızlı gelişebilir."
          },
          {
            "baslik": "Yaşlılarda Deliryum ve Düşme Riski",
            "onem": "yuksek",
            "aciklama": "Güçlü antikolinerjik etki nedeniyle yaşlı hastalarda konfüzyon ve ortostatik düşmeler sıktır."
          }
        ],
        "kaynak": "TİTCK Laroxyl KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve Sisaprid / Antiaritmikler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ağır serotonin toksisitesi ve kardiyak aritmi."
          },
          {
            "grup": "Diğer Antikolinerjikler ve Alkol",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Deliryum, paralitik ileus ve aşırı SSS depresyonu."
          }
        ],
        "kaynak": "TİTCK Laroxyl KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Yakın tarihli miyokard enfarktüsü, her dereceden kalp bloğu veya koroner arter yetmezliği.",
          "MAOİ'lerle eşzamanlı kullanım.",
          "Şiddetli karaciğer hastalığı."
        ],
        "kaynak": "TİTCK Laroxyl KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Gece Uygulaması ve Ağız Bakımı",
            "detay": "Sedasyonu değerlendirmek amacıyla genellikle yatmadan önce uygulanır; ağız kuruluğu için hijyen ve şekersiz sakız/su önerilir."
          },
          {
            "baslik": "Göz Tansiyonu ve Prostat Sorgulaması",
            "detay": "Dar açılı glokom ve prostat hipertrofisi olan hastalarda kontrendikasyon/kötüleşme açısından hekim bilgilendirilir."
          }
        ],
        "kaynak": "TİTCK Laroxyl KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG, Kan Basıncı ve Bilişsel Durum",
            "zamanlama": "Başlangıçta (özellikle >40 yaş) ve doz artışında",
            "dikkatEdilecekler": "QRS/QTc uzaması, ortostatik hipotansiyon, deliryum."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Laroxyl — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AA09 (Amitriptyline)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA09",
            "dogrulamaNotu": "ATC kodu (N06AA09) ve WHO DDD bilgisi (75 mg (Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Amitriptyline Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=amitriptyline",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Amitriptyline Anticholinergic Burden and Cardiac Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=amitriptyline%20anticholinergic%20burden%20elderly%20ECG%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "150 mg/gün (ayaktan hasta); yatan hastada hekim kararıyla 300 mg/gün'e kadar",
        "cocukMaksDoz": "18 yaş altında depresyon tedavisinde önerilmez",
        "kullanimSaati": "Akşam yatmadan önce tek doz veya bölünmüş dozlarda (ağırlıklı akşam)",
        "enSikYanEtkiler": [
          "Ağız kuruluğu",
          "Uyku hali / kabızlık"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "aurorix-moklobemid",
      "ticariAd": "Aurorix",
      "etkenMadde": "Moklobemid",
      "etkenMaddeId": "moklobemid",
      "ruhsatSahibi": "DEVA Holding A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Lobem",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antidepresanlar",
      "farmakolojikGrup": "Antidepresanlar",
      "altIlacGrubu": "Geri Dönüşümlü Monoamin Oksidaz-A İnhibitörü (RIMA / MAOİ-A)",
      "atcKodu": {
        "kod": "N06AG02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AG — Monoamin Oksidaz-A İnhibitörleri",
          "N06AG02 — Moklobemid"
        ],
        "whoDdd": "300 mg (0.3 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AG02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (150 mg ve 300 mg)",
        "detay": "150 mg ve 300 mg moklobemid içeren film kaplı tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "150 mg / 300 mg Film Tablet",
            "bilesim": "150 mg veya 300 mg moklobemid",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Majör Depresyon ve Sosyal Fobi (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle bölünmüş dozlarda günde 300 mg başlangıç (yemeklerden sonra); 150–600 mg/gün aralığı."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Majör Depresif Bozukluk",
            "aciklama": "Yetişkinlerde depresif sendromların tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Sosyal Fobi (Sosyal Anksiyete Bozukluğu)",
            "aciklama": "KÜB onaylı endikasyon.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Aurorix KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Monoamin oksidaz-A enzimini seçici ve geri dönüşümlü olarak inhibe ederek serotonin, noradrenalin ve dopamin yıkımını azaltır.",
        "farmakokinetikNotlar": [
          "Geri dönüşümlü olduğu için klasik geri dönüşümsüz MAOİ'lere göre tiramin kaynaklı 'peynir reaksiyonu' riski düşüktür; ancak aşırı tiraminden yine de kaçınılır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / GİS",
            "etkiler": "Uyku bozukluğu, baş dönmesi, baş ağrısı, ağız kuruluğu, bulantı, ajitasyon"
          }
        ],
        "kaynak": "TİTCK Aurorix KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Serotonin Sendromu ve Hipertansif Kriz Riski",
            "onem": "kritik",
            "aciklama": "SSRI, SNRI, klomipramin, petidin, tramadol ve dekstrometorfan ile birlikte kullanımı yaşamı tehdit eden serotonin sendromuna yol açabilir."
          }
        ],
        "kaynak": "TİTCK Aurorix KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Selejilin, SSRI/SNRI, Klomipramin, Petidin, Tramadol, Triptanlar",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ölümcül olabilen serotonin sendromu riski."
          },
          {
            "grup": "Simetidin ve Sempatomimetikler (Efedrin, Psödoefedrin)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Simetidin moklobemid metabolizmasını yarıya indirir; sempatomimetikler kan basıncını yükseltebilir."
          }
        ],
        "kaynak": "TİTCK Aurorix KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Akut konfüzyonel durumlar.",
          "Selejilin, serotonerjik antidepresanlar (SSRI/SNRI/klomipramin), petidin, tramadol ve bupropion ile eşzamanlı kullanım.",
          "Feokromositoma (sempatomimetik risk nedeniyle KÜB uyarısı)."
        ],
        "kaynak": "TİTCK Aurorix KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yemeklerden Hemen Sonra Uygulama",
            "detay": "Tiramin duyarlılığı ve GİS rahatsızlığını en aza indirmek için yemek sonrası alınır; uykusuzluğu önlemek için son doz akşam geç saate bırakılmaz."
          },
          {
            "baslik": "Reçetesiz Soğuk Algınlığı İlacı Uyarısı",
            "detay": "Psödoefedrin/dekstrometorfan içeren grip ilaçlarının kullanılmaması gerektiği hastaya öğretilir."
          }
        ],
        "kaynak": "TİTCK Aurorix KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı ve İlaç Geçiş Arındırması",
            "zamanlama": "Antidepresan değişimlerinde ve hipertansiflerde",
            "dikkatEdilecekler": "Baş ağrısı, ateş, terleme, ani tansiyon yükselmesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Aurorix — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AG02 (Moclobemide)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AG02",
            "dogrulamaNotu": "ATC kodu (N06AG02) ve WHO DDD bilgisi (300 mg (0.3 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Moclobemide",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Moklobemid ABD'de FDA ruhsatlı değildir; bu nedenle TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Moclobemide Reversible MAO-A Inhibition and Drug Interactions",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=moclobemide%20RIMA%20serotonin%20syndrome%20tyramine%20safety",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "600 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 2 bölünmüş doz (sabah ve akşam), yemeklerden sonra",
        "enSikYanEtkiler": [
          "Uyku bozukluğu",
          "Baş dönmesi / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "risperdal-risperidon",
      "ticariAd": "Risperdal",
      "etkenMadde": "Risperidon",
      "etkenMaddeId": "risperidon",
      "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Rileptid",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Ricus",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Restela",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AX08",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer Antipsikotikler",
          "N05AX08 — Risperidon"
        ],
        "whoDdd": "5 mg (Oral), 2.7 mg (Parenteral depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX08",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (1, 2, 3, 4 mg) ve Oral çözelti (1 mg/ml)",
        "detay": "Oral tablet ve 1 mg/ml pipetli oral çözelti formları (uzun etkili Risperdal Consta flakon formu da TİTCK geçmiş kayıtlarında yer alır).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "1 mg / 2 mg / 3 mg / 4 mg Tablet",
            "bilesim": "Belirtilen güçte risperidon",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "1 mg/ml Oral Çözelti",
            "bilesim": "1 ml'de 1 mg risperidon",
            "ambalaj": "30 ml / 100 ml şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 2 mg başlangıç, yanıt göre günde 4–6 mg olağan idame aralığı kayıtlıdır (yaşlılarda daha düşük başlangıç)."
          },
          {
            "durum": "Demanslı Hastalarda İnatçı Agresyon / Otizm İrritabilitesi",
            "kubBilgisi": "KÜB'de kısa süreli ve düşük doz sınırlarıyla tanımlıdır; demans ilişkili psikozda mortalite riski uyarısı mevcuttur."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Akut ve idame şizofreni tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk Manik Epizodları",
            "aciklama": "Orta-şiddetli manik dönemler.",
            "dogrulandi": true
          },
          {
            "ad": "Demanslı Hastalarda Agresyon / Çocuk-Ergen Davranım Bozukluğu",
            "aciklama": "KÜB kapsamındaki kısa süreli/seçili endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Risperdal KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Güçlü serotonin 5-HT2A ve dopamin D2 reseptör antagonistidir; alfa-1, alfa-2 adrenerjik ve H1 reseptörlerine de afinite gösterir.",
        "farmakokinetikNotlar": [
          "CYP2D6 üzerinden aktif metaboliti 9-hidroksirisperidona (paliperidon) dönüşür.",
          "Atipik antipsikotikler arasında hiperprolaktinemi ve doza bağımlı EPS riski görece yüksektir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik",
            "etkiler": "Parkinsonizm, akatizi, sedasyon, baş ağrısı, uykusuzluk"
          },
          {
            "sistem": "Endokrin / Metabolik",
            "etkiler": "Prolaktin artışı (galaktore, amenore, jinekomasti), kilo alımı, iştah artışı"
          },
          {
            "sistem": "KVS",
            "etkiler": "Ortostatik hipotansiyon, taşikardi"
          }
        ],
        "kaynak": "TİTCK Risperdal KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Demans İlişkili Psikozlu Yaşlılarda Mortalite Artışı",
            "onem": "kritik",
            "aciklama": "Serebrovasküler olaylar ve ani kardiyak/enfeksiyöz ölüm riskinde artış nedeniyle demanslı yaşlılarda dikkatle sınırlandırılır."
          },
          {
            "baslik": "Nöroleptik Malign Sendrom (NMS) ve Tardif Diskinezi",
            "onem": "kritik",
            "aciklama": "Hipertermi, kas rijiditesi, otonomik dengesizlik ve CK artışı halinde ilaç derhal kesilir."
          },
          {
            "baslik": "Hiperprolaktinemi, Metabolik Sendrom ve QTc",
            "onem": "yuksek",
            "aciklama": "Glukoz/lipid artışı, amenore/osteopeni ve nadiren priapizm veya QT uzaması."
          }
        ],
        "kaynak": "TİTCK Risperdal KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Aktif antipsikotik fraksiyonu artırarak EPS riskini yükseltir."
          },
          {
            "grup": "Karbamazepin (CYP3A4 İndükleyici) & Levodopa/Dopamin Agonistleri",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Karbamazepin risperidon düzeyini düşürür; dopamin agonistlerinin etkisini antagonize eder."
          }
        ],
        "kaynak": "TİTCK Risperdal KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Risperidon, paliperidon veya yardımcı maddelere aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Risperdal KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Ortostatik Hipotansiyon Önlemi",
            "detay": "İlk dozlarda ve doz artışlarında yatar-oturur-ayakta tansiyon ölçülerek düşme önlenir."
          },
          {
            "baslik": "Oral Çözelti Karıştırma Kuralı",
            "detay": "Risperidon oral solüsyon su, portakal suyu veya sütle karıştırılabilir; çay veya kola ile karıştırılmamalıdır (çökelme yapabilir)."
          }
        ],
        "kaynak": "TİTCK Risperdal KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EPS / AIMS, Kilo, Açlık Glukoz ve Lipid",
            "zamanlama": "Başlangıçta, 3. ayda ve yıllık",
            "dikkatEdilecekler": "İstemsiz ağız-dil hareketleri, katılık, hızlı kilo artışı, polidipsi."
          },
          {
            "parametre": "Prolaktin İlişkili Bulgular",
            "zamanlama": "İzlem vizitlerinde",
            "dikkatEdilecekler": "Adet düzensizliği, galaktore, cinsel işlev bozukluğu."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Risperdal — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX08 (Risperidone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX08",
            "dogrulamaNotu": "ATC kodu (N05AX08) ve WHO DDD bilgisi (5 mg (Oral), 2.7 mg (Parenteral depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Risperidone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=risperidone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Risperidone Metabolic, Endocrine and EPS Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=risperidone%20hyperprolactinemia%20EPS%20metabolic%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "16 mg/gün (şizofreni; bipolar maniyi 6 mg/gün)",
        "cocukMaksDoz": "Yalnızca otizm irritabilitesi / davranış bozukluğunda (5 yaş üzeri), kiloya göre düşük dozlar (genelde ≤3 mg/gün)",
        "kullanimSaati": "Günde 1 veya 2 kez (sabah ve akşam); akşam dozu sedasyon yapabilir",
        "enSikYanEtkiler": [
          "Parkinsonizm / akatizi",
          "Uykusuzluk / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "invega-paliperidon",
      "ticariAd": "Invega",
      "etkenMadde": "Paliperidon / Paliperidon palmitat",
      "etkenMaddeId": "paliperidon",
      "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Xeplion (depo IM formu)",
          "firma": "Johnson & Johnson",
          "kayitId": "xeplion-paliperidon-palmitat"
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AX13",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer",
          "N05AX13 — Paliperidon"
        ],
        "whoDdd": "6 mg (Oral), 2.5 mg (Parenteral depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX13",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı tablet (3, 6, 9, 12 mg)",
        "detay": "OROS ozmotik salım teknolojili uzatılmış salımlı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "3 mg / 6 mg / 9 mg / 12 mg ER Tablet",
            "bilesim": "3, 6, 9 veya 12 mg paliperidon",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni / Şizoaffektif Bozukluk (Oral ER)",
            "kubBilgisi": "KÜB'de genellikle sabahları günde 1 kez 6 mg (3–12 mg/gün aralığı)."
          },
          {
            "durum": "Şizofreni İdame (Depo IM - Xeplion)",
            "kubBilgisi": "KÜB'de 1. gün 150 mg ve 8. gün 100 mg deltoid yükleme sonrası aylık (25–150 mg) deltoid veya gluteal IM enjeksiyon."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkinlerde akut ve idame şizofreni tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Şizoaffektif Bozukluk (Oral ER)",
            "aciklama": "Monoterapi veya duygudurum düzenleyici/antidepresana ek olarak.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Invega KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Risperidonun birincil aktif metaboliti (9-hidroksirisperidon) olup D2 ve 5-HT2A reseptör antagonizması ile etki gösterir.",
        "farmakokinetikNotlar": [
          "Büyük oranda değişmeden böbrekler yoluyla atılır (karaciğer CYP450 etkileşimleri minimaldir; böbrek fonksiyonu kritiktir).",
          "OROS (Invega) tabletler dışkıda boş kabuk olarak atılabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik / Endokrin",
            "etkiler": "Akatizi, parkinsonizm, sedasyon, hiperprolaktinemi, kilo alımı"
          },
          {
            "sistem": "Lokal (Depo)",
            "etkiler": "Enjeksiyon bölgesinde ağrı veya endürasyon"
          }
        ],
        "kaynak": "TİTCK Invega KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Demanslı Yaşlılarda Mortalite Artışı & NMS",
            "onem": "kritik",
            "aciklama": "Serebrovasküler olay, NMS ve tardif diskinezi riski."
          },
          {
            "baslik": "Oral Tolerabilite Testi (Depo Öncesi)",
            "onem": "yuksek",
            "aciklama": "Daha önce oral risperidon veya paliperidon kullanmamış hastalarda depo enjeksiyon öncesi oral toleransın değerlendirilmesi gerekir."
          }
        ],
        "kaynak": "TİTCK Invega KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Uzatan İlaçlar ve Santral Depresanlar",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Aditif QTc uzaması ve sedasyon/ortostatik hipotansiyon."
          },
          {
            "grup": "Karbamazepin",
            "siddet": "Orta",
            "mekanizmaVeEtki": "P-gp indüksiyonu ile paliperidon klirensini artırabilir."
          }
        ],
        "kaynak": "TİTCK Invega KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Paliperidon veya risperidona aşırı duyarlılık.",
          "Oral ER formu için ciddi gastrointestinal darlık (özofagus/barsak obstrüksiyonu) öyküsü."
        ],
        "kaynak": "TİTCK Invega KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Depo Enjeksiyon Uygulama Tekniği",
            "detay": "Xeplion kullanıma hazır enjektör enjeksiyon öncesi en az 10 saniye kuvvetlice çalkalanmalı, yalnızca derin IM (deltoid veya gluteal; yükleme deltoide) uygulanmalı ve kesinlikle IV/SC verilmemelidir."
          },
          {
            "baslik": "Oral ER Tablet Bütünlüğü",
            "detay": "Invega tabletler ezilmemeli, bölünmemeli, bütün yutulmalıdır; boş tablet kabuğunun dışkıda görülmesi normaldir."
          }
        ],
        "kaynak": "TİTCK Invega KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Böbrek Fonksiyonu (CrCl/eGFR) ve Enjeksiyon Takvimi",
            "zamanlama": "Başlangıçta ve aylık enjeksiyon öncesi",
            "dikkatEdilecekler": "CrCl <50 ml/dk ise depo kontrendike/doz ayarı gerekir."
          },
          {
            "parametre": "Metabolik Panel, Prolaktin ve EPS",
            "zamanlama": "Periyodik",
            "dikkatEdilecekler": "Akatizi, kilo artışı, galaktore."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Invega — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX13 (Paliperidone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX13",
            "dogrulamaNotu": "ATC kodu (N05AX13) ve WHO DDD bilgisi (6 mg (Oral), 2.5 mg (Parenteral depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Paliperidone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=paliperidone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Paliperidone Oral ER and Long-Acting Injectable Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=paliperidone%20palmitate%20long-acting%20injectable%20nursing%20administration",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "12 mg/gün (oral uzatılmış salımlı form)",
        "cocukMaksDoz": "12–17 yaş şizofrenide: 51 kg altı 6 mg/gün, 51 kg ve üzeri 12 mg/gün",
        "kullanimSaati": "Günde 1 kez, sabah; tablet bütün yutulur, ezilmez / çiğnenmez",
        "enSikYanEtkiler": [
          "Akatizi / parkinsonizm",
          "Uyku hali"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "xeplion-paliperidon-palmitat",
      "ticariAd": "Xeplion",
      "etkenMadde": "Paliperidon / Paliperidon palmitat",
      "etkenMaddeId": "paliperidon",
      "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Invega (oral ER)",
          "firma": "Johnson & Johnson",
          "kayitId": "invega-paliperidon"
        },
        {
          "ad": "Trevicta (3 aylık depo formu)",
          "firma": "Johnson & Johnson",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AX13",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer",
          "N05AX13 — Paliperidon"
        ],
        "whoDdd": "6 mg (Oral), 2.5 mg (Parenteral depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX13",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzun salımlı IM enjeksiyonluk süspansiyon (25–150 mg)",
        "detay": "Ayda 1 kez uygulanan kullanıma hazır enjektör içinde depo IM süspansiyon (Türkiye'de 3 aylık Trevicta formu da bulunabilmektedir).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 / 50 / 75 / 100 / 150 mg Kullanıma Hazır Enjektör",
            "bilesim": "Paliperidona eşdeğer paliperidon palmitat",
            "ambalaj": "1 kullanıma hazır enjektör + 2 iğne"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni / Şizoaffektif Bozukluk (Oral ER)",
            "kubBilgisi": "KÜB'de genellikle sabahları günde 1 kez 6 mg (3–12 mg/gün aralığı)."
          },
          {
            "durum": "Şizofreni İdame (Depo IM - Xeplion)",
            "kubBilgisi": "KÜB'de 1. gün 150 mg ve 8. gün 100 mg deltoid yükleme sonrası aylık (25–150 mg) deltoid veya gluteal IM enjeksiyon."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkinlerde akut ve idame şizofreni tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Şizoaffektif Bozukluk (Oral ER)",
            "aciklama": "Monoterapi veya duygudurum düzenleyici/antidepresana ek olarak.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Xeplion KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Risperidonun birincil aktif metaboliti (9-hidroksirisperidon) olup D2 ve 5-HT2A reseptör antagonizması ile etki gösterir.",
        "farmakokinetikNotlar": [
          "Büyük oranda değişmeden böbrekler yoluyla atılır (karaciğer CYP450 etkileşimleri minimaldir; böbrek fonksiyonu kritiktir).",
          "OROS (Invega) tabletler dışkıda boş kabuk olarak atılabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik / Endokrin",
            "etkiler": "Akatizi, parkinsonizm, sedasyon, hiperprolaktinemi, kilo alımı"
          },
          {
            "sistem": "Lokal (Depo)",
            "etkiler": "Enjeksiyon bölgesinde ağrı veya endürasyon"
          }
        ],
        "kaynak": "TİTCK Xeplion KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Demanslı Yaşlılarda Mortalite Artışı & NMS",
            "onem": "kritik",
            "aciklama": "Serebrovasküler olay, NMS ve tardif diskinezi riski."
          },
          {
            "baslik": "Oral Tolerabilite Testi (Depo Öncesi)",
            "onem": "yuksek",
            "aciklama": "Daha önce oral risperidon veya paliperidon kullanmamış hastalarda depo enjeksiyon öncesi oral toleransın değerlendirilmesi gerekir."
          }
        ],
        "kaynak": "TİTCK Xeplion KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Uzatan İlaçlar ve Santral Depresanlar",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Aditif QTc uzaması ve sedasyon/ortostatik hipotansiyon."
          },
          {
            "grup": "Karbamazepin",
            "siddet": "Orta",
            "mekanizmaVeEtki": "P-gp indüksiyonu ile paliperidon klirensini artırabilir."
          }
        ],
        "kaynak": "TİTCK Xeplion KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Paliperidon veya risperidona aşırı duyarlılık.",
          "Oral ER formu için ciddi gastrointestinal darlık (özofagus/barsak obstrüksiyonu) öyküsü."
        ],
        "kaynak": "TİTCK Xeplion KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Depo Enjeksiyon Uygulama Tekniği",
            "detay": "Xeplion kullanıma hazır enjektör enjeksiyon öncesi en az 10 saniye kuvvetlice çalkalanmalı, yalnızca derin IM (deltoid veya gluteal; yükleme deltoide) uygulanmalı ve kesinlikle IV/SC verilmemelidir."
          },
          {
            "baslik": "Oral ER Tablet Bütünlüğü",
            "detay": "Invega tabletler ezilmemeli, bölünmemeli, bütün yutulmalıdır; boş tablet kabuğunun dışkıda görülmesi normaldir."
          }
        ],
        "kaynak": "TİTCK Xeplion KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Böbrek Fonksiyonu (CrCl/eGFR) ve Enjeksiyon Takvimi",
            "zamanlama": "Başlangıçta ve aylık enjeksiyon öncesi",
            "dikkatEdilecekler": "CrCl <50 ml/dk ise depo kontrendike/doz ayarı gerekir."
          },
          {
            "parametre": "Metabolik Panel, Prolaktin ve EPS",
            "zamanlama": "Periyodik",
            "dikkatEdilecekler": "Akatizi, kilo artışı, galaktore."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Xeplion — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX13 (Paliperidone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX13",
            "dogrulamaNotu": "ATC kodu (N05AX13) ve WHO DDD bilgisi (6 mg (Oral), 2.5 mg (Parenteral depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Paliperidone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=paliperidone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Paliperidone Oral ER and Long-Acting Injectable Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=paliperidone%20palmitate%20long-acting%20injectable%20nursing%20administration",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Günlük doz yoktur; aylık en çok 150 mg (IM enjeksiyon)",
        "cocukMaksDoz": "18 yaş altında güvenlilik/etkililik gösterilmemiştir, önerilmez",
        "kullanimSaati": "Gün saati yoktur; ayda bir kez sağlık personelince kas içine uygulanır (ilk ay: 1. ve 8. gün)",
        "enSikYanEtkiler": [
          "Enjeksiyon yerinde ağrı",
          "Akatizi / kilo alımı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "zyprexa-olanzapin",
      "ticariAd": "Zyprexa",
      "etkenMadde": "Olanzapin",
      "etkenMaddeId": "olanzapin",
      "ruhsatSahibi": "Lilly İlaç Ticaret Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Rexapin",
          "firma": "Abdi İbrahim",
          "kayitId": "rexapin-olanzapin"
        },
        {
          "ad": "Ozaprin",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Oferta",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AH03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler, Oksazepinler, Tiyazepinler",
          "N05AH03 — Olanzapin"
        ],
        "whoDdd": "10 mg (Oral / Parenteral / Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı / ağızda dağılan tablet (2.5, 5, 10, 15, 20 mg)",
        "detay": "Referans olanzapin müstahzarıdır; oral tablet ve Velotab formları bulunur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2.5 / 5 / 10 / 15 / 20 mg Tablet",
            "bilesim": "Belirtilen güçte olanzapin",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani / İdame (Yetişkin)",
            "kubBilgisi": "KÜB'de şizofreni için genellikle günde 10 mg, akut mani için günde 15 mg (veya kombinasyonda 10 mg) başlangıç; olağan aralık 5–20 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Akut ve uzun süreli idame tedavi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk",
            "aciklama": "Orta-şiddetli manik epizodlar ve rekürrens önleme.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Zyprexa KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin 5-HT2A/2C, dopamin D1–D4, histamin H1 ve muskarinik reseptör antagonisti olan tiyenobenzodiazepin türevidir.",
        "farmakokinetikNotlar": [
          "Ağırlıklı CYP1A2 üzerinden metabolize olur; sigara içimi CYP1A2'yi indükleyerek olanzapin düzeyini düşürür, sigaranın bırakılması düzeyi yükseltebilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Metabolik",
            "etkiler": "Belirgin kilo alımı, iştah artışı, hiperglisemi, dislipidemi (en yüksek metabolik riskli ajanlardandır)"
          },
          {
            "sistem": "MSS / Antikolinerjik",
            "etkiler": "Somnolans, ağız kuruluğu, kabızlık, ortostatik hipotansiyon, geçici ALT/AST yükselmesi"
          }
        ],
        "kaynak": "TİTCK Zyprexa KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Ağır Metabolik Sendrom ve Diyabetik Ketoasidoz",
            "onem": "kritik",
            "aciklama": "Hızlı kilo artışı, insülin direnci, yeni başlangıçlı diyabet ve hipertrigliseridemi gelişebilir."
          },
          {
            "baslik": "Demanslı Yaşlılarda Mortalite & DRESS Sendromu",
            "onem": "kritik",
            "aciklama": "Demans psikozunda kontrendike/yüksek risk; nadir eozinofili ve sistemik semptomlarla ilaç reaksiyonu (DRESS)."
          },
          {
            "baslik": "Parenteral Benzodiazepin Etkileşimi",
            "onem": "yuksek",
            "aciklama": "IM olanzapin ile parenteral benzodiazepinin eşzamanlı verilmesi ağır kardiyorespiratuvar depresyona yol açabilir."
          }
        ],
        "kaynak": "TİTCK Zyprexa KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Olanzapin kan düzeyini belirgin artırır."
          },
          {
            "grup": "Sigara / Karbamazepin",
            "siddet": "Orta",
            "mekanizmaVeEtki": "CYP1A2 indüksiyonu ile olanzapin düzeyini düşürür."
          },
          {
            "grup": "Parenteral Benzodiazepinler",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Aşırı sedasyon ve solunum/dolaşım depresyonu riski."
          }
        ],
        "kaynak": "TİTCK Zyprexa KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Olanzapine aşırı duyarlılık.",
          "Bilinen dar açılı glokom riski (KÜB)."
        ],
        "kaynak": "TİTCK Zyprexa KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Metabolik İzlem ve Diyet Danışmanlığı",
            "detay": "Tedavi başlangıcında kilo, bel çevresi ve açlık kan şekeri kaydedilir; hastaya yüksek kalorili atıştırmalıklardan kaçınma ve fiziksel aktivite eğitimi verilir."
          },
          {
            "baslik": "Sigara Değişikliği Sorgulaması",
            "detay": "Yatan hastada sigaranın aniden kesilmesi olanzapin sedasyonunu/toksisitesini artırabileceğinden gözlem sıklaştırılır."
          }
        ],
        "kaynak": "TİTCK Zyprexa KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kilo, BKİ, Bel Çevresi, Açlık Glukoz/HbA1c ve Lipid Paneli",
            "zamanlama": "Başlangıçta, 4., 8., 12. haftalarda ve sonra 3–6 ayda bir",
            "dikkatEdilecekler": "Başlangıca göre >%7 kilo artışı, poliüri/polidipsi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Zyprexa — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lilly İlaç Ticaret Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH03 (Olanzapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH03",
            "dogrulamaNotu": "ATC kodu (N05AH03) ve WHO DDD bilgisi (10 mg (Oral / Parenteral / Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Olanzapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=olanzapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Olanzapine Metabolic Toxicity, Post-Injection Syndrome and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=olanzapine%20metabolic%20syndrome%20weight%20gain%20diabetes%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte; sedasyon belirginse akşam",
        "enSikYanEtkiler": [
          "Uyku hali",
          "İştah artışı / kilo alımı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "rexapin-olanzapin",
      "ticariAd": "Rexapin",
      "etkenMadde": "Olanzapin",
      "etkenMaddeId": "olanzapin",
      "ruhsatSahibi": "Abdi İbrahim İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Zyprexa",
          "firma": "Lilly İlaç",
          "kayitId": "zyprexa-olanzapin"
        },
        {
          "ad": "Ozaprin",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AH03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler, Oksazepinler, Tiyazepinler",
          "N05AH03 — Olanzapin"
        ],
        "whoDdd": "10 mg (Oral / Parenteral / Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (2.5, 5, 10, 15, 20 mg)",
        "detay": "Türkiye'de yaygın kullanılan eşdeğer olanzapin tablet formları (ayrıca Rexapin Pro fluoksetin kombinasyonu da mevcuttur).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2.5 / 5 / 10 / 15 / 20 mg Film Tablet",
            "bilesim": "Belirtilen güçte olanzapin",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani / İdame (Yetişkin)",
            "kubBilgisi": "KÜB'de şizofreni için genellikle günde 10 mg, akut mani için günde 15 mg (veya kombinasyonda 10 mg) başlangıç; olağan aralık 5–20 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Akut ve uzun süreli idame tedavi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk",
            "aciklama": "Orta-şiddetli manik epizodlar ve rekürrens önleme.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Rexapin KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Serotonin 5-HT2A/2C, dopamin D1–D4, histamin H1 ve muskarinik reseptör antagonisti olan tiyenobenzodiazepin türevidir.",
        "farmakokinetikNotlar": [
          "Ağırlıklı CYP1A2 üzerinden metabolize olur; sigara içimi CYP1A2'yi indükleyerek olanzapin düzeyini düşürür, sigaranın bırakılması düzeyi yükseltebilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Metabolik",
            "etkiler": "Belirgin kilo alımı, iştah artışı, hiperglisemi, dislipidemi (en yüksek metabolik riskli ajanlardandır)"
          },
          {
            "sistem": "MSS / Antikolinerjik",
            "etkiler": "Somnolans, ağız kuruluğu, kabızlık, ortostatik hipotansiyon, geçici ALT/AST yükselmesi"
          }
        ],
        "kaynak": "TİTCK Rexapin KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Ağır Metabolik Sendrom ve Diyabetik Ketoasidoz",
            "onem": "kritik",
            "aciklama": "Hızlı kilo artışı, insülin direnci, yeni başlangıçlı diyabet ve hipertrigliseridemi gelişebilir."
          },
          {
            "baslik": "Demanslı Yaşlılarda Mortalite & DRESS Sendromu",
            "onem": "kritik",
            "aciklama": "Demans psikozunda kontrendike/yüksek risk; nadir eozinofili ve sistemik semptomlarla ilaç reaksiyonu (DRESS)."
          },
          {
            "baslik": "Parenteral Benzodiazepin Etkileşimi",
            "onem": "yuksek",
            "aciklama": "IM olanzapin ile parenteral benzodiazepinin eşzamanlı verilmesi ağır kardiyorespiratuvar depresyona yol açabilir."
          }
        ],
        "kaynak": "TİTCK Rexapin KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Olanzapin kan düzeyini belirgin artırır."
          },
          {
            "grup": "Sigara / Karbamazepin",
            "siddet": "Orta",
            "mekanizmaVeEtki": "CYP1A2 indüksiyonu ile olanzapin düzeyini düşürür."
          },
          {
            "grup": "Parenteral Benzodiazepinler",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Aşırı sedasyon ve solunum/dolaşım depresyonu riski."
          }
        ],
        "kaynak": "TİTCK Rexapin KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Olanzapine aşırı duyarlılık.",
          "Bilinen dar açılı glokom riski (KÜB)."
        ],
        "kaynak": "TİTCK Rexapin KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Metabolik İzlem ve Diyet Danışmanlığı",
            "detay": "Tedavi başlangıcında kilo, bel çevresi ve açlık kan şekeri kaydedilir; hastaya yüksek kalorili atıştırmalıklardan kaçınma ve fiziksel aktivite eğitimi verilir."
          },
          {
            "baslik": "Sigara Değişikliği Sorgulaması",
            "detay": "Yatan hastada sigaranın aniden kesilmesi olanzapin sedasyonunu/toksisitesini artırabileceğinden gözlem sıklaştırılır."
          }
        ],
        "kaynak": "TİTCK Rexapin KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kilo, BKİ, Bel Çevresi, Açlık Glukoz/HbA1c ve Lipid Paneli",
            "zamanlama": "Başlangıçta, 4., 8., 12. haftalarda ve sonra 3–6 ayda bir",
            "dikkatEdilecekler": "Başlangıca göre >%7 kilo artışı, poliüri/polidipsi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Rexapin — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Abdi İbrahim İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH03 (Olanzapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH03",
            "dogrulamaNotu": "ATC kodu (N05AH03) ve WHO DDD bilgisi (10 mg (Oral / Parenteral / Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Olanzapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=olanzapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Olanzapine Metabolic Toxicity, Post-Injection Syndrome and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=olanzapine%20metabolic%20syndrome%20weight%20gain%20diabetes%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte; sedasyon belirginse akşam",
        "enSikYanEtkiler": [
          "Uyku hali",
          "İştah artışı / kilo alımı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "seroquel-ketiapin",
      "ticariAd": "Seroquel",
      "etkenMadde": "Ketiapin (Ketiapin fumarat)",
      "etkenMaddeId": "ketiapin",
      "ruhsatSahibi": "AstraZeneca İlaç San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Cedrina",
          "firma": "Sanovel İlaç",
          "kayitId": "cedrina-ketiapin"
        },
        {
          "ad": "Cedrina XR",
          "firma": "Sanovel İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketilept",
          "firma": "Farma-Tek İlaç",
          "kayitId": null
        },
        {
          "ad": "Gyrex",
          "firma": "Santa Farma İlaç",
          "kayitId": null
        },
        {
          "ad": "Ankep",
          "firma": "Angelini İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketap",
          "firma": "Helba İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketya",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketya XR",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": null
        },
        {
          "ad": "Quelept",
          "firma": "İlko İlaç",
          "kayitId": null
        },
        {
          "ad": "Quelept XR",
          "firma": "İlko İlaç",
          "kayitId": null
        },
        {
          "ad": "Quet",
          "firma": "Deva Holding",
          "kayitId": null
        },
        {
          "ad": "Quet XR",
          "firma": "Deva Holding",
          "kayitId": null
        },
        {
          "ad": "Sequa",
          "firma": "Neutec İlaç",
          "kayitId": null
        },
        {
          "ad": "Serex",
          "firma": "Gensenta İlaç",
          "kayitId": null
        },
        {
          "ad": "Keday XR",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Quetamin",
          "firma": "Humanis Sağlık",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AH04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler/Oksazepinler/Tiyazepinler",
          "N05AH04 — Ketiapin"
        ],
        "whoDdd": "400 mg (0.4 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (25, 100, 200, 300 mg) ve XR uzatılmış salımlı tablet",
        "detay": "Referans ketiapin müstahzarı; anlık salımlı ve XR (50, 150, 200, 300, 400 mg) formları bulunur.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 / 100 / 200 / 300 mg Film Tablet",
            "bilesim": "Belirtilen güce eşdeğer ketiapin fumarat",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "Seroquel XR (50–400 mg)",
            "bilesim": "Uzatılmış salımlı ketiapin fumarat",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de kademeli titrasyonla genellikle 300–800 mg/gün."
          },
          {
            "durum": "Bipolar Depresyon ve Majör Depresyonda Ek Tedavi (XR)",
            "kubBilgisi": "KÜB'de gece 50–300 mg aralığı kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkinlerde akut ve idame tedavi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk (Mani, Depresyon ve İdame)",
            "aciklama": "Hem manik hem depresif dönemlerde endike.",
            "dogrulandi": true
          },
          {
            "ad": "Majör Depresif Bozuklukta Ek Tedavi (XR)",
            "aciklama": "Monoterapiye yetersiz yanıt veren hastalarda.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Seroquel KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Düşük dozlarda güçlü H1 ve alfa-1 blokajı (sedasyon), orta dozlarda aktif metaboliti norketiapin üzerinden noradrenalin geri alım inhibisyonu ve 5-HT2A blokajı, yüksek dozlarda D2 antagonizması gösterir.",
        "farmakokinetikNotlar": [
          "CYP3A4 üzerinden metabolize olur.",
          "EPS riski en düşük atipik antipsikotiklerden biridir (Parkinson psikozunda da tercih edilebilir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / KVS",
            "etkiler": "Yoğun somnolans/uyku hali, baş dönmesi, ortostatik hipotansiyon, ağız kuruluğu"
          },
          {
            "sistem": "Metabolik",
            "etkiler": "Kilo artışı, trigliserid/kolesterol yükselmesi, kan şekeri artışı"
          }
        ],
        "kaynak": "TİTCK Seroquel KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Demanslı Yaşlılarda Mortalite & İntihar Riski (Depresyon Endikasyonunda)",
            "onem": "kritik",
            "aciklama": "Antidepresan ek kullanımında ≤24 yaş intihar uyarısı ve yaşlı demans hastalarında ölüm riski."
          },
          {
            "baslik": "Metabolik Sendrom, Hipotiroidizm ve Lens Değişiklikleri",
            "onem": "yuksek",
            "aciklama": "Serbest T4 düşüşü ve uzun süreli kullanımda nadir katarakt/lens değişikliği."
          }
        ],
        "kaynak": "TİTCK Seroquel KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, Klaritromisin, Ritonavir)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ketiapin plazma düzeyini katlayarak ağır sedasyon ve hipotansiyon oluşturur."
          },
          {
            "grup": "Fenitoin, Karbamazepin & Antihipertansifler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "CYP3A4 indükleyicileri ketiapini hızla düşürür; antihipertansiflerle ortostatik hipotansiyon artar."
          }
        ],
        "kaynak": "TİTCK Seroquel KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ketiapine aşırı duyarlılık.",
          "Güçlü CYP3A4 inhibitörleri ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Seroquel KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "XR ve Normal Form Ayrımı",
            "detay": "XR tabletler akşam öğünsüz/hafif öğün sonrası bütün olarak yutulmalıdır; kırılmamalıdır."
          },
          {
            "baslik": "Kademeli Titrasyon ve Düşme Önlemi",
            "detay": "Başlangıç titrasyonunda ortostatik hipotansiyon ve gece sedasyonu nedeniyle hasta ayağa kaldırılırken desteklenir."
          }
        ],
        "kaynak": "TİTCK Seroquel KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Metabolik Panel (Glukoz, Lipid, Kilo), TSH/sT4 ve Kan Basıncı",
            "zamanlama": "Başlangıçta ve periyodik",
            "dikkatEdilecekler": "Hipotiroidizm bulguları, senkop, hiperglisemi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Seroquel — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (AstraZeneca İlaç San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH04 (Quetiapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH04",
            "dogrulamaNotu": "ATC kodu (N05AH04) ve WHO DDD bilgisi (400 mg (0.4 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Quetiapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=quetiapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Quetiapine Dose-Dependent Pharmacology and Safety Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=quetiapine%20sedation%20orthostatic%20hypotension%20metabolic%20cataracts",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "800 mg/gün (şizofreni / mani); bipolar depresyonda 300 mg/gün",
        "cocukMaksDoz": "18 yaş altında güvenlilik/etkililik gösterilmemiştir, önerilmez",
        "kullanimSaati": "Normal salımlı: günde 2 doz (sabah-akşam); XR: günde 1 kez akşam, yemekten en az 1 saat önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Ağız kuruluğu / baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "cedrina-ketiapin",
      "ticariAd": "Cedrina",
      "etkenMadde": "Ketiapin (Ketiapin fumarat)",
      "etkenMaddeId": "ketiapin",
      "ruhsatSahibi": "Sanovel İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Seroquel",
          "firma": "AstraZeneca İlaç",
          "kayitId": "seroquel-ketiapin"
        },
        {
          "ad": "Seroquel XR",
          "firma": "AstraZeneca İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketilept",
          "firma": "Farma-Tek İlaç",
          "kayitId": null
        },
        {
          "ad": "Gyrex",
          "firma": "Santa Farma İlaç",
          "kayitId": null
        },
        {
          "ad": "Ankep",
          "firma": "Angelini İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketap",
          "firma": "Helba İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketya",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": null
        },
        {
          "ad": "Ketya XR",
          "firma": "Abdi İbrahim İlaç",
          "kayitId": null
        },
        {
          "ad": "Quelept",
          "firma": "İlko İlaç",
          "kayitId": null
        },
        {
          "ad": "Quelept XR",
          "firma": "İlko İlaç",
          "kayitId": null
        },
        {
          "ad": "Quet",
          "firma": "Deva Holding",
          "kayitId": null
        },
        {
          "ad": "Quet XR",
          "firma": "Deva Holding",
          "kayitId": null
        },
        {
          "ad": "Sequa",
          "firma": "Neutec İlaç",
          "kayitId": null
        },
        {
          "ad": "Serex",
          "firma": "Gensenta İlaç",
          "kayitId": null
        },
        {
          "ad": "Keday XR",
          "firma": "Nobel İlaç",
          "kayitId": null
        },
        {
          "ad": "Quetamin",
          "firma": "Humanis Sağlık",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AH04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler/Oksazepinler/Tiyazepinler",
          "N05AH04 — Ketiapin"
        ],
        "whoDdd": "400 mg (0.4 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (25, 50, 100, 200, 300, 400 mg)",
        "detay": "Geniş doz seçeneklerine sahip eşdeğer ketiapin film kaplı tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 / 50 / 100 / 200 / 300 / 400 mg Film Tablet",
            "bilesim": "Belirtilen güce eşdeğer ketiapin fumarat",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de kademeli titrasyonla genellikle 300–800 mg/gün."
          },
          {
            "durum": "Bipolar Depresyon ve Majör Depresyonda Ek Tedavi (XR)",
            "kubBilgisi": "KÜB'de gece 50–300 mg aralığı kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkinlerde akut ve idame tedavi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk (Mani, Depresyon ve İdame)",
            "aciklama": "Hem manik hem depresif dönemlerde endike.",
            "dogrulandi": true
          },
          {
            "ad": "Majör Depresif Bozuklukta Ek Tedavi (XR)",
            "aciklama": "Monoterapiye yetersiz yanıt veren hastalarda.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Cedrina KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Düşük dozlarda güçlü H1 ve alfa-1 blokajı (sedasyon), orta dozlarda aktif metaboliti norketiapin üzerinden noradrenalin geri alım inhibisyonu ve 5-HT2A blokajı, yüksek dozlarda D2 antagonizması gösterir.",
        "farmakokinetikNotlar": [
          "CYP3A4 üzerinden metabolize olur.",
          "EPS riski en düşük atipik antipsikotiklerden biridir (Parkinson psikozunda da tercih edilebilir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / KVS",
            "etkiler": "Yoğun somnolans/uyku hali, baş dönmesi, ortostatik hipotansiyon, ağız kuruluğu"
          },
          {
            "sistem": "Metabolik",
            "etkiler": "Kilo artışı, trigliserid/kolesterol yükselmesi, kan şekeri artışı"
          }
        ],
        "kaynak": "TİTCK Cedrina KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Demanslı Yaşlılarda Mortalite & İntihar Riski (Depresyon Endikasyonunda)",
            "onem": "kritik",
            "aciklama": "Antidepresan ek kullanımında ≤24 yaş intihar uyarısı ve yaşlı demans hastalarında ölüm riski."
          },
          {
            "baslik": "Metabolik Sendrom, Hipotiroidizm ve Lens Değişiklikleri",
            "onem": "yuksek",
            "aciklama": "Serbest T4 düşüşü ve uzun süreli kullanımda nadir katarakt/lens değişikliği."
          }
        ],
        "kaynak": "TİTCK Cedrina KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, Klaritromisin, Ritonavir)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ketiapin plazma düzeyini katlayarak ağır sedasyon ve hipotansiyon oluşturur."
          },
          {
            "grup": "Fenitoin, Karbamazepin & Antihipertansifler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "CYP3A4 indükleyicileri ketiapini hızla düşürür; antihipertansiflerle ortostatik hipotansiyon artar."
          }
        ],
        "kaynak": "TİTCK Cedrina KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ketiapine aşırı duyarlılık.",
          "Güçlü CYP3A4 inhibitörleri ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Cedrina KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "XR ve Normal Form Ayrımı",
            "detay": "XR tabletler akşam öğünsüz/hafif öğün sonrası bütün olarak yutulmalıdır; kırılmamalıdır."
          },
          {
            "baslik": "Kademeli Titrasyon ve Düşme Önlemi",
            "detay": "Başlangıç titrasyonunda ortostatik hipotansiyon ve gece sedasyonu nedeniyle hasta ayağa kaldırılırken desteklenir."
          }
        ],
        "kaynak": "TİTCK Cedrina KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Metabolik Panel (Glukoz, Lipid, Kilo), TSH/sT4 ve Kan Basıncı",
            "zamanlama": "Başlangıçta ve periyodik",
            "dikkatEdilecekler": "Hipotiroidizm bulguları, senkop, hiperglisemi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Cedrina — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanovel İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH04 (Quetiapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH04",
            "dogrulamaNotu": "ATC kodu (N05AH04) ve WHO DDD bilgisi (400 mg (0.4 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Quetiapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=quetiapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Quetiapine Dose-Dependent Pharmacology and Safety Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=quetiapine%20sedation%20orthostatic%20hypotension%20metabolic%20cataracts",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "800 mg/gün (şizofreni / mani); bipolar depresyonda 300 mg/gün",
        "cocukMaksDoz": "18 yaş altında güvenlilik/etkililik gösterilmemiştir, önerilmez",
        "kullanimSaati": "Normal salımlı: günde 2 doz (sabah-akşam); XR: günde 1 kez akşam, yemekten en az 1 saat önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Ağız kuruluğu / baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "abilify-aripiprazol",
      "ticariAd": "Abilify",
      "etkenMadde": "Aripiprazol",
      "etkenMaddeId": "aripiprazol",
      "ruhsatSahibi": "Abdi İbrahim Otsuka İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Abizol",
          "firma": "Nobel İlaç",
          "kayitId": "abizol-aripiprazol"
        },
        {
          "ad": "Ignis",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Arisppa",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (D2/5-HT1A Parsiyel Agonist)",
      "atcKodu": {
        "kod": "N05AX12",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer",
          "N05AX12 — Aripiprazol"
        ],
        "whoDdd": "15 mg (Oral / Parenteral), 13.3 mg (Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX12",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (2, 5, 10, 15, 20, 30 mg) ve Oral çözelti (1 mg/ml)",
        "detay": "Referans aripiprazol tablet ve oral çözelti formları (uzun etkili Abilify Maintena flakon formu da ruhsatlıdır).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 / 5 / 10 / 15 / 20 / 30 mg Tablet",
            "bilesim": "Belirtilen güçte aripiprazol",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "1 mg/ml Oral Çözelti",
            "bilesim": "1 ml'de 1 mg aripiprazol",
            "ambalaj": "150 ml şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 1 kez 10–15 mg başlangıç; etkili aralık 10–30 mg/gün (maks. 30 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkin ve ergen (≥15 yaş KÜB kapsamına göre) şizofreni.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar I Bozukluk",
            "aciklama": "Manik epizodlar ve yeni manik dönemlerin önlenmesi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Abilify KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Dopamin D2 ve serotonin 5-HT1A reseptörlerinde parsiyel agonist, 5-HT2A reseptörlerinde antagonist etki gösterir (dopamin sistem stabilizatörü).",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 75 saattir; CYP2D6 ve CYP3A4 ile metabolize olur.",
          "Kilo artışı ve prolaktin yükseltme riski diğer birçok atipik ajana göre düşüktür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik",
            "etkiler": "Akatizi (yerinde duramama hissi — görece sık), uykusuzluk, anksiyete, baş ağrısı, tremor"
          },
          {
            "sistem": "GİS",
            "etkiler": "Bulantı, dispepsi, kabızlık"
          }
        ],
        "kaynak": "TİTCK Abilify KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Dürtü Kontrol Bozuklukları",
            "onem": "yuksek",
            "aciklama": "Patolojik kumar oynama, aşırı alışveriş, hiperseksüalite veya tıkınırcasına yeme dürtüleri bildirilmiştir; sorgulanmalıdır."
          },
          {
            "baslik": "Şiddetli Akatizi ve Demanslı Yaşlılarda Mortalite",
            "onem": "kritik",
            "aciklama": "Akatizi tedavi bırakma ve ajitasyon/intihar riskiyle karışabilir; demanslı yaşlılarda mortalite uyarısı geçerlidir."
          }
        ],
        "kaynak": "TİTCK Abilify KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin) & CYP3A4 İnhibitörleri",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Aripiprazol düzeyini yükselttiği için KÜB uyarınca doz azaltımı gerekir."
          },
          {
            "grup": "Karbamazepin (CYP3A4 İndükleyici)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Aripiprazol kan düzeyini yaklaşık %70 düşürebilir."
          }
        ],
        "kaynak": "TİTCK Abilify KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Aripiprazole aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Abilify KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Akatizi Ayırıcı Gözlemi",
            "detay": "Hastada gelişen huzursuzluk ve yerinde duramama halinin psikotik ajitasyon değil ilaca bağlı akatizi olabileceği değerlendirilmelidir."
          },
          {
            "baslik": "Sabah Uygulaması",
            "detay": "Aktive edici özelliği nedeniyle uykusuzluğu azaltmak için genellikle sabah uygulanır."
          }
        ],
        "kaynak": "TİTCK Abilify KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Akatizi / EPS ve Dürtü Kontrolü",
            "zamanlama": "İlk 2–4 hafta ve her kontrolde",
            "dikkatEdilecekler": "Bacaklarda huzursuzluk, yeni gelişen kumar/harcama dürtüsü."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Abilify — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Abdi İbrahim Otsuka İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX12 (Aripiprazole)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX12",
            "dogrulamaNotu": "ATC kodu (N05AX12) ve WHO DDD bilgisi (15 mg (Oral / Parenteral), 13.3 mg (Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Aripiprazole Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=aripiprazole",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Aripiprazole Partial Agonism, Akathisia and Impulse Control Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=aripiprazole%20akathisia%20impulse%20control%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "30 mg/gün",
        "cocukMaksDoz": "13–17 yaş: 30 mg/gün'ü aşmamalı (hedef doz genellikle 10 mg); şizofreni için 15 yaş ve üzeri",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (genellikle sabah); yemekten bağımsız",
        "enSikYanEtkiler": [
          "Akatizi (yerinde duramama)",
          "Baş ağrısı / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "abizol-aripiprazol",
      "ticariAd": "Abizol",
      "etkenMadde": "Aripiprazol",
      "etkenMaddeId": "aripiprazol",
      "ruhsatSahibi": "Nobel İlaç Sanayii ve Ticaret A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Abilify",
          "firma": "Abdi İbrahim Otsuka",
          "kayitId": "abilify-aripiprazol"
        },
        {
          "ad": "Ignis",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (D2/5-HT1A Parsiyel Agonist)",
      "atcKodu": {
        "kod": "N05AX12",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer",
          "N05AX12 — Aripiprazol"
        ],
        "whoDdd": "15 mg (Oral / Parenteral), 13.3 mg (Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX12",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet, Ağızda Dağılan Tablet (Easytab) ve Oral Çözelti (1 mg/ml)",
        "detay": "5, 10, 15, 30 mg tablet, ağızda dağılan tablet ve 1 mg/ml oral çözelti seçenekleri.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 / 10 / 15 / 30 mg Tablet & Easytab",
            "bilesim": "Belirtilen güçte aripiprazol",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "1 mg/ml Oral Çözelti",
            "bilesim": "1 ml'de 1 mg aripiprazol",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 1 kez 10–15 mg başlangıç; etkili aralık 10–30 mg/gün (maks. 30 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkin ve ergen (≥15 yaş KÜB kapsamına göre) şizofreni.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar I Bozukluk",
            "aciklama": "Manik epizodlar ve yeni manik dönemlerin önlenmesi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Abizol KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Dopamin D2 ve serotonin 5-HT1A reseptörlerinde parsiyel agonist, 5-HT2A reseptörlerinde antagonist etki gösterir (dopamin sistem stabilizatörü).",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü yaklaşık 75 saattir; CYP2D6 ve CYP3A4 ile metabolize olur.",
          "Kilo artışı ve prolaktin yükseltme riski diğer birçok atipik ajana göre düşüktür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik",
            "etkiler": "Akatizi (yerinde duramama hissi — görece sık), uykusuzluk, anksiyete, baş ağrısı, tremor"
          },
          {
            "sistem": "GİS",
            "etkiler": "Bulantı, dispepsi, kabızlık"
          }
        ],
        "kaynak": "TİTCK Abizol KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Dürtü Kontrol Bozuklukları",
            "onem": "yuksek",
            "aciklama": "Patolojik kumar oynama, aşırı alışveriş, hiperseksüalite veya tıkınırcasına yeme dürtüleri bildirilmiştir; sorgulanmalıdır."
          },
          {
            "baslik": "Şiddetli Akatizi ve Demanslı Yaşlılarda Mortalite",
            "onem": "kritik",
            "aciklama": "Akatizi tedavi bırakma ve ajitasyon/intihar riskiyle karışabilir; demanslı yaşlılarda mortalite uyarısı geçerlidir."
          }
        ],
        "kaynak": "TİTCK Abizol KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin) & CYP3A4 İnhibitörleri",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Aripiprazol düzeyini yükselttiği için KÜB uyarınca doz azaltımı gerekir."
          },
          {
            "grup": "Karbamazepin (CYP3A4 İndükleyici)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Aripiprazol kan düzeyini yaklaşık %70 düşürebilir."
          }
        ],
        "kaynak": "TİTCK Abizol KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Aripiprazole aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Abizol KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Akatizi Ayırıcı Gözlemi",
            "detay": "Hastada gelişen huzursuzluk ve yerinde duramama halinin psikotik ajitasyon değil ilaca bağlı akatizi olabileceği değerlendirilmelidir."
          },
          {
            "baslik": "Sabah Uygulaması",
            "detay": "Aktive edici özelliği nedeniyle uykusuzluğu azaltmak için genellikle sabah uygulanır."
          }
        ],
        "kaynak": "TİTCK Abizol KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Akatizi / EPS ve Dürtü Kontrolü",
            "zamanlama": "İlk 2–4 hafta ve her kontrolde",
            "dikkatEdilecekler": "Bacaklarda huzursuzluk, yeni gelişen kumar/harcama dürtüsü."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Abizol — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Nobel İlaç Sanayii ve Ticaret A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX12 (Aripiprazole)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX12",
            "dogrulamaNotu": "ATC kodu (N05AX12) ve WHO DDD bilgisi (15 mg (Oral / Parenteral), 13.3 mg (Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Aripiprazole Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=aripiprazole",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Aripiprazole Partial Agonism, Akathisia and Impulse Control Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=aripiprazole%20akathisia%20impulse%20control%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "30 mg/gün",
        "cocukMaksDoz": "13–17 yaş: 30 mg/gün'ü aşmamalı (hedef doz genellikle 10 mg); şizofreni için 15 yaş ve üzeri",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (genellikle sabah); yemekten bağımsız",
        "enSikYanEtkiler": [
          "Akatizi (yerinde duramama)",
          "Baş ağrısı / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "leponex-klozapin",
      "ticariAd": "Leponex",
      "etkenMadde": "Klozapin",
      "etkenMaddeId": "klozapin",
      "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Clonex",
          "firma": "ADEKA İlaç",
          "kayitId": "clonex-klozapin"
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (Tedaviye Dirençli Şizofreni)",
      "atcKodu": {
        "kod": "N05AH02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoanaleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler/Oksazepinler/Tiyazepinler",
          "N05AH02 — Klozapin"
        ],
        "whoDdd": "300 mg (0.3 g, Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (25 mg ve 100 mg)",
        "detay": "TİTCK özel kan izlem protokolü (beyaz reçete + hemogram izlem formu) ile kullanılan referans klozapin tabletleri.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 mg / 100 mg Tablet",
            "bilesim": "25 mg veya 100 mg klozapin",
            "ambalaj": "50 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Tedaviye Dirençli Şizofreni / İntihar Riski (Yetişkin)",
            "kubBilgisi": "KÜB'de 1. gün 12.5 mg (1–2 kez) ile çok yavaş başlanıp kademeli olarak genellikle 200–450 mg/gün düzeyine (maks. 900 mg/gün) titre edilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Tedaviye Dirençli Şizofreni",
            "aciklama": "En az iki antipsikotiğe yanıt vermeyen veya tolere edemeyen hastalarda altın standart.",
            "dogrulandi": true
          },
          {
            "ad": "Parkinson Hastalığı Seyrindeki Psikotik Bozukluklar",
            "aciklama": "Standart tedavilerin başarısız olduğu olgular (KÜB).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Leponex KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D4, 5-HT2A, alfa-1, H1 ve muskarinik reseptörlere yüksek afiniteli, D2 blokajı görece düşük/hızlı ayrışan atipik antipsikotiktir.",
        "farmakokinetikNotlar": [
          "CYP1A2 başlıca metabolizma yoludur; sigara bırakma veya enfeksiyon/inflamasyon klozapin düzeyini hızla toksik seviyelere çıkarabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Otonomik / MSS",
            "etkiler": "Yoğun sedasyon, hipersalivasyon (özellikle gece salya akması), taşikardi, baş dönmesi, kabızlık"
          },
          {
            "sistem": "Metabolik",
            "etkiler": "Kilo artışı, hiperglisemi, dislipidemi"
          }
        ],
        "kaynak": "TİTCK Leponex KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Nötropeni / Agranülositoz (Zorunlu Hemogram Takibi)",
            "onem": "kritik",
            "aciklama": "İlk 18 hafta haftalık, sonrasında aylık WBC ve Mutlak Nötrofil Sayısı (ANC) takibi zorunludur; yeşil/sarı/kırmızı kan izlem eşiklerine uyulmalıdır."
          },
          {
            "baslik": "Miyokardit ve Kardiyomiyopati",
            "onem": "kritik",
            "aciklama": "Özellikle ilk 4–8 haftada açıklanamayan taşikardi, ateş, göğüs ağrısı veya dispne miyokarditi düşündürmelidir."
          },
          {
            "baslik": "Şiddetli GİS Hipomotilitesi / Paralitik İleus & Nöbetler",
            "onem": "kritik",
            "aciklama": "Antikolinerjik etkiye bağlı ağır kabızlık ileus ve barsak nekrozuna ilerleyebilir; yüksek dozlarda nöbet riski artar."
          },
          {
            "baslik": "Ortostatik Hipotansiyon / Kollaps (İlk Dozlarda)",
            "onem": "yuksek",
            "aciklama": "48 saatten uzun tedavi kesintisi sonrası başlangıç dozuna (12.5 mg) dönülmelidir."
          }
        ],
        "kaynak": "TİTCK Leponex KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Kemik İliğini Baskılayan İlaçlar (Karbamazepin, Sitotoksikler, Uzun Etkili Depolar)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Agranülositoz riski katlanır."
          },
          {
            "grup": "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Klozapin düzeyini 5–10 kata kadar yükseltebilir."
          },
          {
            "grup": "Benzodiazepinler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Özellikle başlangıçta kardiyorespiratuvar kollaps riski."
          }
        ],
        "kaynak": "TİTCK Leponex KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "İlaca bağlı granülositopeni/agranülositoz öyküsü veya bozulmuş kemik iliği fonksiyonu.",
          "Düzenli kan sayımı (WBC/ANC) yapılamayan hastalar.",
          "Kontrolsüz epilepsi, paralitik ileus, aktif karaciğer hastalığı veya ağır kalp hastalığı (miyokardit)."
        ],
        "kaynak": "TİTCK Leponex KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Hemogram Onayı Olmadan İlaç Verilmemesi",
            "detay": "Her ilaç dağıtımı/reçetesi öncesi güncel WBC ve ANC değerleri (TİTCK Klozapin İzlem Formu protokolü) mutlaka kontrol edilmelidir."
          },
          {
            "baslik": "Günlük Barsak Alışkanlığı ve Vital Takip",
            "detay": "Kabızlık proaktif sorgulanmalı, ilk haftalarda ateş, istirahat nabzı (>100–120/dk) ve ortostatik tansiyon yakından izlenmelidir."
          },
          {
            "baslik": "48 Saat Kesinti Kuralı",
            "detay": "Hasta ilacını 2 günden fazla almadıysa eski doza doğrudan devam edilmez; hekime danışılıp 12.5 mg'dan yeniden titre edilir."
          }
        ],
        "kaynak": "TİTCK Leponex KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "WBC ve ANC (Hemogram)",
            "zamanlama": "İlk 18 hafta haftalık, sonra en az aylık",
            "dikkatEdilecekler": "WBC <3000/mm³ veya ANC <1500/mm³ eşiği; ateş/boğaz ağrısı."
          },
          {
            "parametre": "Troponin, CRP, EKG ve Vital Bulgular",
            "zamanlama": "Başlangıçta ve ilk 8 haftada semptom/taşikardi varsa",
            "dikkatEdilecekler": "İstirahat taşikardisi, göğüs ağrısı, ateş (miyokardit)."
          },
          {
            "parametre": "Barsak Motilitesi ve Metabolik Panel",
            "zamanlama": "Her vizitte / periyodik",
            "dikkatEdilecekler": "Kabızlık, karın ağrısı, açlık glukoz/lipid."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Leponex — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH02 (Clozapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH02",
            "dogrulamaNotu": "ATC kodu (N05AH02) ve WHO DDD bilgisi (300 mg (0.3 g, Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Clozapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=clozapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Clozapine Hematological, Cardiac and GI Safety Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=clozapine%20agranulocytosis%20myocarditis%20ANC%20monitoring%20constipation%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "900 mg/gün",
        "cocukMaksDoz": "16 yaş altında önerilmez",
        "kullanimSaati": "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce (200 mg'a kadar tek akşam dozu)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Aşırı tükürük salgısı (hipersalivasyon)"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "clonex-klozapin",
      "ticariAd": "Clonex",
      "etkenMadde": "Klozapin",
      "etkenMaddeId": "klozapin",
      "ruhsatSahibi": "ADEKA İlaç Sanayi ve Ticaret A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Leponex",
          "firma": "Novartis",
          "kayitId": "leponex-klozapin"
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (Tedaviye Dirençli Şizofreni)",
      "atcKodu": {
        "kod": "N05AH02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoanaleptikler",
          "N05A — Antipsikotikler",
          "N05AH — Diazepinler/Oksazepinler/Tiyazepinler",
          "N05AH02 — Klozapin"
        ],
        "whoDdd": "300 mg (0.3 g, Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (25 mg ve 100 mg)",
        "detay": "Aynı kan izlem protokolüne tabi eşdeğer 25 mg ve 100 mg klozapin tabletleri.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 mg / 100 mg Tablet",
            "bilesim": "25 mg veya 100 mg klozapin",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Tedaviye Dirençli Şizofreni / İntihar Riski (Yetişkin)",
            "kubBilgisi": "KÜB'de 1. gün 12.5 mg (1–2 kez) ile çok yavaş başlanıp kademeli olarak genellikle 200–450 mg/gün düzeyine (maks. 900 mg/gün) titre edilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Tedaviye Dirençli Şizofreni",
            "aciklama": "En az iki antipsikotiğe yanıt vermeyen veya tolere edemeyen hastalarda altın standart.",
            "dogrulandi": true
          },
          {
            "ad": "Parkinson Hastalığı Seyrindeki Psikotik Bozukluklar",
            "aciklama": "Standart tedavilerin başarısız olduğu olgular (KÜB).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Clonex KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D4, 5-HT2A, alfa-1, H1 ve muskarinik reseptörlere yüksek afiniteli, D2 blokajı görece düşük/hızlı ayrışan atipik antipsikotiktir.",
        "farmakokinetikNotlar": [
          "CYP1A2 başlıca metabolizma yoludur; sigara bırakma veya enfeksiyon/inflamasyon klozapin düzeyini hızla toksik seviyelere çıkarabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Otonomik / MSS",
            "etkiler": "Yoğun sedasyon, hipersalivasyon (özellikle gece salya akması), taşikardi, baş dönmesi, kabızlık"
          },
          {
            "sistem": "Metabolik",
            "etkiler": "Kilo artışı, hiperglisemi, dislipidemi"
          }
        ],
        "kaynak": "TİTCK Clonex KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Nötropeni / Agranülositoz (Zorunlu Hemogram Takibi)",
            "onem": "kritik",
            "aciklama": "İlk 18 hafta haftalık, sonrasında aylık WBC ve Mutlak Nötrofil Sayısı (ANC) takibi zorunludur; yeşil/sarı/kırmızı kan izlem eşiklerine uyulmalıdır."
          },
          {
            "baslik": "Miyokardit ve Kardiyomiyopati",
            "onem": "kritik",
            "aciklama": "Özellikle ilk 4–8 haftada açıklanamayan taşikardi, ateş, göğüs ağrısı veya dispne miyokarditi düşündürmelidir."
          },
          {
            "baslik": "Şiddetli GİS Hipomotilitesi / Paralitik İleus & Nöbetler",
            "onem": "kritik",
            "aciklama": "Antikolinerjik etkiye bağlı ağır kabızlık ileus ve barsak nekrozuna ilerleyebilir; yüksek dozlarda nöbet riski artar."
          },
          {
            "baslik": "Ortostatik Hipotansiyon / Kollaps (İlk Dozlarda)",
            "onem": "yuksek",
            "aciklama": "48 saatten uzun tedavi kesintisi sonrası başlangıç dozuna (12.5 mg) dönülmelidir."
          }
        ],
        "kaynak": "TİTCK Clonex KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Kemik İliğini Baskılayan İlaçlar (Karbamazepin, Sitotoksikler, Uzun Etkili Depolar)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Agranülositoz riski katlanır."
          },
          {
            "grup": "Fluvoksamin / Siprofloksasin (CYP1A2 İnhibitörleri)",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Klozapin düzeyini 5–10 kata kadar yükseltebilir."
          },
          {
            "grup": "Benzodiazepinler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Özellikle başlangıçta kardiyorespiratuvar kollaps riski."
          }
        ],
        "kaynak": "TİTCK Clonex KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "İlaca bağlı granülositopeni/agranülositoz öyküsü veya bozulmuş kemik iliği fonksiyonu.",
          "Düzenli kan sayımı (WBC/ANC) yapılamayan hastalar.",
          "Kontrolsüz epilepsi, paralitik ileus, aktif karaciğer hastalığı veya ağır kalp hastalığı (miyokardit)."
        ],
        "kaynak": "TİTCK Clonex KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Hemogram Onayı Olmadan İlaç Verilmemesi",
            "detay": "Her ilaç dağıtımı/reçetesi öncesi güncel WBC ve ANC değerleri (TİTCK Klozapin İzlem Formu protokolü) mutlaka kontrol edilmelidir."
          },
          {
            "baslik": "Günlük Barsak Alışkanlığı ve Vital Takip",
            "detay": "Kabızlık proaktif sorgulanmalı, ilk haftalarda ateş, istirahat nabzı (>100–120/dk) ve ortostatik tansiyon yakından izlenmelidir."
          },
          {
            "baslik": "48 Saat Kesinti Kuralı",
            "detay": "Hasta ilacını 2 günden fazla almadıysa eski doza doğrudan devam edilmez; hekime danışılıp 12.5 mg'dan yeniden titre edilir."
          }
        ],
        "kaynak": "TİTCK Clonex KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "WBC ve ANC (Hemogram)",
            "zamanlama": "İlk 18 hafta haftalık, sonra en az aylık",
            "dikkatEdilecekler": "WBC <3000/mm³ veya ANC <1500/mm³ eşiği; ateş/boğaz ağrısı."
          },
          {
            "parametre": "Troponin, CRP, EKG ve Vital Bulgular",
            "zamanlama": "Başlangıçta ve ilk 8 haftada semptom/taşikardi varsa",
            "dikkatEdilecekler": "İstirahat taşikardisi, göğüs ağrısı, ateş (miyokardit)."
          },
          {
            "parametre": "Barsak Motilitesi ve Metabolik Panel",
            "zamanlama": "Her vizitte / periyodik",
            "dikkatEdilecekler": "Kabızlık, karın ağrısı, açlık glukoz/lipid."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Clonex — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (ADEKA İlaç Sanayi ve Ticaret A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AH02 (Clozapine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AH02",
            "dogrulamaNotu": "ATC kodu (N05AH02) ve WHO DDD bilgisi (300 mg (0.3 g, Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Clozapine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=clozapine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Clozapine Hematological, Cardiac and GI Safety Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=clozapine%20agranulocytosis%20myocarditis%20ANC%20monitoring%20constipation%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "900 mg/gün",
        "cocukMaksDoz": "16 yaş altında önerilmez",
        "kullanimSaati": "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce (200 mg'a kadar tek akşam dozu)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Aşırı tükürük salgısı (hipersalivasyon)"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "solian-amisulpirid",
      "ticariAd": "Solian",
      "etkenMadde": "Amisülpirid",
      "etkenMaddeId": "amisulpirid",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (Benzamid Türevi)",
      "atcKodu": {
        "kod": "N05AL05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AL — Benzamidler",
          "N05AL05 — Amisülpirid"
        ],
        "whoDdd": "400 mg (0.4 g, Oral), 7.5 mg (Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AL05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (200 mg, 400 mg) ve Oral solüsyon",
        "detay": "200 mg ve 400 mg tablet ile oral solüsyon formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "200 mg / 400 mg Tablet",
            "bilesim": "200 mg veya 400 mg amisülpirid",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Akut Psikotik Ataklar / Negatif Belirtiler (Yetişkin)",
            "kubBilgisi": "KÜB'de negatif belirtiler için 50–300 mg/gün, akut pozitif ataklar için 400–800 mg/gün (maks. 1200 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni (Akut ve Kronik)",
            "aciklama": "Pozitif ve primer negatif belirtilerin tedavisinde.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Solian KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D2 ve D3 dopamin reseptörlerine yüksek seçicilikle bağlanan benzamid türevidir; düşük dozlarda presinaptik D2/D3 blokajı ile negatif belirtilere, yüksek dozlarda postsinaptik D2 blokajı ile pozitif belirtilere etki eder.",
        "farmakokinetikNotlar": [
          "Minimum düzeyde metabolize olur ve böbreklerden değişmeden atılır; böbrek yetmezliğinde doz azaltılmalıdır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Endokrin",
            "etkiler": "Çok belirgin prolaktin artışı (galaktore, amenore, jinekomasti)"
          },
          {
            "sistem": "Nörolojik",
            "etkiler": "Uykusuzluk, anksiyete, akatizi, distoni, kilo alımı"
          }
        ],
        "kaynak": "TİTCK Solian KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Doza Bağımlı QT Uzaması ve Torsades de Pointes",
            "onem": "kritik",
            "aciklama": "Özellikle yüksek dozlarda, bradikardide ve hipokalemide aritmi riski."
          },
          {
            "baslik": "Belirgin Hiperprolaktinemi ve Prolaktine Bağlı Tümör Kontrendikasyonu",
            "onem": "yuksek",
            "aciklama": "Prolaktinoma ve meme kanseri olgularında kontrendikedir."
          }
        ],
        "kaynak": "TİTCK Solian KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Uzatan İlaçlar (Sınıf IA/III Antiaritmikler) ve Levodopa",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Aritmi riski ve karşılıklı etki antagonizması."
          }
        ],
        "kaynak": "TİTCK Solian KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Amisülpiride aşırı duyarlılık.",
          "Prolaktine bağımlı tümörler (hipofiz prolaktinoması, meme kanseri).",
          "Feokromositoma, emzirme, 15 yaş altı çocuklar, levodopa ile kombinasyon."
        ],
        "kaynak": "TİTCK Solian KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Böbrek Fonksiyonu Kontrolü",
            "detay": "Renal atılım nedeniyle böbrek yetmezliği olan hastalarda doz azaltımı hekimle kontrol edilir."
          },
          {
            "baslik": "Prolaktin Belirtileri Sorgulaması",
            "detay": "Amenore, galaktore ve cinsel yan etkiler düzenli takip edilir."
          }
        ],
        "kaynak": "TİTCK Solian KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG (QTc), Serum Kreatinin ve Prolaktin Bulguları",
            "zamanlama": "Başlangıçta ve doz artışlarında",
            "dikkatEdilecekler": "QTc uzaması, galaktore, EPS."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Solian — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AL05 (Amisulpride)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AL05",
            "dogrulamaNotu": "ATC kodu (N05AL05) ve WHO DDD bilgisi (400 mg (0.4 g, Oral), 7.5 mg (Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Amisulpride",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Amisülpirid ABD'de psikiyatrik oral endikasyonda FDA ruhsatlı değildir (yalnızca düşük doz IV antiemetik formu mevcuttur); TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Amisulpride Renal Clearance, Prolactin and QTc Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=amisulpride%20hyperprolactinemia%20QTc%20renal%20excretion%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "1200 mg/gün",
        "cocukMaksDoz": "Ergenlik öncesi ve 18 yaş altında önerilmez",
        "kullanimSaati": "400 mg'a kadar günde 1 kez; üzeri sabah-akşam 2 doza bölünür",
        "enSikYanEtkiler": [
          "Prolaktin artışı (süt gelmesi, adet düzensizliği)",
          "Uykusuzluk / anksiyete"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "dogmatil-sulpirid",
      "ticariAd": "Dogmatil",
      "etkenMadde": "Sülpirid",
      "etkenMaddeId": "sulpirid",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Sülpir",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Benzamid Türevi Antipsikotikler",
      "atcKodu": {
        "kod": "N05AL01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AL — Benzamidler",
          "N05AL01 — Sülpirid"
        ],
        "whoDdd": "800 mg (0.8 g, Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AL01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (50 mg), Tablet (200 mg Fort) ve Oral solüsyon",
        "detay": "50 mg kapsül, 200 mg tablet (Fort) ve oral solüsyon formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg Kapsül / 200 mg Tablet",
            "bilesim": "50 mg veya 200 mg sülpirid",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Akut/Kronik Psikozlar ve Vertigo/Somatoform Durumlar",
            "kubBilgisi": "KÜB'de düşük dozlarda (50–150 mg/gün) anksiyete/vertigo; psikotik durumlarda 400–800 mg/gün (maks. 1200 mg/gün) aralığı kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni ve Akut Psikotik Durumlar",
            "aciklama": "Pozitif ve negatif semptomlu psikozlar.",
            "dogrulandi": true
          },
          {
            "ad": "Vertigo ve Somatoform / İnhibe Depresif Durumlar",
            "aciklama": "Düşük dozlarda KÜB onaylı kullanım.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Dogmatil KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Seçici D2/D3 dopamin reseptör antagonistidir; antipsikotik ve düşük dozlarda disinhibe edici/antiemetik etki gösterir.",
        "farmakokinetikNotlar": [
          "Böbrekler yoluyla değişmeden atılır; CYP450 etkileşimi düşüktür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Endokrin / MSS",
            "etkiler": "Hiperprolaktinemi (galaktore, amenore), uyku hali veya uykusuzluk, kilo alımı, EPS"
          }
        ],
        "kaynak": "TİTCK Dogmatil KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Prolaktine Bağımlı Tümörler ve QT Uzaması",
            "onem": "kritik",
            "aciklama": "Prolaktin artışına bağlı kontrendikasyonlar ve yüksek dozlarda aritmi/NMS riski."
          }
        ],
        "kaynak": "TİTCK Dogmatil KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Levodopa ve QT Uzatan İlaçlar",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Karşılıklı antagonizma ve ventriküler aritmi riski."
          }
        ],
        "kaynak": "TİTCK Dogmatil KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Sülpiride aşırı duyarlılık.",
          "Feokromositoma.",
          "Prolaktinoma ve meme kanseri gibi prolaktine bağımlı tümörler.",
          "Akut porfiri."
        ],
        "kaynak": "TİTCK Dogmatil KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah/Öğle Uygulama Tercihi",
            "detay": "Düşük dozlarda uyarıcı/uykusuzluk yapıcı etki olabileceğinden geç akşam uygulanmasından genellikle kaçınılır."
          }
        ],
        "kaynak": "TİTCK Dogmatil KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Endokrin Bulgular, EPS ve Böbrek Fonksiyonu",
            "zamanlama": "Periyodik",
            "dikkatEdilecekler": "Galaktore, amenore, parkinsonizm."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Dogmatil — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AL01 (Sulpiride)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AL01",
            "dogrulamaNotu": "ATC kodu (N05AL01) ve WHO DDD bilgisi (800 mg (0.8 g, Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Sulpiride",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Sülpirid ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Sulpiride Clinical Use, Endocrine Profile and Renal Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=sulpiride%20hyperprolactinemia%20psychosis%20vertigo%20renal%20clearance",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "1200 mg/gün",
        "cocukMaksDoz": "6 yaş üzeri: 5–10 mg/kg/gün",
        "kullanimSaati": "Sabah ve öğle bölünmüş dozlarda; son doz öğleden sonra erken (uykusuzluğu önlemek için)",
        "enSikYanEtkiler": [
          "Prolaktin artışı",
          "Uyku hali veya uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "zeldox-ziprasidon",
      "ticariAd": "Zeldox",
      "etkenMadde": "Ziprasidon (Ziprasidon hidroklorür / mesilat)",
      "etkenMaddeId": "ziprasidon",
      "ruhsatSahibi": "Pfizer İlaçları Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik (İkinci Kuşak) Antipsikotikler",
      "atcKodu": {
        "kod": "N05AE04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AE — İndol Türevleri",
          "N05AE04 — Ziprasidon"
        ],
        "whoDdd": "80 mg (Oral), 40 mg (Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AE04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Sert kapsül (20, 40, 60, 80 mg) ve IM enjeksiyonluk toz",
        "detay": "Oral sert jelatin kapsül ve akut ajitasyonda kısa süreli IM flakon formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "20 / 40 / 60 / 80 mg Sert Kapsül",
            "bilesim": "Belirtilen güçte ziprasidon",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "20 mg/ml IM Flakon",
            "bilesim": "Ziprasidon mesilat",
            "ambalaj": "Flakon + çözücü"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve Bipolar Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 2 kez 40 mg (yemekle); maksimum günde 2 kez 80 mg (160 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni ve Bipolar I Mani / Karma Epizodlar",
            "aciklama": "Kilo artışı profili nötr/düşük atipik seçenek.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Zeldox KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D2 ve 5-HT2A reseptör antagonizmasına ek olarak 5-HT1A agonizması ve serotonin/noradrenalin geri alım inhibisyonu gösterir.",
        "farmakokinetikNotlar": [
          "Oral biyoyararlanımının yeterli olması için MUTLAKA en az ~500 kcal içeren bir öğünle alınmalıdır; aç karnına emilimi yarı yarıya düşer."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / KVS",
            "etkiler": "Somnolans, baş dönmesi, akatizi, EPS, bulantı"
          }
        ],
        "kaynak": "TİTCK Zeldox KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "QTc Aralığı Uzaması ve Torsades de Pointes",
            "onem": "kritik",
            "aciklama": "Diğer birçok atipik antipsikotiğe göre QTc uzatma potansiyeli daha yüksektir; QT uzatan ilaçlarla kontrendikedir."
          },
          {
            "baslik": "DRESS (Eozinofili ve Sistemik Semptomlu İlaç Reaksiyonu)",
            "onem": "kritik",
            "aciklama": "Ateş, yaygın döküntü ve lenfadenopati gelişirse ilaç derhal kesilmelidir."
          }
        ],
        "kaynak": "TİTCK Zeldox KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Aralığını Uzatan Tüm İlaçlar (Sınıf IA/III Antiaritmikler, Haloperidol, Sotalol, Moksifloksasin)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Fatal aritmi riski."
          }
        ],
        "kaynak": "TİTCK Zeldox KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Bilinen QT aralığı uzaması veya konjenital uzun QT sendromu.",
          "Yakın tarihli akut miyokard enfarktüsü veya dekompanse kalp yetmezliği.",
          "QT aralığını uzatan ilaçlarla eşzamanlı tedavi."
        ],
        "kaynak": "TİTCK Zeldox KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Mutlaka Tok Karnına Uygulama (Kritik Kural)",
            "detay": "Her oral doz kahvaltı ve akşam yemeği sırasında/hemen ardından verilmelidir; aç karnına verildiğinde tedavi başarısızlığı oluşabilir."
          }
        ],
        "kaynak": "TİTCK Zeldox KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EKG (QTc), Serum K+/Mg2+ ve Deri Döküntüsü",
            "zamanlama": "Başlangıçta ve doz artışında",
            "dikkatEdilecekler": "QTc >500 ms (ilacı kesme eşiği), senkop, ateşli döküntü."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Zeldox — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Pfizer İlaçları Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AE04 (Ziprasidone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AE04",
            "dogrulamaNotu": "ATC kodu (N05AE04) ve WHO DDD bilgisi (80 mg (Oral), 40 mg (Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Ziprasidone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=ziprasidone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Ziprasidone Food Requirement, QTc Prolongation and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=ziprasidone%20QTc%20prolongation%20food%20absorption%20DRESS%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "160 mg/gün (2 × 80 mg)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 2 kez (sabah-akşam), mutlaka yemekle birlikte",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Baş dönmesi / akatizi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "kaprazdi-kariprazin",
      "ticariAd": "Kaprazdi",
      "etkenMadde": "Kariprazin (Kariprazin hidroklorür)",
      "etkenMaddeId": "kariprazin",
      "ruhsatSahibi": "DEVA Holding A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Reagila (Avrupa/uluslararası ticari adı; Türkiye'de Kaprazdi adıyla ruhsatlı)",
          "firma": "Gedeon Richter",
          "kayitId": null
        }
      ],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Atipik Antipsikotikler (D3/D2 Parsiyel Agonist)",
      "atcKodu": {
        "kod": "N05AX15",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AX — Diğer",
          "N05AX15 — Kariprazin"
        ],
        "whoDdd": "3 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX15",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Sert kapsül (1.5, 3, 4.5, 6 mg)",
        "detay": "Türkiye'de ruhsatlı kariprazin sert kapsül formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "1.5 / 3 / 4.5 / 6 mg Sert Kapsül",
            "bilesim": "Belirtilen güce eşdeğer kariprazin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç günde 1 kez 1.5 mg; olağan aralık 1.5–6 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni",
            "aciklama": "Yetişkinlerde (özellikle negatif semptomların belirgin olduğu olgularda da kullanılan) şizofreni tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Kaprazdi KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Dopamin D3 reseptörlerine D2'den daha yüksek afiniteli parsiyel agonisttir; ayrıca 5-HT1A parsiyel agonisti ve 5-HT2B antagonistidir.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti didesmetil-kariprazinin yarılanma ömrü 1–3 haftadır; bu nedenle geç başlangıçlı yan etkiler haftalar sonra ortaya çıkabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik",
            "etkiler": "Akatizi, parkinsonizm, uykusuzluk, baş ağrısı, bulantı"
          }
        ],
        "kaynak": "TİTCK Kaprazdi KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Geç Başlangıçlı Akatizi / EPS ve Demans Mortalite Uyarısı",
            "onem": "yuksek",
            "aciklama": "Uzun yarılanma ömrü nedeniyle doz artışından haftalar sonra akatizi belirginleşebilir."
          }
        ],
        "kaynak": "TİTCK Kaprazdi KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri ve İndükleyicileri",
            "siddet": "Kontrendike / Kaçınılmalı",
            "mekanizmaVeEtki": "CYP3A4 ana yıkım yoludur; güçlü inhibitör ve indükleyicilerle KÜB uyarınca kontrendikedir."
          }
        ],
        "kaynak": "TİTCK Kaprazdi KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Kariprazine aşırı duyarlılık.",
          "Güçlü/orta CYP3A4 inhibitörleri ve güçlü/orta CYP3A4 indükleyicileri ile eşzamanlı kullanım (TİTCK KÜB)."
        ],
        "kaynak": "TİTCK Kaprazdi KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Uzun Süreli Yan Etki Takibi",
            "detay": "İlacın yarılanma ömrü çok uzun olduğu için doz değişikliği veya kesilme sonrası bile haftalar boyunca akatizi/EPS izlemi sürdürülür."
          }
        ],
        "kaynak": "TİTCK Kaprazdi KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Akatizi, EPS ve Metabolik Parametreler",
            "zamanlama": "İlk birkaç ay boyunca düzenli",
            "dikkatEdilecekler": "Geç ortaya çıkan huzursuzluk, tremor, kilo değişimi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Kaprazdi — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AX15 (Cariprazine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AX15",
            "dogrulamaNotu": "ATC kodu (N05AX15) ve WHO DDD bilgisi (3 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Cariprazine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=cariprazine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Cariprazine Long-Acting Metabolite, Akathisia and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=cariprazine%20half-life%20akathisia%20negative%20symptoms%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "6 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte; yemekle veya yemeksiz",
        "enSikYanEtkiler": [
          "Akatizi",
          "Parkinsonizm / uykusuzluk"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "norodol-haloperidol",
      "ticariAd": "Norodol",
      "etkenMadde": "Haloperidol",
      "etkenMaddeId": "haloperidol",
      "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Tipik (Birinci Kuşak) Antipsikotikler — Butirofenon",
      "atcKodu": {
        "kod": "N05AD01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AD — Butirofenon Türevleri",
          "N05AD01 — Haloperidol"
        ],
        "whoDdd": "8 mg (Oral / Parenteral), 3.3 mg (Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AD01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (2, 10, 20 mg), Oral damla (2 mg/ml) ve Ampul",
        "detay": "Tablet, oral damla ve parenteral ampul formları (depo haloperidol dekanoat formu ayrıca Norodol Decanoate olarak bilinir).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 / 10 / 20 mg Tablet",
            "bilesim": "Belirtilen güçte haloperidol",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "2 mg/ml Oral Damla & 5 mg/ml Ampul",
            "bilesim": "Damla ve enjeksiyonluk çözelti",
            "ambalaj": "Şişe / Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Akut ve Kronik Psikoz, Ajitasyon, Deliryum, Tik Bozuklukları",
            "kubBilgisi": "KÜB'de endikasyon ve yaşa göre çok geniş doz aralığı (genellikle oral 1.5–10 mg/gün başlangıç; akut ajitasyonda IM)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni, Akut Psikoz ve Mani",
            "aciklama": "Pozitif belirtiler ve akut psikomotor ajitasyon.",
            "dogrulandi": true
          },
          {
            "ad": "Deliryum ve Tourette Sendromu / Tikler",
            "aciklama": "Non-farmakolojik önlemlerin yetmediği akut ajitasyon/deliryum.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Norodol KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Güçlü ve yüksek potensli postsinaptik mezolimbik dopamin D2 reseptör antagonistidir; antikolinerjik ve sedatif etkisi düşüktür ancak nigrostriatal D2 blokajı yüksektir.",
        "farmakokinetikNotlar": [
          "Yüksek potensli tipik antipsikotik olduğu için akut distoni ve parkinsonizm riski yüksektir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Ekstrapiramidal Sistem (EPS)",
            "etkiler": "Akut distoni (tortikollis, okülojirik kriz), parkinsonizm, akatizi, tardif diskinezi"
          },
          {
            "sistem": "Endokrin / Genel",
            "etkiler": "Hiperprolaktinemi, baş dönmesi"
          }
        ],
        "kaynak": "TİTCK Norodol KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "QTc Uzaması ve Torsades de Pointes (Özellikle IV Uygulamada)",
            "onem": "kritik",
            "aciklama": "IV uygulamada ani aritmi riski belirgindir; TİTCK/FDA uyarıları kapsamında sürekli EKG monitörizasyonu gerekir (IM yol tercih edilir)."
          },
          {
            "baslik": "Nöroleptik Malign Sendrom (NMS) ve Akut Distoni",
            "onem": "kritik",
            "aciklama": "Özellikle genç erkek hastalarda ilk dozlarda laringospazm/okülojirik kriz gibi akut distoniler gelişebilir."
          }
        ],
        "kaynak": "TİTCK Norodol KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Uzatan İlaçlar (Amiodaron, Sotalol, Makrolidler, Essitalopram)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ventriküler aritmi ve ani kardiyak ölüm riski."
          },
          {
            "grup": "Lityum",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Nadiren geri dönüşsüz nörotoksisite/ensefalopati tablosu; yakın nörolojik izlem."
          }
        ],
        "kaynak": "TİTCK Norodol KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Koma durumu, ağır SSS depresyonu.",
          "Parkinson hastalığı ve Lewy cisimcikli demans.",
          "Bilinen QTc uzaması veya yakın tarihli AMI.",
          "QT uzatan ilaçlarla eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Norodol KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Akut Distoniye Hazırlık",
            "detay": "Özellikle IM uygulama sonrası boyun/çene kasılması, göz kayması veya dil şişmesi gözlenirse hekime bildirilip antikolinerjik (biperiden) hazırlığı yapılır."
          },
          {
            "baslik": "IV Uygulama Kısıtlaması",
            "detay": "Order IV ise sürekli kardiyak monitörizasyon gereksinimi ve IM alternatif hekimle teyit edilmelidir."
          }
        ],
        "kaynak": "TİTCK Norodol KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EPS / Akut Distoni, EKG (QTc) ve Ateş/CK",
            "zamanlama": "Parenteral uygulamada anlık; oralde düzenli",
            "dikkatEdilecekler": "Kas rijiditesi, otonomik dengesizlik, QTc >500 ms."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Norodol — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Ali Raif İlaç San. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AD01 (Haloperidol)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AD01",
            "dogrulamaNotu": "ATC kodu (N05AD01) ve WHO DDD bilgisi (8 mg (Oral / Parenteral), 3.3 mg (Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Haloperidol Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=haloperidol",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Haloperidol QTc Monitoring, Acute Dystonia and NMS",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=haloperidol%20IV%20QTc%20Torsades%20de%20Pointes%20EPS%20NMS%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 20 mg/gün (daha yüksek dozlar yalnızca uzman kararıyla; QT riski)",
        "cocukMaksDoz": "Kiloya göre (yaklaşık 0.025–0.05 mg/kg/gün başlangıç; üst sınır yaklaşık 0.15 mg/kg/gün); yalnızca hekim kararıyla",
        "kullanimSaati": "Günde 1–2 doz (sabah-akşam veya akşam tek doz)",
        "enSikYanEtkiler": [
          "Akatizi / parkinsonizm (EPS)",
          "Uyku hali"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "largactil-klorpromazin",
      "ticariAd": "Largactil",
      "etkenMadde": "Klorpromazin (Klorpromazin hidroklorür)",
      "etkenMaddeId": "klorpromazin",
      "ruhsatSahibi": "Eczacıbaşı İlaç Pazarlama A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Tipik (Birinci Kuşak) Antipsikotikler — Fenotiyazin",
      "atcKodu": {
        "kod": "N05AA01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AA — Alifatik Yan Zincirli Fenotiyazinler",
          "N05AA01 — Klorpromazin"
        ],
        "whoDdd": "300 mg (0.3 g, Oral / Rektal), 100 mg (0.1 g, Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AA01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kaplı tablet (100 mg) ve Ampul (25 mg/5 ml)",
        "detay": "100 mg kaplı tablet ve 25 mg/5 ml enjeksiyonluk/infüzyonluk ampul formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "100 mg Kaplı Tablet",
            "bilesim": "100 mg klorpromazin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "25 mg/5 ml Ampul",
            "bilesim": "5 ml'de 25 mg klorpromazin HCl",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Psikotik Bozukluklar ve Şiddetli Ajitasyon (Yetişkin)",
            "kubBilgisi": "KÜB'de başlangıç oral genellikle 25–100 mg/gün bölünmüş dozlarda, idamede 75–300 mg/gün (ağır olgularda daha yüksek klinik dozlar)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni ve Diğer Psikotik Bozukluklar",
            "aciklama": "Akut eksitasyon ve kronik psikozlar.",
            "dogrulandi": true
          },
          {
            "ad": "İnatçı Hıçkırık ve Ağır Bulantı-Kusma",
            "aciklama": "KÜB kapsamındaki ek endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Largactil KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D2 dopamin reseptör blokajına ek olarak güçlü alfa-1 adrenerjik, H1 histaminerjik ve M1 muskarinik blokaj yapan düşük potensli fenotiyazindir.",
        "farmakokinetikNotlar": [
          "Düşük potensli olduğu için EPS oranı haloperidole göre daha az, ancak sedasyon ve ortostatik hipotansiyon çok daha belirgindir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "KVS / Otonomik",
            "etkiler": "Ciddi ortostatik hipotansiyon, refleks taşikardi, yoğun sedasyon, ağız kuruluğu, kabızlık"
          },
          {
            "sistem": "Deri",
            "etkiler": "Fotosensitivite (güneş yanığı hassasiyeti)"
          }
        ],
        "kaynak": "TİTCK Largactil KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Ortostatik Hipotansiyon (Özellikle IM Enjeksiyon Sonrası)",
            "onem": "kritik",
            "aciklama": "Enjeksiyon sonrası hasta en az 30–60 dakika yatar pozisyonda tutulmalıdır."
          },
          {
            "baslik": "Kolestatik Sarılık, Agranülositoz ve NMS",
            "onem": "yuksek",
            "aciklama": "Karaciğer enzim yükselmesi, lökopeni ve ateş/rijidite açısından izlem gerekir."
          }
        ],
        "kaynak": "TİTCK Largactil KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Antihipertansifler, SSS Depresanları ve Antikolinerjikler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Ağır hipotansiyon, solunum depresyonu ve paralitik ileus riski."
          }
        ],
        "kaynak": "TİTCK Largactil KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Fenotiyazinlere aşırı duyarlılık.",
          "Koma ve ağır SSS depresyonu.",
          "Kemik iliği baskılanması ve feokromositoma."
        ],
        "kaynak": "TİTCK Largactil KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "IM Uygulama Sonrası Yatış ve Derin Enjeksiyon",
            "detay": "Ampul yalnızca derin IM uygulanır (SC doku iritasyonu yapar); uygulama sonrası tansiyon takibiyle hasta 1 saat yatırılır."
          },
          {
            "baslik": "Güneşten Korunma Eğitimi",
            "detay": "Fotosensitivite nedeniyle güneş koruyucu ve koruyucu giysi önerilir."
          }
        ],
        "kaynak": "TİTCK Largactil KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı (Yatar/Ayakta), KCFT ve Hemogram",
            "zamanlama": "Parenteral uygulamada saatlik; kronikte periyodik",
            "dikkatEdilecekler": "Senkop, sarılık, ateş/boğaz ağrısı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Largactil — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Eczacıbaşı İlaç Pazarlama A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AA01 (Chlorpromazine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AA01",
            "dogrulamaNotu": "ATC kodu (N05AA01) ve WHO DDD bilgisi (300 mg (0.3 g, Oral / Rektal), 100 mg (0.1 g, Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Chlorpromazine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=chlorpromazine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Chlorpromazine Autonomic, Hepatic and Dermatologic Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=chlorpromazine%20orthostatic%20hypotension%20photosensitivity%20cholestatic%20jaundice",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 1000 mg/gün (yatan hasta); ayaktan hastada çoğunlukla ≤300 mg/gün",
        "cocukMaksDoz": "1–5 yaş: 40 mg/gün; 6–12 yaş: 75 mg/gün (oral, 0.5 mg/kg/doz)",
        "kullanimSaati": "Günde 2–3 bölünmüş doz; en büyük doz akşam / yatmadan önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Ortostatik hipotansiyon / baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "clopixol-zuklopentiksol",
      "ticariAd": "Clopixol",
      "etkenMadde": "Zuklopentiksol (Dihidroklorür / Asetat / Dekanoat)",
      "etkenMaddeId": "zuklopentiksol",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Tipik (Birinci Kuşak) Antipsikotikler — Tiyoksanten",
      "atcKodu": {
        "kod": "N05AF05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AF — Tiyoksanten Türevleri",
          "N05AF05 — Zuklopentiksol"
        ],
        "whoDdd": "30 mg (Oral / Parenteral), 15 mg (Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AF05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (10, 25 mg), Acuphase Ampul (50 mg/ml) ve Depot Ampul (200 mg/ml)",
        "detay": "Oral tablet, akut hızlı etkili IM (Acuphase) ve uzun etkili IM depo (Depot) formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg / 25 mg Film Tablet",
            "bilesim": "Zuklopentiksol dihidroklorür",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "Acuphase 50 mg/1 ml Ampul",
            "bilesim": "Zuklopentiksol asetat (2–3 gün etkili)",
            "ambalaj": "Ampul"
          },
          {
            "etiket": "Depot 200 mg/1 ml Ampul",
            "bilesim": "Zuklopentiksol dekanoat (2–4 hafta etkili)",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Akut Psikoz / Mani (Acuphase)",
            "kubBilgisi": "KÜB'de 50–150 mg IM (Acuphase 2–3 gün etkili kısa süreli enjeksiyon); depo formunda (Clopixol Depot) 2–4 haftada bir 200–400 mg IM; oral 10–50 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Akut ve Kronik Şizofreni ile Diğer Psikozlar",
            "aciklama": "Özellikle ajitasyon, hostilite ve agresyonun eşlik ettiği durumlarda Acuphase/Depot seçenekleriyle.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Clopixol KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D1 ve D2 dopamin reseptörleri ile alfa-1 adrenerjik ve 5-HT2 reseptörlerinin güçlü antagonistidir.",
        "farmakokinetikNotlar": [
          "Acuphase (asetat tuzu) 2–3 günde pik etkisini tamamlar; Depot (dekanoat tuzu) 2–4 hafta etkilidir — iki ampul formu ASLA karıştırılmamalıdır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik / Otonomik",
            "etkiler": "EPS (akatizi, distoni, parkinsonizm), sedasyon, ağız kuruluğu, ortostatik hipotansiyon"
          }
        ],
        "kaynak": "TİTCK Clopixol KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Acuphase vs. Depot Form Karışıklığı Riski & NMS",
            "onem": "kritik",
            "aciklama": "Asetat (Acuphase) ve dekanoat (Depot) formlarının doz ve uygulama aralıkları tamamen farklıdır; yanlış form ciddi toksisiteye yol açabilir."
          }
        ],
        "kaynak": "TİTCK Clopixol KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "SSS Depresanları, Alkol ve QT Uzatan İlaçlar",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Ağır sedasyon ve aritmi riski."
          }
        ],
        "kaynak": "TİTCK Clopixol KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Tiyoksantenlere aşırı duyarlılık.",
          "Akut alkol/barbitürat/opioid zehirlenmesi ve koma.",
          "Dolaşım kollapsı."
        ],
        "kaynak": "TİTCK Clopixol KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Ampul Etiketi Çift Kontrolü",
            "detay": "Uygulama öncesi flakon/ampulün 'Acuphase (50 mg/ml)' mi yoksa 'Depot (200 mg/ml)' mu olduğu iki sağlık çalışanı tarafından doğrulanmalıdır; yalnızca derin gluteal IM uygulanır."
          }
        ],
        "kaynak": "TİTCK Clopixol KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EPS, Sedasyon ve Vital Bulgular",
            "zamanlama": "Acuphase sonrası ilk 72 saatte sık; Depo'da her enjeksiyonda",
            "dikkatEdilecekler": "Akut distoni, aşırı sedasyon, hipotansiyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Clopixol — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AF05 (Zuclopenthixol)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AF05",
            "dogrulamaNotu": "ATC kodu (N05AF05) ve WHO DDD bilgisi (30 mg (Oral / Parenteral), 15 mg (Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Zuclopenthixol",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Zuklopentiksol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Zuclopenthixol Formulations (Oral, Acuphase, Depot) Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=zuclopenthixol%20acuphase%20depot%20EPS%20safety%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 150 mg/gün; Acuphase tek doz 150 mg (kümülatif en çok 400 mg); Depot 2–4 haftada bir 200–400 mg",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Oral form günde 2–3 bölünmüş doz; Acuphase / Depot enjeksiyonu sağlık personelince uygulanır",
        "enSikYanEtkiler": [
          "Akatizi / parkinsonizm (EPS)",
          "Uyku hali / ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "fluanxol-flupentiksol",
      "ticariAd": "Fluanxol",
      "etkenMadde": "Flupentiksol (Dihidroklorür / Dekanoat)",
      "etkenMaddeId": "flupentiksol",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "antipsikotikler",
      "farmakolojikGrup": "Antipsikotikler",
      "altIlacGrubu": "Tipik (Birinci Kuşak) Antipsikotikler — Tiyoksanten",
      "atcKodu": {
        "kod": "N05AF01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AF — Tiyoksanten Türevleri",
          "N05AF01 — Flupentiksol"
        ],
        "whoDdd": "6 mg (Oral), 4 mg (Depo)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AF01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (3 mg) ve Depot Ampul (20 mg/ml)",
        "detay": "3 mg oral film kaplı tablet ve 20 mg/ml IM depo enjeksiyonluk çözelti.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "3 mg Film Kaplı Tablet",
            "bilesim": "Flupentiksol dihidroklorür",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "Depot 20 mg/ml Ampul",
            "bilesim": "Flupentiksol dekanoat",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şizofreni ve İlgili Psikozlar (Yetişkin)",
            "kubBilgisi": "KÜB'de oral 3–18 mg/gün aralığı; Depot formu 2–4 haftada bir 20–40 mg IM (klinik yanıta göre ayarlanır)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Şizofreni ve Kronik Psikozlar",
            "aciklama": "Özellikle apati ve enerji azalmasının eşlik ettiği psikozlarda idame.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Fluanxol KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "D1 ve D2 dopamin reseptörleri ile 5-HT2 reseptörlerini bloke eder; düşük dozlarda görece aktive edici profil gösterebilir.",
        "farmakokinetikNotlar": [
          "Depot form yağlı taşıyıcı içinde derin gluteal IM uygulanır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Nörolojik",
            "etkiler": "EPS (akatizi, parkinsonizm, distoni), uykusuzluk veya uyku hali, ağız kuruluğu"
          }
        ],
        "kaynak": "TİTCK Fluanxol KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Tardif Diskinezi, NMS ve Ajitasyon Artışı",
            "onem": "yuksek",
            "aciklama": "Eksite/hiperaktif hastalarda ajitasyonu artırabilir; klasik antipsikotik güvenlik uyarıları geçerlidir."
          }
        ],
        "kaynak": "TİTCK Fluanxol KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Levodopa, Lityum ve SSS Depresanları",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Etki antagonizması ve nörotoksisite/sedasyon artışı."
          }
        ],
        "kaynak": "TİTCK Fluanxol KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Tiyoksantenlere aşırı duyarlılık.",
          "Koma, dolaşım kollapsı ve feokromositoma."
        ],
        "kaynak": "TİTCK Fluanxol KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Derin Gluteal IM Uygulama",
            "detay": "Depot ampul yalnızca derin IM (gluteal) uygulanır ve enjeksiyon bölgesi masaj yapılmadan takip edilir."
          }
        ],
        "kaynak": "TİTCK Fluanxol KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EPS / AIMS ve Enjeksiyon Bölgesi",
            "zamanlama": "Her depo vizitinde",
            "dikkatEdilecekler": "İstemsiz hareketler, akatizi, lokal nodül."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Fluanxol — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AF01 (Flupentixol)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AF01",
            "dogrulamaNotu": "ATC kodu (N05AF01) ve WHO DDD bilgisi (6 mg (Oral), 4 mg (Depo)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Flupentixol",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Flupentiksol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Flupentixol Oral and Depot Antipsychotic Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=flupentixol%20depot%20schizophrenia%20EPS%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 18 mg/gün; Depot 2–4 haftada bir 20–40 mg (yüksek dozda haftalık toplam 400 mg'ı aşmamalı)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Oral form sabah (gerekirse sabah-öğle); akşam verilmez, uyarıcı etkisi vardır. Depot sağlık personelince uygulanır",
        "enSikYanEtkiler": [
          "Akatizi / parkinsonizm (EPS)",
          "Ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "xanax-alprazolam",
      "ticariAd": "Xanax",
      "etkenMadde": "Alprazolam",
      "etkenMaddeId": "alprazolam",
      "ruhsatSahibi": "Viatris İlaçları Limited Şirketi",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Benzodiazepinler (Kısa-Orta Etkili)",
      "atcKodu": {
        "kod": "N05BA12",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BA — Benzodiazepin Türevleri",
          "N05BA12 — Alprazolam"
        ],
        "whoDdd": "1 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA12",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (0.5 mg ve 1 mg)",
        "detay": "0.5 mg ve 1 mg alprazolam içeren çentikli tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "0.5 mg / 1 mg Tablet",
            "bilesim": "0.5 mg veya 1 mg alprazolam",
            "ambalaj": "30 / 50 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Anksiyete Bozuklukları ve Panik Bozukluk (Yetişkin)",
            "kubBilgisi": "KÜB'de kısa süreli kullanım önerilir; anksiyetede genellikle 0.25–0.5 mg günde 3 kez başlangıç, panikte bölünmüş dozlarda kademeli ayarlama."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Anksiyete Bozuklukları (Kısa Süreli)",
            "aciklama": "Şiddetli ve yaşamı kısıtlayan anksiyete belirtilerinin kısa süreli giderilmesi.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk",
            "aciklama": "Agorafobili veya agorafobisiz panik bozukluk.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Xanax KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptör kompleksindeki benzodiazepin bağlanma bölgesine bağlanarak klorür iyon kanalı açılma sıklığını ve GABAerjik inhibisyonu artırır.",
        "farmakokinetikNotlar": [
          "Yüksek potensli, hızlı başlangıçlı ve görece kısa yarılanma ömürlü (~11 saat) olduğu için rebound anksiyete ve bağımlılık riski yüksektir.",
          "CYP3A4 üzerinden metabolize olur."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Sedasyon, sersemlik, bellek bozukluğu (anterograd amnezi), ataksi, koordinasyon bozukluğu"
          }
        ],
        "kaynak": "TİTCK Xanax KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Opioidlerle Birlikte Solunum Depresyonu ve Koma (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Opioidler veya alkolle eşzamanlı kullanım derin sedasyon, solunum depresyonu ve ölüme yol açabilir."
          },
          {
            "baslik": "Fiziksel Bağımlılık ve Ani Kesilmede Nöbet/Yoksunluk",
            "onem": "kritik",
            "aciklama": "Uzun süreli kullanımda tolerans ve bağımlılık gelişir; ani kesilmede rebound anksiyete, deliryum ve epileptik nöbet riski vardır."
          },
          {
            "baslik": "Yaşlılarda Düşme ve Kalça Kırığı Riski",
            "onem": "yuksek",
            "aciklama": "Sedasyon ve denge kaybına bağlı düşmeler."
          }
        ],
        "kaynak": "TİTCK Xanax KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri (Ketokonazol, İtrakonazol)",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Alprazolam klirensini belirgin azaltarak ağır toksisite yapar."
          },
          {
            "grup": "Opioidler, Alkol ve Diğer SSS Depresanları",
            "siddet": "Kontrendike / Kritik",
            "mekanizmaVeEtki": "Fatal solunum depresyonu riski."
          }
        ],
        "kaynak": "TİTCK Xanax KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Benzodiazepinlere aşırı duyarlılık.",
          "Miyastenia gravis, ağır solunum yetmezliği, uyku apne sendromu, ağır karaciğer yetmezliği.",
          "Ketokonazol/itrakonazol ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Xanax KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kademeli Azaltma ve Kısıtlı Süre Eğitimi",
            "detay": "Hastaya ilacın kısa süreli olduğu, dozun kendi başına artırılmaması ve aniden kesilmemesi gerektiği öğretilir."
          },
          {
            "baslik": "Solunum ve Düşme Güvenliği",
            "detay": "Yatan hastalarda özellikle gece düşme önlemleri alınır; eşzamanlı opioid/alkol varlığı sorgulanır."
          }
        ],
        "kaynak": "TİTCK Xanax KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Sedasyon Düzeyi, Solunum, Denge ve Kötüye Kullanım Riski",
            "zamanlama": "Her vizitte",
            "dikkatEdilecekler": "Konuşma bozukluğu, ataksi, doz artırma talebi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Xanax — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Viatris İlaçları Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BA12 (Alprazolam)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA12",
            "dogrulamaNotu": "ATC kodu (N05BA12) ve WHO DDD bilgisi (1 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Alprazolam Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=alprazolam",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Alprazolam Dependence, Withdrawal and Respiratory Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=alprazolam%20dependence%20withdrawal%20opioid%20respiratory%20depression%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "4 mg/gün (anksiyete); panik bozuklukta 10 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 3 kez, eşit aralıklarla (sabah-öğle-akşam); kısa süreli kullanım",
        "enSikYanEtkiler": [
          "Uyku hali / sedasyon",
          "Baş dönmesi / bellek zayıflığı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "diazem-diazepam",
      "ticariAd": "Diazem",
      "etkenMadde": "Diazepam",
      "etkenMaddeId": "diazepam",
      "ruhsatSahibi": "DEVA Holding A.Ş.",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Nervium",
          "firma": "Saba İlaç",
          "kayitId": null
        }
      ],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Benzodiazepinler (Uzun Etkili)",
      "atcKodu": {
        "kod": "N05BA01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BA — Benzodiazepin Türevleri",
          "N05BA01 — Diazepam"
        ],
        "whoDdd": "10 mg (Oral / Parenteral / Rektal)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (2, 5, 10 mg — form kontrolü) ve Ampul (10 mg/2 ml)",
        "detay": "2 mg (ve TİTCK listelerinde 5/10 mg) kapsül ile 10 mg/2 ml IM/IV ampul formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 mg Kapsül (diğer mg güçleri TİTCK KÜB'ten teyit edilmeli)",
            "bilesim": "Diazepam",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "10 mg / 2 ml IM/IV Ampul",
            "bilesim": "2 ml'de 10 mg diazepam",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Anksiyete, Alkol Yoksunluğu ve Akut Nöbet/Ajitasyon",
            "kubBilgisi": "KÜB'de oral genellikle 2–10 mg günde 2–4 kez (yaşlılarda 2–2.5 mg); akut durumlarda yavaş IV/derin IM uygulama."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Anksiyete ve Ajitasyon Durumları",
            "aciklama": "Kısa süreli anksiyete kontrolü.",
            "dogrulandi": true
          },
          {
            "ad": "Alkol Yoksunluk Sendromu",
            "aciklama": "Deliryum tremens ve yoksunluk ajitasyonunun kontrolü.",
            "dogrulandi": true
          },
          {
            "ad": "Status Epileptikus ve Kas Spazmları",
            "aciklama": "Akut nöbet kontrolü ve santral kas gevşetme.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Diazem KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptör allosterik modülatörüdür; anksiyolitik, antikonvülzan, kas gevşetici ve sedatif etki sağlar.",
        "farmakokinetikNotlar": [
          "Aktif metaboliti desmetildiazepam ile yarılanma ömrü 100 saate kadar uzar; yaşlılarda ve karaciğer yetmezliğinde birikim riski çok yüksektir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Gündüz uyku hali, kas güçsüzlüğü, ataksi, konfüzyon, anterograd amnezi"
          }
        ],
        "kaynak": "TİTCK Diazem KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "IV Uygulamada Solunum Arresti ve Hipotansiyon",
            "onem": "kritik",
            "aciklama": "IV enjeksiyon yavaş (erişkinde maks. 5 mg/dk) yapılmalı ve solunum desteği hazır bulundurulmalıdır."
          },
          {
            "baslik": "Yaşlılarda Uzun Yarılanma Ömrüne Bağlı Birikim & Opioid Riski",
            "onem": "kritik",
            "aciklama": "Günler içinde artan sedasyon ve düşme riski; opioidlerle ölümcül solunum depresyonu."
          }
        ],
        "kaynak": "TİTCK Diazem KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol ve SSS Depresanları",
            "siddet": "Kontrendike / Kritik",
            "mekanizmaVeEtki": "Koma ve solunum durması riski."
          }
        ],
        "kaynak": "TİTCK Diazem KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Miyastenia gravis, ağır solunum yetmezliği, uyku apnesi, ağır karaciğer yetmezliği.",
          "Dar açılı glokom (KÜB)."
        ],
        "kaynak": "TİTCK Diazem KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "IV Uygulama Hızı ve Resüsitasyon Hazırlığı",
            "detay": "IV uygulamada geniş ven tercih edilir (flebit riski), başka solüsyonlarla karıştırılmaz, yavaş infüze edilir ve SpO2/solunum yakından izlenir."
          }
        ],
        "kaynak": "TİTCK Diazem KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Solunum Hızı, SpO2, Sedasyon Skoru ve Düşme Riski",
            "zamanlama": "Parenteral uygulamada sürekli/sık; oralde düzenli",
            "dikkatEdilecekler": "Bradipne, desatürasyon, birikime bağlı konfüzyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Diazem — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BA01 (Diazepam)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA01",
            "dogrulamaNotu": "ATC kodu (N05BA01) ve WHO DDD bilgisi (10 mg (Oral / Parenteral / Rektal)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Diazepam Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=diazepam",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Diazepam Long Half-Life, Accumulation and Nursing Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=diazepam%20alcohol%20withdrawal%20status%20epilepticus%20respiratory%20depression%20elderly",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Diazem 5 mg/10 mg oral kapsül güçlerinin güncel aktif satış durumu TİTCK listesinden teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral yaklaşık 40 mg/gün (alkol yoksunluğu ilk 24 saat); anksiyetede çoğunlukla ≤30 mg/gün; yaşlıda 10 mg/gün",
        "cocukMaksDoz": "6 ay üstü: 1–2.5 mg günde 3–4 kez (yaklaşık 10 mg/gün'ü aşmamalı)",
        "kullanimSaati": "Günde 2–4 bölünmüş doz; en büyük doz yatmadan önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Kas güçsüzlüğü / dengesizlik (ataksi)"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "ativan-expidet-lorazepam",
      "ticariAd": "Ativan Expidet",
      "etkenMadde": "Lorazepam",
      "etkenMaddeId": "lorazepam",
      "ruhsatSahibi": "Pfizer PFE İlaçları A.Ş.",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Benzodiazepinler (Orta Etkili — Karaciğer Dostu Glukuronidasyon)",
      "atcKodu": {
        "kod": "N05BA06",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BA — Benzodiazepin Türevleri",
          "N05BA06 — Lorazepam"
        ],
        "whoDdd": "2.5 mg (Oral / Parenteral / Sublingual)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA06",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Ağızda hızla çözünür tablet (1 mg ve 2.5 mg)",
        "detay": "Dil üzerinde hızla dağılan 1 mg ve 2.5 mg Expidet tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "1 mg / 2.5 mg Expidet Tablet",
            "bilesim": "1 mg veya 2.5 mg lorazepam",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Anksiyete Bozuklukları ve Premedikasyon (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle bölünmüş dozlarda günde 1–4 mg (kısa süreli kullanım); yaşlılarda başlangıç daha düşüktür."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Anksiyete Bozuklukları ve Anksiyete İlişkili Uykusuzluk",
            "aciklama": "Kısa süreli anksiyete ve gerilim tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Katatoni ve Akut Ajitasyon (Klinik Pratik)",
            "aciklama": "Psikiyatri kliniklerinde katatoni değerlendirme/tedavisinde sık kullanılır.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Ativan Expidet KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptörüne bağlanarak hızlı anksiyolitik ve sedatif etki oluşturur.",
        "farmakokinetikNotlar": [
          "CYP450 oksidasyonuna uğramaz, doğrudan glukuronidasyonla atılır ve aktif metaboliti yoktur (karaciğer hastalığı ve yaşlılarda diazepama göre birikim riski daha düşüktür)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Sedasyon, baş dönmesi, kas güçsüzlüğü, dengesizlik"
          }
        ],
        "kaynak": "TİTCK Ativan Expidet KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Opioidlerle Solunum Depresyonu, Bağımlılık ve Yoksunluk",
            "onem": "kritik",
            "aciklama": "Benzodiazepin sınıf kutu uyarısı geçerlidir; ani kesilmemelidir."
          }
        ],
        "kaynak": "TİTCK Ativan Expidet KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol, Klozapin (Parenteral/Başlangıç) ve Valproat",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Solunum depresyonu; valproat lorazepam glukuronidasyonunu inhibe ederek düzeyi artırır."
          }
        ],
        "kaynak": "TİTCK Ativan Expidet KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Benzodiazepinlere aşırı duyarlılık.",
          "Miyastenia gravis, ağır solunum yetmezliği, uyku apnesi, ağır karaciğer yetmezliği."
        ],
        "kaynak": "TİTCK Ativan Expidet KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Expidet (Ağızda Çözünür) Form Tekniği",
            "detay": "Ativan Expidet tablet dil üzerine veya altına yerleştirildiğinde hızla dağılır; hastanın tükürmemesi ve su gerekmeden emilimin sağlandığı izlenir."
          }
        ],
        "kaynak": "TİTCK Ativan Expidet KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Solunum, Sedasyon ve Düşme Riski",
            "zamanlama": "Uygulama sonrası ve düzenli vizitlerde",
            "dikkatEdilecekler": "Aşırı uyku hali, ataksi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Ativan Expidet — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Pfizer PFE İlaçları A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BA06 (Lorazepam)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA06",
            "dogrulamaNotu": "ATC kodu (N05BA06) ve WHO DDD bilgisi (2.5 mg (Oral / Parenteral / Sublingual)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Lorazepam Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=lorazepam",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Lorazepam in Catatonia, Agitation and Hepatic Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=lorazepam%20catatonia%20liver%20disease%20glucuronidation%20elderly%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "4 mg/gün (uzman gözetiminde en çok 6 mg/gün); yaşlıda 2 mg/gün",
        "cocukMaksDoz": "12 yaş altında önerilmez",
        "kullanimSaati": "Günde 2–3 bölünmüş doz; en büyük doz yatmadan önce. Expidet dilde çözünür (suyla yutulmaz)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "rivotril-klonazepam",
      "ticariAd": "Rivotril",
      "etkenMadde": "Klonazepam",
      "etkenMaddeId": "klonazepam",
      "ruhsatSahibi": "DEVA Holding A.Ş. (F. Hoffmann-La Roche Ltd. lisansı ile)",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Rivoclon",
          "firma": "Saba İlaç",
          "kayitId": null
        }
      ],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Benzodiazepinler (Yüksek Potensli / Uzun Etkili)",
      "atcKodu": {
        "kod": "N03AE01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AE — Benzodiazepin Türevleri",
          "N03AE01 — Klonazepam (WHO ATC'de Antiepileptik grubunda; psikiyatride panik/anksiyete kullanımı yaygın)"
        ],
        "whoDdd": "8 mg (Oral — antiepileptik DDD)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AE01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (2 mg) ve Oral damla çözeltisi (2.5 mg/ml)",
        "detay": "Çentikli 2 mg tablet ve 2.5 mg/ml oral damla formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 mg Tablet",
            "bilesim": "2 mg klonazepam",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "2.5 mg/ml Oral Damla",
            "bilesim": "1 ml (25 damla) = 2.5 mg klonazepam",
            "ambalaj": "10 ml şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Epilepsi / Panik Bozukluk (Klinik Kullanım)",
            "kubBilgisi": "KÜB'de epilepsi odaklı düşük doz başlangıç (0.5–1 mg/gün bölünmüş) ve yavaş artış; psikiyatride panik/anksiyetede düşük dozlarda kısa-orta süreli kullanım."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Epilepsi (TİTCK KÜB Ana Endikasyonu)",
            "aciklama": "Absans ve diğer nöbet türleri.",
            "dogrulandi": true
          },
          {
            "ad": "Panik Bozukluk / Dirençli Anksiyete ve Akatizi",
            "aciklama": "Uluslararası kılavuzlarda (FDA/DailyMed) ve Türkiye psikiyatri pratiğinde panik bozuklukta sık kullanılır.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Rivotril KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptör aktivitesini güçlendiren yüksek potensli uzun etkili benzodiazepindir.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü 30–40 saattir; yüksek potensli olduğu için ani kesilmede ağır yoksunluk ve nöbet riski taşır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Somnolans, ataksi, baş dönmesi, hipersalivasyon/bronşiyal sekresyon artışı (özellikle çocuk/yaşlılarda)"
          }
        ],
        "kaynak": "TİTCK Rivotril KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Opioidlerle Solunum Depresyonu, Bağımlılık ve Ani Kesilmede Nöbet",
            "onem": "kritik",
            "aciklama": "Antiepileptik/benzodiazepin olması nedeniyle aniden kesilmesi status epileptikus veya şiddetli yoksunluğu tetikleyebilir."
          }
        ],
        "kaynak": "TİTCK Rivotril KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol, Valproat (Absans Status Riski) ve SSS Depresanları",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Solunum depresyonu ve sedasyon artışı."
          }
        ],
        "kaynak": "TİTCK Rivotril KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Benzodiazepinlere aşırı duyarlılık.",
          "Ağır solunum yetmezliği, ağır karaciğer yetmezliği."
        ],
        "kaynak": "TİTCK Rivotril KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Oral Damla Ölçüm Doğruluğu",
            "detay": "2.5 mg/ml damla formunda (1 damla ≈ 0.1 mg) damla sayısı kaşıkta su ile dikkatle sayılmalıdır; şişeden doğrudan ağza damlatılmamalıdır."
          }
        ],
        "kaynak": "TİTCK Rivotril KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Solunum, Sekresyon, Denge ve Yoksunluk Bulguları",
            "zamanlama": "Başlangıçta ve doz azaltımında",
            "dikkatEdilecekler": "Ataksi, aşırı sedasyon, sekresyon birikimi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Rivotril — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş. (F. Hoffmann-La Roche Ltd. lisansı ile))",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AE01 (Clonazepam)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AE01",
            "dogrulamaNotu": "ATC kodu (N03AE01) ve WHO DDD bilgisi (8 mg (Oral — antiepileptik DDD)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Clonazepam Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=clonazepam",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Clonazepam Dependence, Fall Risk and Psychiatric Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=clonazepam%20panic%20disorder%20dependence%20withdrawal%20respiratory%20depression",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Epilepside 20 mg/gün; panik bozuklukta 4 mg/gün",
        "cocukMaksDoz": "Epilepside idame 0.1 mg/kg/gün (en çok 0.2 mg/kg/gün); psikiyatrik endikasyonda 18 yaş altı önerilmez",
        "kullanimSaati": "Günde 3 bölünmüş doz; en büyük doz yatmadan önce (panikte tek akşam dozu mümkün)",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Dengesizlik / baş dönmesi"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "tranxilene-klorazepat",
      "ticariAd": "Tranxilene",
      "etkenMadde": "Klorazepat dipotasyum",
      "etkenMaddeId": "klorazepat",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Benzodiazepinler (Uzun Etkili Öni̇laç)",
      "atcKodu": {
        "kod": "N05BA05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BA — Benzodiazepin Türevleri",
          "N05BA05 — Klorazepat potasyum"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (5 mg ve 10 mg)",
        "detay": "5 mg ve 10 mg klorazepat dipotasyum içeren sert kapsül formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg / 10 mg Kapsül",
            "bilesim": "5 mg veya 10 mg klorazepat dipotasyum",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Anksiyete ve Alkol Yoksunluğu (Yetişkin)",
            "kubBilgisi": "KÜB'de kısa süreli kullanım olarak genellikle 5–30 mg/gün aralığı kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Anksiyete Bozuklukları ve Akut Alkol Yoksunluğu",
            "aciklama": "Şiddetli anksiyete ve ajitasyonun kısa süreli giderilmesi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Tranxilene KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Mide asidi ortamında hızla aktif metaboliti nordiazepama (desmetildiazepam) dönüşerek GABA-A reseptörlerini modüle eder.",
        "farmakokinetikNotlar": [
          "Aktif metabolit nordiazepamın yarılanma ömrü uzundur (40–100+ saat); antiasitler mide pH'sını değiştirerek aktivasyonu yavaşlatabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Uyku hali, sersemlik, kas güçsüzlüğü, baş dönmesi"
          }
        ],
        "kaynak": "TİTCK Tranxilene KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Bağımlılık, Opioid Etkileşimi ve Yaşlılarda Birikim",
            "onem": "kritik",
            "aciklama": "Uzun yarılanma ömrü nedeniyle yaşlılarda birikim, düşme ve opioidlerle solunum depresyonu riski."
          }
        ],
        "kaynak": "TİTCK Tranxilene KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol, SSS Depresanları",
            "siddet": "Kontrendike / Kritik",
            "mekanizmaVeEtki": "Solunum depresyonu ve aşırı sedasyon."
          }
        ],
        "kaynak": "TİTCK Tranxilene KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Benzodiazepin aşırı duyarlılığı.",
          "Miyastenia gravis, ağır solunum yetmezliği, uyku apne sendromu, ağır karaciğer yetmezliği."
        ],
        "kaynak": "TİTCK Tranxilene KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kısa Süreli Kullanım ve Düşme Önlemi",
            "detay": "Kademeli bırakma ve araç/makine kullanmama uyarıları yapılır."
          }
        ],
        "kaynak": "TİTCK Tranxilene KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Sedasyon ve Denge",
            "zamanlama": "İlk hafta ve yaşlılarda düzenli",
            "dikkatEdilecekler": "Gündüz uykululuğu, ataksi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Tranxilene — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BA05 (Clorazepate)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BA05",
            "dogrulamaNotu": "ATC kodu (N05BA05) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Clorazepate Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=clorazepate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Clorazepate Prodrug Pharmacokinetics and Benzodiazepine Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=clorazepate%20nordiazepam%20anxiety%20withdrawal%20elderly%20safety",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "30 mg/gün (alkol yoksunluğunda ilk gün 60 mg'a kadar)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Baş dönmesi / kas güçsüzlüğü"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "atarax-hidroksizin",
      "ticariAd": "Atarax",
      "etkenMadde": "Hidroksizin (Hidroksizin dihidroklorür)",
      "etkenMaddeId": "hidroksizin",
      "ruhsatSahibi": "Recordati İlaç San. ve Tic. A.Ş. / Avixa İlaç (güncel ruhsat devri TİTCK'ten teyit edilmeli)",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Difenilmetan Türevi Antihistaminik Anksiyolitikler",
      "atcKodu": {
        "kod": "N05BB01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BB — Difenilmetan Türevleri",
          "N05BB01 — Hidroksizin"
        ],
        "whoDdd": "75 mg (Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BB01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (25 mg) ve Şurup (2 mg/ml)",
        "detay": "25 mg film kaplı tablet ve 2 mg/ml 200 ml şurup formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "25 mg Film Tablet",
            "bilesim": "25 mg hidroksizin dihidroklorür",
            "ambalaj": "30 tablet blister"
          },
          {
            "etiket": "2 mg/ml Şurup",
            "bilesim": "1 ml'de 2 mg hidroksizin dihidroklorür",
            "ambalaj": "200 ml şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Anksiyete Belirtileri (Yetişkin)",
            "kubBilgisi": "KÜB'de QT uzaması riski nedeniyle en düşük etkili dozda (genellikle 50 mg/gün bölünmüş) ve yetişkinlerde maksimum 100 mg/gün (yaşlılarda 50 mg/gün) sınırıyla kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Anksiyete Belirtilerinin Semptomatik Tedavisi",
            "aciklama": "Bağımlılık potansiyeli olmaksızın kısa süreli anksiyete/gerilim giderici.",
            "dogrulandi": true
          },
          {
            "ad": "Kaşıntı (Ürtiker) ve Preoperatif Sedasyon",
            "aciklama": "Antihistaminik ve sedatif endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Atarax KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Santral ve periferik H1 histamin reseptörlerini bloke eder; hafif antikolinerjik ve subkortikal sedatif etkiye sahiptir.",
        "farmakokinetikNotlar": [
          "Benzodiazepinler gibi bağımlılık yapmaz ancak QTc aralığını uzatabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Antikolinerjik",
            "etkiler": "Uyku hali, ağız kuruluğu, baş ağrısı, yorgunluk"
          }
        ],
        "kaynak": "TİTCK Atarax KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "QTc Uzaması ve Torsades de Pointes (TİTCK / EMA Güvenlik Kısıtlaması)",
            "onem": "kritik",
            "aciklama": "Yetişkinlerde maksimum 100 mg/gün, yaşlılarda 50 mg/gün aşılmamalı; QT uzatan ilaçlarla birlikte kullanılmamalıdır."
          }
        ],
        "kaynak": "TİTCK Atarax KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "QT Aralığını Uzatan İlaçlar & SSS Depresanları",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Ventriküler aritmi ve aşırı sedasyon riski."
          }
        ],
        "kaynak": "TİTCK Atarax KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Hidroksizine veya setirizine aşırı duyarlılık.",
          "Bilinen QT uzaması veya QT uzatan ilaç kullanımı.",
          "Porfiri, gebelik ve emzirme."
        ],
        "kaynak": "TİTCK Atarax KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Maksimum Günlük Doz ve Yaşlı Güvenliği",
            "detay": "Yaşlılarda 50 mg/gün, yetişkinlerde 100 mg/gün üst sınırı ile antikolinerjik deliryum/düşme riski kontrol edilir."
          }
        ],
        "kaynak": "TİTCK Atarax KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Sedasyon, Kardiyak Belirtiler / EKG",
            "zamanlama": "Riskli olgularda başlangıçta",
            "dikkatEdilecekler": "Çarpıntı, senkop, antikolinerjik konfüzyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Atarax — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Recordati İlaç San. ve Tic. A.Ş. / Avixa İlaç (güncel ruhsat devri TİTCK'ten teyit edilmeli))",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BB01 (Hydroxyzine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BB01",
            "dogrulamaNotu": "ATC kodu (N05BB01) ve WHO DDD bilgisi (75 mg (Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Hydroxyzine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=hydroxyzine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Hydroxyzine QTc Risk and Anticholinergic Precautions",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=hydroxyzine%20QT%20prolongation%20Torsades%20de%20Pointes%20elderly%20anticholinergic",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "100 mg/gün (yaşlıda 50 mg/gün)",
        "cocukMaksDoz": "40 kg altı: 2 mg/kg/gün; 40 kg üstü yetişkin sınırı (100 mg/gün)",
        "kullanimSaati": "Gün içinde 2–3 bölünmüş doz; en büyük doz akşam / yatmadan önce",
        "enSikYanEtkiler": [
          "Uyku hali",
          "Ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "buspon-buspiron",
      "ticariAd": "Buspon",
      "etkenMadde": "Buspiron (Buspiron hidroklorür)",
      "etkenMaddeId": "buspiron",
      "ruhsatSahibi": "DEVA Holding A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Azapironlar (5-HT1A Parsiyel Agonisti)",
      "atcKodu": {
        "kod": "N05BE01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05B — Anksiyolitikler",
          "N05BE — Azaspirodekanedion Türevleri",
          "N05BE01 — Buspiron"
        ],
        "whoDdd": "30 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BE01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (5 mg)",
        "detay": "5 mg buspiron hidroklorür içeren sert kapsül.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg Kapsül",
            "bilesim": "5 mg buspiron HCl",
            "ambalaj": "50 kapsül şişe/blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Yaygın Anksiyete Bozukluğu (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 15 mg (bölünmüş 5 mg x 3) başlangıç; yanıt göre kademeli olarak 20–30 mg/gün (maks. 60 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Yaygın Anksiyete Bozukluğu (YAB)",
            "aciklama": "Bağımlılık ve sedasyon riski olmadan anksiyete tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Buspon KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "5-HT1A serotonin reseptörlerinde parsiyel agonist etki gösterir; GABA reseptörleri üzerinden etki etmez, bu nedenle bağımlılık ve benzodiazepin yoksunluğunu önleme özelliği yoktur.",
        "farmakokinetikNotlar": [
          "Anksiyolitik etkinin ortaya çıkması 2–4 hafta sürer (akut panik/prn için uygun değildir).",
          "CYP3A4 ile metabolize olur; greyfurt suyundan kaçınılmalıdır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Baş dönmesi, baş ağrısı, sersemlik, bulantı, sinirlilik"
          }
        ],
        "kaynak": "TİTCK Buspon KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Serotonin Sendromu ve Benzodiazepin Yoksunluğunu Önleyememe",
            "onem": "yuksek",
            "aciklama": "MAOİ'ler veya SSRI'larla serotonerjik toksisite riski; benzodiazepinden geçişte benzodiazepin kademeli azaltılmalıdır."
          }
        ],
        "kaynak": "TİTCK Buspon KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Hipertansif kriz ve serotonin sendromu."
          },
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri (İtrakonazol, Eritromisin, Greyfurt Suyu)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Buspiron düzeyini belirgin artırır."
          }
        ],
        "kaynak": "TİTCK Buspon KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Buspirona aşırı duyarlılık.",
          "MAOİ'lerle eşzamanlı kullanım.",
          "Ağır karaciğer ve böbrek yetmezliği."
        ],
        "kaynak": "TİTCK Buspon KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Etkinin Gecikmeli Başlayacağı Eğitimi",
            "detay": "Hastaya benzodiazepinler gibi anında etki göstermeyeceği, düzenli kullanımda 2–4 haftada yarar sağlanacağı açıklanır."
          },
          {
            "baslik": "Greyfurt Suyu Uyarısı",
            "detay": "Düzenli yüksek miktarda greyfurt suyundan kaçınılması önerilir."
          }
        ],
        "kaynak": "TİTCK Buspon KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Anksiyete Yanıtı ve Baş Dönmesi",
            "zamanlama": "İlk 2–4 hafta",
            "dikkatEdilecekler": "Tedavi uyumu, serotonerjik ek ilaç kullanımı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Buspon — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05BE01 (Buspirone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05BE01",
            "dogrulamaNotu": "ATC kodu (N05BE01) ve WHO DDD bilgisi (30 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Buspirone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=buspirone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Buspirone Non-Benzodiazepine Anxiolytic Pharmacology",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=buspirone%20generalized%20anxiety%205-HT1A%20delayed%20onset%20serotonin%20syndrome",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "60 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 2–3 bölünmüş doz; hep yemekle ya da hep aç karnına olacak şekilde düzenli alınır",
        "enSikYanEtkiler": [
          "Baş dönmesi",
          "Baş ağrısı / bulantı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "insidon-opipramol",
      "ticariAd": "Insidon",
      "etkenMadde": "Opipramol (Opipramol dihidroklorür)",
      "etkenMaddeId": "opipramol",
      "ruhsatSahibi": "EİP Eczacıbaşı İlaç Pazarlama A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "anksiyolitikler",
      "farmakolojikGrup": "Anksiyolitikler",
      "altIlacGrubu": "Sigma Agonisti / Trisiklik Yapılı Anksiyolitik (WHO ATC: N06AA05)",
      "atcKodu": {
        "kod": "N06AA05",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06A — Antidepresanlar",
          "N06AA — Seçici Olmayan Monoamin Geri Alım İnhibitörleri",
          "N06AA05 — Opipramol"
        ],
        "whoDdd": "150 mg (0.15 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA05",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kaplı tablet / Draje (50 mg)",
        "detay": "50 mg opipramol dihidroklorür içeren kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg Kaplı Tablet",
            "bilesim": "50 mg opipramol dihidroklorür",
            "ambalaj": "30 kaplı tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Yaygın Anksiyete ve Somatoform Bozukluklar (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle akşam 50 mg ile başlanıp günde 150–200 mg (bölünmüş dozlarda) aralığında kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Yaygın Anksiyete Bozukluğu ve Somatoform Bozukluklar",
            "aciklama": "Gerilim, huzursuzluk ve psikosomatik yakınmaların eşlik ettiği durumlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Insidon KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Yapısal olarak trisikliklere benzese de serotonin/noradrenalin geri alımını inhibe etmez; güçlü sigma-1/sigma-2 reseptör agonizması ve H1 antagonizması gösterir.",
        "farmakokinetikNotlar": [
          "WHO ATC sınıflandırmasında N06AA05 altında yer almakla birlikte Türkiye klinik pratiğinde başlıca anksiyolitik/somatoform endikasyonda kullanılır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Antikolinerjik",
            "etkiler": "Yorgunluk, ağız kuruluğu, burun tıkanıklığı, baş dönmesi, hafif hipotansiyon"
          }
        ],
        "kaynak": "TİTCK Insidon KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kardiyak İletim ve Antikolinerjik Riskler",
            "onem": "yuksek",
            "aciklama": "İletim kusurları, dar açılı glokom ve prostat hipertrofisinde dikkat gerektirir."
          }
        ],
        "kaynak": "TİTCK Insidon KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler ve SSS Depresanları / Alkol",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Sedasyon ve antikolinerjik/kardiyak etki artışı."
          }
        ],
        "kaynak": "TİTCK Insidon KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Opipramole veya dibenzazepinlere aşırı duyarlılık.",
          "Akut alkol/hipnotik zehirlenmesi, akut deliryum, dar açılı glokom, paralitik ileus, yüksek dereceli AV blok.",
          "MAOİ kullanımı."
        ],
        "kaynak": "TİTCK Insidon KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sedasyon ve Araç Kullanımı Uyarısı",
            "detay": "Özellikle başlangıçta yorgunluk ve reaksiyon yavaşlaması olabileceği hastaya anlatılır."
          }
        ],
        "kaynak": "TİTCK Insidon KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Sedasyon, Kan Basıncı ve Antikolinerjik Bulgular",
            "zamanlama": "Başlangıç ve doz artışında",
            "dikkatEdilecekler": "Baş dönmesi, üriner retansiyon, çarpıntı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Insidon — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (EİP Eczacıbaşı İlaç Pazarlama A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06AA05 (Opipramol)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06AA05",
            "dogrulamaNotu": "ATC kodu (N06AA05) ve WHO DDD bilgisi (150 mg (0.15 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Opipramol",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Opipramol ABD'de FDA ruhsatlı değildir; TİTCK KÜB/KT, WHO ATC ve PubMed literatürü esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Opipramol Anxiolytic Profile and Safety Considerations",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=opipramol%20generalized%20anxiety%20somatoform%20sigma%20receptor%20safety",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "300 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Bölünmüş dozlarda; dozun büyük kısmı akşam / yatmadan önce",
        "enSikYanEtkiler": [
          "Yorgunluk / uyku hali",
          "Ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "lithuril-lityum-karbonat",
      "ticariAd": "Lithuril",
      "etkenMadde": "Lityum karbonat",
      "etkenMaddeId": "lityum",
      "ruhsatSahibi": "Koçak Farma İlaç ve Kimya San. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Klasik Duygudurum Düzenleyici (WHO ATC: N05AN01)",
      "atcKodu": {
        "kod": "N05AN01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05A — Antipsikotikler",
          "N05AN — Lityum",
          "N05AN01 — Lityum"
        ],
        "whoDdd": "24 mmol (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AN01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (300 mg)",
        "detay": "300 mg lityum karbonat (yaklaşık 8.1 mmol Li+) içeren sert kapsül.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "300 mg Kapsül",
            "bilesim": "300 mg lityum karbonat",
            "ambalaj": "100 kapsül şişe/blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bipolar Bozukluk Mani ve İdame (Yetişkin)",
            "kubBilgisi": "KÜB'de doz bireysel serum lityum düzeyine göre belirlenir (idame hedef genellikle 0.6–1.0/1.2 mEq/L; akut manide genellikle 900–1800 mg/gün aralığına kadar bölünmüş/tek doz)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Bipolar Bozukluk (Akut Mani ve Koruyucu İdame)",
            "aciklama": "Duygudurum epizodlarını ve intihar riskini azaltmada temel ajan.",
            "dogrulandi": true
          },
          {
            "ad": "Dirençli Majör Depresyonda Güçlendirme",
            "aciklama": "Antidepresan tedaviye ek güçlendirme stratejisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Lithuril KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "İntraselüler ikincil haberci yolaklarını (inozitol monofosfataz, GSK-3beta) modüle ederek nöroprotektif ve duygudurum dengeleyici etki gösterir.",
        "farmakokinetikNotlar": [
          "Tamamen böbreklerden sodyuma benzer şekilde atılır; terapötik aralığı çok dardır (0.6–1.2 mEq/L). Dehidratasyon veya sodyum kaybı hızla toksisiteye yol açar."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Renal / Endokrin",
            "etkiler": "Poliüri, polidipsi (nefrojenik diabetes insipidus), hipotiroidizm, kilo alımı"
          },
          {
            "sistem": "Nörolojik / GİS",
            "etkiler": "İnce el tremoru, hafif bulantı/ishal, lökositoz (benign)"
          }
        ],
        "kaynak": "TİTCK Lithuril KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Dar Terapötik İndeks ve Lityum Toksisitesi (>1.5 mEq/L)",
            "onem": "kritik",
            "aciklama": "Kaba tremor, inatçı kusma/ishal, ataksi, dizartri, konfüzyon, nöbet ve böbrek yetmezliği gelişebilir; >2.0–2.5 mEq/L acil hemodiyaliz gerektirebilir."
          },
          {
            "baslik": "Böbrek Fonksiyon Bozukluğu ve Teratojenite (Ebstein Anomalisi)",
            "onem": "yuksek",
            "aciklama": "Uzun dönemde eGFR düşüşü ve ilk trimesterde kardiyak anomali riski."
          }
        ],
        "kaynak": "TİTCK Lithuril KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "NSAİİ'ler (İbuprofen, Diklofenak vb.), Tiyazid Diüretikler ve ACEİ/ARB'ler",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Renal lityum klirensini azaltarak serum lityum düzeyini toksik seviyelere yükseltir."
          },
          {
            "grup": "SSRI'lar / Haloperidol / Karbamazepin",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Serotonin sendromu ve nörotoksisite riski."
          }
        ],
        "kaynak": "TİTCK Lithuril KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ağır böbrek yetmezliği, ciddi kardiyovasküler hastalık, Brugada sendromu.",
          "Belirgin sodyum eksikliği/dehidratasyon, Addison hastalığı.",
          "Emzirme."
        ],
        "kaynak": "TİTCK Lithuril KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "12 Saatlik Çukur (Trough) Kan Alma Kuralı",
            "detay": "Serum lityum düzeyi son dozdan tam 8–12 saat sonra (sabah dozundan hemen önce) alınmalıdır."
          },
          {
            "baslik": "Sıvı, Tuz Dengesi ve Reçetesiz Ağrı Kesici Uyarısı",
            "detay": "Hastaya yeterli su içmesi, tuz kısıtlaması yapmaması, ateş/kusma/ishalde ve NSAİİ (ağrı kesici) almadan önce hekime başvurması öğretilir."
          }
        ],
        "kaynak": "TİTCK Lithuril KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Serum Lityum Düzeyi (12 saat çukur)",
            "zamanlama": "Başlangıçta haftalık, dengede 3–6 ayda bir ve her doz/ilaç değişikliğinde",
            "dikkatEdilecekler": "Hedef: ~0.6–1.2 mEq/L; >1.5 mEq/L toksisite."
          },
          {
            "parametre": "Böbrek (Üre/Kreatinin/eGFR), Tiroid (TSH) ve Kalsiyum",
            "zamanlama": "Başlangıçta ve 6 ayda bir",
            "dikkatEdilecekler": "Hipotiroidizm, hiperkalsemi, eGFR düşüşü, poliüri."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Lithuril — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Koçak Farma İlaç ve Kimya San. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05AN01 (Lithium)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05AN01",
            "dogrulamaNotu": "ATC kodu (N05AN01) ve WHO DDD bilgisi (24 mmol (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Lithium Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=lithium%20carbonate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Lithium Narrow Therapeutic Index, Toxicity and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=lithium%20toxicity%20therapeutic%20level%20monitoring%20renal%20thyroid%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Sabit üst sınır yok; serum düzeyine göre ayarlanır (idame 0.6–1.0, akut manide ≤1.2 mmol/L); genellikle ≈1800 mg/gün'ü geçmez",
        "cocukMaksDoz": "12 yaş altında önerilmez; 12 yaş üstü serum düzeyi izlenerek hekim kararıyla",
        "kullanimSaati": "Yemekle birlikte günde 1–3 doz; her gün aynı saatlerde (kan düzeyi için son dozdan ~12 saat sonra bakılır)",
        "enSikYanEtkiler": [
          "İnce el titremesi",
          "Sık idrara çıkma / aşırı susama"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "depakin-valproik-asit",
      "ticariAd": "Depakin / Depakin Chrono",
      "etkenMadde": "Valproik asit / Sodyum valproat",
      "etkenMaddeId": "valproat",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Convulex",
          "firma": "Liba Laboratuarları",
          "kayitId": "convulex-valproik-asit"
        }
      ],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Antiepileptik Kökenli Duygudurum Düzenleyici",
      "atcKodu": {
        "kod": "N03AG01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AG — Yağ Asidi Türevleri",
          "N03AG01 — Valproik Asit"
        ],
        "whoDdd": "1500 mg (1.5 g, Oral / Parenteral / Rektal)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AG01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Chrono uzun etkili tablet (300, 500 mg), Enterik tablet (500 mg), Oral çözelti (%20) ve IV flakon (400 mg)",
        "detay": "Çoklu oral ve parenteral formlara sahip referans sodyum valproat/valproik asit ürünü.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "Chrono BT 300 mg / 500 mg Tablet",
            "bilesim": "Sodyum valproat + valproik asit (uzun etkili)",
            "ambalaj": "30 tablet şişe/blister"
          },
          {
            "etiket": "500 mg Enterik Tablet & %20 Oral Çözelti & 400 mg IV",
            "bilesim": "Sodyum valproat",
            "ambalaj": "Blister / Şişe / Flakon"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bipolar Bozukluk Manik Epizodları (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 750 mg başlangıç; serum düzeyi (50–100/125 mcg/ml) ve yanıta göre titre edilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Bipolar Bozukluk Manik Epizodları ve İdame",
            "aciklama": "Akut mani ve duygudurum stabilizasyonu.",
            "dogrulandi": true
          },
          {
            "ad": "Epilepsi ve Migren Profilaksisi (Form/KÜB'e Göre)",
            "aciklama": "Nörolojik ana endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Depakin / Depakin Chrono KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA transaminazı inhibe ederek beyin GABA düzeylerini artırır ve voltaj kapılı sodyum/T-tipi kalsiyum kanallarını bloke eder.",
        "farmakokinetikNotlar": [
          "Geniş spektrumlu enzim inhibitörüdür; özellikle lamotrijinin glukuronidasyonunu belirgin inhibe ederek lamotrijin düzeyini iki katına çıkarır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Metabolik / GİS / Dermatolojik",
            "etkiler": "Kilo alımı, bulantı/dispepsi, saç dökülmesi (alopesi), tremor, trombositopeni"
          }
        ],
        "kaynak": "TİTCK Depakin / Depakin Chrono KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Yüksek Teratojenite ve Gebelik Önleme Programı (TİTCK Kısıtlaması)",
            "onem": "kritik",
            "aciklama": "Nöral tüp defektleri (spina bifida) ve nörogelişimsel bozukluk (otizm/düşük IQ) riski çok yüksektir; doğurganlık çağındaki kadınlarda gebelikte kontrendikedir ve özel risk onay formu gerektirir."
          },
          {
            "baslik": "Fatal Hepatotoksisite ve Akut Pankreatit",
            "onem": "kritik",
            "aciklama": "Özellikle ilk 6 ayda karaciğer yetmezliği ve şiddetli karın ağrısı/kusma ile giden pankreatit."
          },
          {
            "baslik": "Hiperamonyemik Ensefalopati",
            "onem": "yuksek",
            "aciklama": "Normal KCFT varlığında bile konfüzyon, letarji ve kusma gelişebilir (serum amonyak bakılmalıdır)."
          }
        ],
        "kaynak": "TİTCK Depakin / Depakin Chrono KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Lamotrijin",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Lamotrijin düzeyini yükselterek Stevens-Johnson sendromu riskini katlar (özel düşük titrasyon gerekir)."
          },
          {
            "grup": "Karbapenem Antibiyotikler (Meropenem vb.)",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Valproat kan düzeyini hızla %60–100 düşürür."
          }
        ],
        "kaynak": "TİTCK Depakin / Depakin Chrono KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Akut veya kronik hepatit, ağır karaciğer hastalığı öyküsü, üre döngüsü bozuklukları, mitokondriyal bozukluklar.",
          "Bipolar bozuklukta gebelik (ve etkili kontrasepsiyon olmayan doğurgan çağ kadınları)."
        ],
        "kaynak": "TİTCK Depakin / Depakin Chrono KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Doğurganlık Çağı ve Risk Bilgilendirmesi",
            "detay": "Üreme çağındaki kadın hastalarda gebelik testi ve güvenilir doğum kontrolü sorgulaması yapılır."
          },
          {
            "baslik": "Chrono / Enterik Tablet Bütünlüğü",
            "detay": "Uzatılmış salımlı (Chrono) ve enterik kaplı formlar çiğnenmeden yutulur."
          }
        ],
        "kaynak": "TİTCK Depakin / Depakin Chrono KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "KCFT (ALT/AST), Hemogram (Trombosit), Amonyak ve Serum Valproat",
            "zamanlama": "Başlangıçta, ilk 6 ayda sık ve sonra periyodik",
            "dikkatEdilecekler": "Sarılık, kolay morarma, şiddetli karın ağrısı, açıklanamayan letarji."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Depakin / Depakin Chrono — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AG01 (Valproic acid)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AG01",
            "dogrulamaNotu": "ATC kodu (N03AG01) ve WHO DDD bilgisi (1500 mg (1.5 g, Oral / Parenteral / Rektal)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Valproic acid Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=valproic%20acid",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Valproate Teratogenicity, Hepatotoxicity and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=valproate%20teratogenicity%20hepatotoxicity%20pancreatitis%20hyperammonemia%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Yaklaşık 2500 mg/gün (60 mg/kg/gün'ü aşmamalı); serum düzeyiyle ayarlanır",
        "cocukMaksDoz": "Epilepside 30 mg/kg/gün (gerekirse en çok yaklaşık 60 mg/kg/gün); bipolar maniyi çocukta önerilmez",
        "kullanimSaati": "Günde 1–2 kez (sabah ve akşam), yemekle birlikte; Chrono form ezilmeden bütün yutulur",
        "enSikYanEtkiler": [
          "Bulantı / mide yakınmaları",
          "Kilo alımı / titreme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "convulex-valproik-asit",
      "ticariAd": "Convulex",
      "etkenMadde": "Valproik asit / Sodyum valproat",
      "etkenMaddeId": "valproat",
      "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Depakin",
          "firma": "Sanofi",
          "kayitId": "depakin-valproik-asit"
        }
      ],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Antiepileptik Kökenli Duygudurum Düzenleyici",
      "atcKodu": {
        "kod": "N03AG01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AG — Yağ Asidi Türevleri",
          "N03AG01 — Valproik Asit"
        ],
        "whoDdd": "1500 mg (1.5 g, Oral / Parenteral / Rektal)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AG01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Enterik/CR tablet veya kapsül (300, 500 mg) ve Şurup (50 mg/ml)",
        "detay": "Eşdeğer valproat oral katı ve pediyatrik şurup formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "300 mg / 500 mg Tablet-Kapsül (CR/Enterik)",
            "bilesim": "Sodyum valproat / valproik asit",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "50 mg/ml Şurup",
            "bilesim": "Sodyum valproat",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bipolar Bozukluk Manik Epizodları (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle günde 750 mg başlangıç; serum düzeyi (50–100/125 mcg/ml) ve yanıta göre titre edilir."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Bipolar Bozukluk Manik Epizodları ve İdame",
            "aciklama": "Akut mani ve duygudurum stabilizasyonu.",
            "dogrulandi": true
          },
          {
            "ad": "Epilepsi ve Migren Profilaksisi (Form/KÜB'e Göre)",
            "aciklama": "Nörolojik ana endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Convulex KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA transaminazı inhibe ederek beyin GABA düzeylerini artırır ve voltaj kapılı sodyum/T-tipi kalsiyum kanallarını bloke eder.",
        "farmakokinetikNotlar": [
          "Geniş spektrumlu enzim inhibitörüdür; özellikle lamotrijinin glukuronidasyonunu belirgin inhibe ederek lamotrijin düzeyini iki katına çıkarır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Metabolik / GİS / Dermatolojik",
            "etkiler": "Kilo alımı, bulantı/dispepsi, saç dökülmesi (alopesi), tremor, trombositopeni"
          }
        ],
        "kaynak": "TİTCK Convulex KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Yüksek Teratojenite ve Gebelik Önleme Programı (TİTCK Kısıtlaması)",
            "onem": "kritik",
            "aciklama": "Nöral tüp defektleri (spina bifida) ve nörogelişimsel bozukluk (otizm/düşük IQ) riski çok yüksektir; doğurganlık çağındaki kadınlarda gebelikte kontrendikedir ve özel risk onay formu gerektirir."
          },
          {
            "baslik": "Fatal Hepatotoksisite ve Akut Pankreatit",
            "onem": "kritik",
            "aciklama": "Özellikle ilk 6 ayda karaciğer yetmezliği ve şiddetli karın ağrısı/kusma ile giden pankreatit."
          },
          {
            "baslik": "Hiperamonyemik Ensefalopati",
            "onem": "yuksek",
            "aciklama": "Normal KCFT varlığında bile konfüzyon, letarji ve kusma gelişebilir (serum amonyak bakılmalıdır)."
          }
        ],
        "kaynak": "TİTCK Convulex KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Lamotrijin",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Lamotrijin düzeyini yükselterek Stevens-Johnson sendromu riskini katlar (özel düşük titrasyon gerekir)."
          },
          {
            "grup": "Karbapenem Antibiyotikler (Meropenem vb.)",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Valproat kan düzeyini hızla %60–100 düşürür."
          }
        ],
        "kaynak": "TİTCK Convulex KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Akut veya kronik hepatit, ağır karaciğer hastalığı öyküsü, üre döngüsü bozuklukları, mitokondriyal bozukluklar.",
          "Bipolar bozuklukta gebelik (ve etkili kontrasepsiyon olmayan doğurgan çağ kadınları)."
        ],
        "kaynak": "TİTCK Convulex KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Doğurganlık Çağı ve Risk Bilgilendirmesi",
            "detay": "Üreme çağındaki kadın hastalarda gebelik testi ve güvenilir doğum kontrolü sorgulaması yapılır."
          },
          {
            "baslik": "Chrono / Enterik Tablet Bütünlüğü",
            "detay": "Uzatılmış salımlı (Chrono) ve enterik kaplı formlar çiğnenmeden yutulur."
          }
        ],
        "kaynak": "TİTCK Convulex KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "KCFT (ALT/AST), Hemogram (Trombosit), Amonyak ve Serum Valproat",
            "zamanlama": "Başlangıçta, ilk 6 ayda sık ve sonra periyodik",
            "dikkatEdilecekler": "Sarılık, kolay morarma, şiddetli karın ağrısı, açıklanamayan letarji."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Convulex — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Liba Laboratuarları A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AG01 (Valproic acid)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AG01",
            "dogrulamaNotu": "ATC kodu (N03AG01) ve WHO DDD bilgisi (1500 mg (1.5 g, Oral / Parenteral / Rektal)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Valproic acid Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=valproic%20acid",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Valproate Teratogenicity, Hepatotoxicity and Clinical Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=valproate%20teratogenicity%20hepatotoxicity%20pancreatitis%20hyperammonemia%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Yaklaşık 2500 mg/gün (60 mg/kg/gün'ü aşmamalı); serum düzeyiyle ayarlanır",
        "cocukMaksDoz": "Epilepside 30 mg/kg/gün (gerekirse en çok yaklaşık 60 mg/kg/gün); bipolar maniyi çocukta önerilmez",
        "kullanimSaati": "Günde 1–2 kez (sabah ve akşam), yemekle birlikte; Chrono form ezilmeden bütün yutulur",
        "enSikYanEtkiler": [
          "Bulantı / mide yakınmaları",
          "Kilo alımı / titreme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "lamictal-lamotrijin",
      "ticariAd": "Lamictal / Lamictal DC",
      "etkenMadde": "Lamotrijin",
      "etkenMaddeId": "lamotrijin",
      "ruhsatSahibi": "GlaxoSmithKline (GSK) İlaçları San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Lamotrin",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Bipolar Depresyon / İdame Antikonvülsan",
      "atcKodu": {
        "kod": "N03AX09",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AX — Diğer Antiepileptikler",
          "N03AX09 — Lamotrijin"
        ],
        "whoDdd": "300 mg (0.3 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AX09",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Çözünür/çiğneme tableti (2, 5, 25, 50, 100, 200 mg)",
        "detay": "Düşük doz titrasyon basamaklarını (2, 5, 25 mg) da içeren Lamictal DC tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 / 5 / 25 / 50 / 100 / 200 mg DC Tablet",
            "bilesim": "Belirtilen güçte lamotrijin",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bipolar Bozukluk Depresif Epizod Önleme (Yetişkin)",
            "kubBilgisi": "KÜB'de SJS riski nedeniyle zorunlu yavaş titrasyon uygulanır (monoterapide 1–2. hafta 25 mg/gün, hedef genellikle 200 mg/gün; valproat ile birlikte yarı doz 12.5 mg/gün veya gün aşırı 25 mg başlangıç!)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Bipolar I Bozukluk (Depresif Epizodların Önlenmesi)",
            "aciklama": "Özellikle bipolar depresyon ağırlıklı seyirde idame tedavisi.",
            "dogrulandi": true
          },
          {
            "ad": "Epilepsi",
            "aciklama": "Fokal ve jeneralize nöbetler.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Lamictal / Lamictal DC KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Voltaj kapılı sodyum kanallarını stabilize ederek aşırı glutamat ve aspartat salımını azaltır.",
        "farmakokinetikNotlar": [
          "Valproat lamotrijin klirensini yarıya indirirken, karbamazepin ve östrojen içeren oral kontraseptifler klirensi artırarak düzeyi düşürür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Deri",
            "etkiler": "Baş ağrısı, baş dönmesi, çift görme, uykusuzluk, benign döküntü, bulantı"
          }
        ],
        "kaynak": "TİTCK Lamictal / Lamictal DC KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Stevens-Johnson Sendromu (SJS) / Toksik Epidermal Nekroliz (TEN) — Kutu Uyarısı",
            "onem": "kritik",
            "aciklama": "İlk 2–8 haftada hızlı doz artışında veya valproatla birlikte kullanımda ölümcül cilt reaksiyonları gelişebilir; her yeni döküntü acil değerlendirilmeli ve aksi kanıtlanmadıkça ilaç kesilmelidir."
          },
          {
            "baslik": "Hemofagositik Lenfohistiyositoz (HLH) ve Aseptik Menenjit",
            "onem": "yuksek",
            "aciklama": "Ateş, lenfadenopati, organomegali veya ense sertliği halinde acil değerlendirme gerekir."
          }
        ],
        "kaynak": "TİTCK Lamictal / Lamictal DC KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Valproat",
            "siddet": "Ciddi Etkileşim (Doz Yarıya İndirilmeli)",
            "mekanizmaVeEtki": "SJS/TEN riskini dramatik artırır; titrasyon şeması mutlaka valproat uyumlu olmalıdır."
          },
          {
            "grup": "Östrojen İçeren Oral Kontraseptifler & Karbamazepin",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Lamotrijin düzeyini %50'ye kadar düşürebilir."
          }
        ],
        "kaynak": "TİTCK Lamictal / Lamictal DC KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Lamotrijine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Lamictal / Lamictal DC KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yavaş Titrasyon ve 5 Gün Kesinti Kuralı",
            "detay": "Başlangıç doz şeması sıkı takip edilir; ilaç >5 gün kesildiyse aynı yüksek dozdan devam edilmez, yeniden 25 mg titrasyonuna dönülmesi hekime sorulur."
          },
          {
            "baslik": "Döküntü Acil Eylem Eğitimi",
            "detay": "Hastaya ateş, ağız/göz mukozasında yara veya herhangi bir cilt döküntüsü gelişirse ilacı alıp beklememesi, derhal doktora başvurması öğretilir."
          }
        ],
        "kaynak": "TİTCK Lamictal / Lamictal DC KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Cilt/Mukoza Muayenesi ve Ateş/Lenfadenopati",
            "zamanlama": "İlk 8 haftada her vizitte",
            "dikkatEdilecekler": "Eritematöz/veziküler döküntü, oral aft, konjunktivit."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Lamictal / Lamictal DC — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (GlaxoSmithKline (GSK) İlaçları San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AX09 (Lamotrigine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AX09",
            "dogrulamaNotu": "ATC kodu (N03AX09) ve WHO DDD bilgisi (300 mg (0.3 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Lamotrigine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=lamotrigine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Lamotrigine Rash Prevention, Slow Titration and Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=lamotrigine%20Stevens-Johnson%20syndrome%20titration%20valproate%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Bipolar: 200 mg/gün (valproat ile birlikte 100 mg/gün; karbamazepin gibi indükleyicilerle 400 mg/gün)",
        "cocukMaksDoz": "Bipolar için 18 yaş altı önerilmez (epilepside 2 yaş üstü, kiloya göre)",
        "kullanimSaati": "Günde 1–2 kez, her gün aynı saatte; yemekten bağımsız. 5 günden uzun ara verilirse doz yeniden titre edilir",
        "enSikYanEtkiler": [
          "Baş ağrısı",
          "Deri döküntüsü (şiddetliyse hemen bildirilmeli)"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "tegretol-karbamazepin",
      "ticariAd": "Tegretol / Tegretol CR",
      "etkenMadde": "Karbamazepin",
      "etkenMaddeId": "karbamazepin",
      "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Karbalex",
          "firma": "Gerot / ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Karboksamid Türevi Antikonvülsan / Duygudurum Düzenleyici",
      "atcKodu": {
        "kod": "N03AF01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AF — Karboksamid Türevleri",
          "N03AF01 — Karbamazepin"
        ],
        "whoDdd": "1000 mg (1 g, Oral / Rektal)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AF01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (200 mg), CR Divitab (200, 400 mg) ve Süspansiyon (100 mg/5 ml)",
        "detay": "Anlık salımlı tablet, değiştirilmiş salımlı CR Divitab ve oral süspansiyon formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "200 mg Tablet / CR 200–400 mg Divitab",
            "bilesim": "200 mg veya 400 mg karbamazepin",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "100 mg/5 ml Oral Süspansiyon",
            "bilesim": "5 ml'de 100 mg karbamazepin",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bipolar Bozukluk ve Akut Mani (Yetişkin)",
            "kubBilgisi": "KÜB'de genellikle 400 mg/gün bölünmüş başlangıç; otoindüksiyon sonrası 400–1200 mg/gün (maks. 1600 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Bipolar Bozukluk (Akut Mani ve İdame)",
            "aciklama": "Lityuma yanıt vermeyen veya tolere edemeyen olgularda.",
            "dogrulandi": true
          },
          {
            "ad": "Epilepsi ve Trigeminal Nevralji",
            "aciklama": "KÜB onaylı nörolojik endikasyonlar.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Tegretol / Tegretol CR KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Voltaj kapılı sodyum kanallarını inaktif durumda stabilize ederek nöronal tekrarlayan ateşlemeyi baskılar.",
        "farmakokinetikNotlar": [
          "Kendi metabolizmasını indükler (otoindüksiyon — ilk 3–5 haftada yarılanma ömrü kısalır ve doz ayarı gerekir).",
          "Çok güçlü pan-CYP indükleyicisidir (CYP3A4, 1A2, 2C9, 2C19); onlarca ilacın düzeyini düşürür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / GİS",
            "etkiler": "Baş dönmesi, diplopi (çift görme), ataksi, uyku hali, bulantı, hiponatremi"
          }
        ],
        "kaynak": "TİTCK Tegretol / Tegretol CR KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Aplastik Anemi ve Agranülositoz (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Kemik iliği baskılanması nedeniyle başlangıçta ve düzenli tam kan sayımı izlemi gerekir."
          },
          {
            "baslik": "SJS / TEN (HLA-B*1502 Riski) & Hiponatremi",
            "onem": "kritik",
            "aciklama": "Riskli etnik kökenlerde genotipleme; SIADH'a bağlı hiponatremi ve AV blok riski."
          }
        ],
        "kaynak": "TİTCK Tegretol / Tegretol CR KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Oral Kontraseptifler, Ketiapin, Risperidon, Aripiprazol, Klozapin, Varfarin",
            "siddet": "Ciddi Etkileşim",
            "mekanizmaVeEtki": "Güçlü CYP indüksiyonu ile eşzamanlı ilaçların etkinliğini ciddi oranda azaltır; klozapinle kemik iliği riski nedeniyle kontrendikedir."
          },
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "14 gün arındırma süresi gerektirir."
          }
        ],
        "kaynak": "TİTCK Tegretol / Tegretol CR KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Karbamazepine veya TSA'lara aşırı duyarlılık.",
          "Atriyoventriküler (AV) blok.",
          "Kemik iliği depresyonu veya hepatik porfiri öyküsü.",
          "MAOİ ve vorikonazol ile eşzamanlı kullanım."
        ],
        "kaynak": "TİTCK Tegretol / Tegretol CR KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Eşzamanlı İlaç ve Doğum Kontrolü Uyarısı",
            "detay": "Doğum kontrol haplarının etkinliğini azaltabileceği ve greyfurt suyunun karbamazepin düzeyini artıracağı hastaya anlatılır."
          },
          {
            "baslik": "CR Divitab Uygulaması",
            "detay": "Tegretol CR tabletler çentikten bölünebilir ancak ezilmemeli ve çiğnenmemelidir."
          }
        ],
        "kaynak": "TİTCK Tegretol / Tegretol CR KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "CBC (Hemogram), KCFT, Serum Sodyum ve İlaç Düzeyi (4–12 mcg/ml)",
            "zamanlama": "Başlangıçta, ilk aylarda sık ve sonra 3–6 ayda bir",
            "dikkatEdilecekler": "Ateş, boğaz ağrısı, peteşi, çift görme, konfüzyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Tegretol / Tegretol CR — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AF01 (Carbamazepine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AF01",
            "dogrulamaNotu": "ATC kodu (N03AF01) ve WHO DDD bilgisi (1000 mg (1 g, Oral / Rektal)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Carbamazepine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=carbamazepine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Carbamazepine Autoinduction, Hematologic Toxicity and SJS",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=carbamazepine%20HLA-B%201502%20aplastic%20anemia%20agranulocytosis%20autoinduction%20hyponatremia",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "1600 mg/gün",
        "cocukMaksDoz": "Epilepside 6–15 yaş en çok 1000 mg/gün, 15 yaş üstü 1200 mg/gün; psikiyatrik endikasyonda önerilmez",
        "kullanimSaati": "Günde 2–3 bölünmüş doz (CR form 2 doz), yemekle birlikte",
        "enSikYanEtkiler": [
          "Baş dönmesi",
          "Uyku hali / çift görme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "trileptal-okskarbazepin",
      "ticariAd": "Trileptal",
      "etkenMadde": "Okskarbazepin",
      "etkenMaddeId": "okskarbazepin",
      "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "duygudurum-duzenleyiciler",
      "farmakolojikGrup": "Duygudurum Düzenleyiciler",
      "altIlacGrubu": "Karboksamid Türevi (Karbamazepin Keton Analoğu)",
      "atcKodu": {
        "kod": "N03AF02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N03 — Antiepileptikler",
          "N03AF — Karboksamid Türevleri",
          "N03AF02 — Okskarbazepin"
        ],
        "whoDdd": "1000 mg (1 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AF02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film tablet (150, 300, 600 mg) ve Oral süspansiyon (60 mg/ml)",
        "detay": "150, 300, 600 mg film kaplı tablet ve 60 mg/ml oral süspansiyon.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "150 / 300 / 600 mg Film Tablet",
            "bilesim": "Belirtilen güçte okskarbazepin",
            "ambalaj": "50 tablet blister"
          },
          {
            "etiket": "60 mg/ml Oral Süspansiyon",
            "bilesim": "1 ml'de 60 mg okskarbazepin",
            "ambalaj": "250 ml şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Epilepsi (TİTCK KÜB) / Bipolar Alternatif Kullanım",
            "kubBilgisi": "KÜB'de epilepside günde 600 mg (300 mg x 2) başlangıç; idame 600–2400 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Fokal Nöbetler (TİTCK KÜB Onaylı)",
            "aciklama": "Monoterapi veya ek tedavi.",
            "dogrulandi": true
          },
          {
            "ad": "Bipolar Bozukluk (Klinik Pratik / Off-Label Alternatif)",
            "aciklama": "Karbamazepini tolere edemeyenlerde daha az ilaç etkileşimi nedeniyle tercih edilebilir (KÜB dışı durum not edilir).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Trileptal KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Aktif monohidroksi türevine (MHD) dönüşerek voltaj kapılı sodyum kanallarını bloke eder.",
        "farmakokinetikNotlar": [
          "Otoindüksiyon yapmaz ve CYP indüksiyonu karbamazepinden çok daha azdır; ancak hiponatremi riski karbamazepinden bile daha yüksek olabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Elektrolit",
            "etkiler": "Baş dönmesi, somnolans, diplopi, yorgunluk, bulantı, hiponatremi"
          }
        ],
        "kaynak": "TİTCK Trileptal KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Klinik Olarak Belirgin Hiponatremi (<125 mmol/L)",
            "onem": "kritik",
            "aciklama": "Özellikle ilk 3 ayda, yaşlılarda ve diüretik/SSRI kullananlarda ağır hiponatremi gelişebilir."
          },
          {
            "baslik": "Karbamazepin ile Çapraz Aşırı Duyarlılık (%25–30) ve SJS/TEN",
            "onem": "yuksek",
            "aciklama": "Karbamazepine alerjisi olanlarda dikkatle değerlendirilmelidir."
          }
        ],
        "kaynak": "TİTCK Trileptal KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Oral Kontraseptifler & Diüretikler / SSRI'lar",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Hormonal kontrasepsiyon etkinliğini azaltabilir; diüretik/SSRI ile hiponatremi artar."
          }
        ],
        "kaynak": "TİTCK Trileptal KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Okskarbazepine veya eslikarbazepine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Trileptal KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Hiponatremi Belirtileri İzlemi",
            "detay": "İlk 3 ayda baş ağrısı, bulantı, letarji, konfüzyon ve denge bozukluğu hiponatremi açısından izlenir."
          }
        ],
        "kaynak": "TİTCK Trileptal KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Serum Sodyum Düzeyi",
            "zamanlama": "Başlangıçta, 2. haftada ve ilk 3 ayda aylık",
            "dikkatEdilecekler": "Na+ <125 mmol/L, nörolojik kötüleşme."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Trileptal — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N03AF02 (Oxcarbazepine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N03AF02",
            "dogrulamaNotu": "ATC kodu (N03AF02) ve WHO DDD bilgisi (1000 mg (1 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Oxcarbazepine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=oxcarbazepine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Oxcarbazepine Hyponatremia and Tolerability Profile",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=oxcarbazepine%20hyponatremia%20cross%20hypersensitivity%20carbamazepine%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "2400 mg/gün",
        "cocukMaksDoz": "6 yaş ve üzeri (epilepsi): kiloya göre yaklaşık 30–46 mg/kg/gün",
        "kullanimSaati": "Günde 2 kez (sabah-akşam); yemekle veya yemeksiz",
        "enSikYanEtkiler": [
          "Baş dönmesi",
          "Uyku hali / çift görme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "circadin-melatonin",
      "ticariAd": "Circadin",
      "etkenMadde": "Melatonin",
      "etkenMaddeId": "melatonin",
      "ruhsatSahibi": "Ferring İlaç San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "uyku-ilaclari",
      "farmakolojikGrup": "Uyku İlaçları",
      "altIlacGrubu": "Melatonin Reseptör Agonisti (Uzatılmış Salımlı)",
      "atcKodu": {
        "kod": "N05CH01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05C — Hipnotikler ve Sedatifler",
          "N05CH — Melatonin Reseptör Agonistleri",
          "N05CH01 — Melatonin"
        ],
        "whoDdd": "2 mg (Oral — 2 mg depo tablet için)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CH01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı tablet (2 mg)",
        "detay": "2 mg melatonin içeren uzatılmış salımlı beyaz tablet (normal reçete ile verilir).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 mg Uzatılmış Salımlı Tablet",
            "bilesim": "2 mg melatonin",
            "ambalaj": "21 / 30 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Primer İnsomni (≥55 Yaş Yetişkinler)",
            "kubBilgisi": "KÜB'de yatmadan 1–2 saat önce yemek sonrası günde 1 kez 2 mg (en fazla 13 hafta kullanım)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Primer İnsomni (Özellikle ≥55 Yaş)",
            "aciklama": "Uyku kalitesinin düşük olduğu primer uykusuzluğun kısa süreli monoterapisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Circadin KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Endojen melatoninin sirkadiyen ritim üzerindeki MT1 ve MT2 reseptör agonist etkisini taklit ederek uyku-uyanıklık döngüsünü düzenler; GABAerjik bağımlılık yapmaz.",
        "farmakokinetikNotlar": [
          "Yemek sonrası alınması uzatılmış salım profilini optimize eder.",
          "CYP1A2 ile metabolize olur (fluvoksamin ile düzeyleri çok yükselir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Genel",
            "etkiler": "Baş ağrısı, nazofarenjit, sırt ağrısı, hafif gündüz uyku hali"
          }
        ],
        "kaynak": "TİTCK Circadin KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Ertesi Gün Uyuşukluk ve Fluvoksamin Etkileşimi",
            "onem": "orta",
            "aciklama": "Araç/makine kullanımında dikkat; fluvoksamin melatonin düzeyini aşırı artırır."
          }
        ],
        "kaynak": "TİTCK Circadin KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Fluvoksamin (CYP1A2 İnhibitörü)",
            "siddet": "Kaçınılmalı / Yüksek",
            "mekanizmaVeEtki": "Melatonin metabolizmasını inhibe ederek sedasyonu artırır."
          },
          {
            "grup": "Benzodiazepinler / Z-İlaçları / Alkol",
            "siddet": "Orta",
            "mekanizmaVeEtki": "Aditif sedatif etki."
          }
        ],
        "kaynak": "TİTCK Circadin KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Melatonine veya yardımcı maddelere aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Circadin KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Zamanlama ve Tablet Bütünlüğü",
            "detay": "Yatmadan 1–2 saat önce yemek sonrası bütün olarak yutulmalıdır; kırılmamalı/çiğnenmemelidir."
          }
        ],
        "kaynak": "TİTCK Circadin KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Uyku Kalitesi ve Ertesi Gün Sedasyonu",
            "zamanlama": "Tedavinin 2–3. haftasında",
            "dikkatEdilecekler": "Gündüz sersemliği, uyku hijyeni uyumu."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Circadin — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Ferring İlaç San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05CH01 (Melatonin)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CH01",
            "dogrulamaNotu": "ATC kodu (N05CH01) ve WHO DDD bilgisi (2 mg (Oral — 2 mg depo tablet için)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Melatonin",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Melatonin ABD'de FDA reçeteli ilacı yerine diyet takviyesi olarak düzenlenir (uzatılmış salımlı 2 mg reçeteli monograf TİTCK ve EMA'dadır); TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Prolonged-Release Melatonin Efficacy and Safety in Insomnia",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=melatonin%20prolonged%20release%202%20mg%20insomnia%20elderly%20safety",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "2 mg/gün (55 yaş ve üzeri)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, yemekten sonra yatmadan 1–2 saat önce; en çok 13 hafta",
        "enSikYanEtkiler": [
          "Baş ağrısı",
          "Gündüz uyku hali"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "stilnox-zolpidem",
      "ticariAd": "Stilnox",
      "etkenMadde": "Zolpidem tartrat",
      "etkenMaddeId": "zolpidem",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye tedarik durumu değişken)",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": "Türkiye'de ruhsatlı olmakla birlikte zolpidem preparatlarının eczane bulunurluğu dönemsel tedarik/ithalat kesintilerine bağlı olarak değişkenlik gösterebilmektedir.",
      "digerTicariIsimler": [
        {
          "ad": "Sanval (piyasa bulunurluğu teyit edilmeli)",
          "firma": "ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "uyku-ilaclari",
      "farmakolojikGrup": "Uyku İlaçları",
      "altIlacGrubu": "Benzodiazepin Benzeri Hipnotikler (Z-İlaçları)",
      "atcKodu": {
        "kod": "N05CF02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05C — Hipnotikler ve Sedatifler",
          "N05CF — Benzodiazepin Benzeri İlaçlar",
          "N05CF02 — Zolpidem"
        ],
        "whoDdd": "10 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CF02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (10 mg)",
        "detay": "10 mg zolpidem tartrat içeren çentikli film kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg Film Tablet",
            "bilesim": "10 mg zolpidem tartrat",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Şiddetli İnsomni (Kısa Süreli — Yetişkin)",
            "kubBilgisi": "KÜB'de yatmadan hemen önce tek doz 10 mg (yaşlılarda, kadınlarda ve karaciğer yetmezliğinde genellikle 5 mg); tedavi süresi birkaç gün–4 haftayı aşmamalıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Kısa Süreli İnsomni Tedavisi",
            "aciklama": "Uykusuzluğun şiddetli ve yıpratıcı olduğu yetişkinlerde kısa süreli tedavi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Stilnox KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptörünün alfa-1 (BZ1) alt birimine seçici olarak bağlanarak hızlı uyku başlatıcı (hipnotik) etki oluşturur.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü kısadır (~2.5 saat); etkisi hızlı başladığından hasta yatağa girmeye hazır değilken alınmamalıdır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS",
            "etkiler": "Gündüz uyku hali, baş dönmesi, baş ağrısı, anterograd amnezi, kabuslar"
          }
        ],
        "kaynak": "TİTCK Stilnox KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kompleks Uyku Davranışları (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Tam uyanık olmadan uyurgezerlik, uykuda araba kullanma veya yemek yeme gelişebilir; görülürse ilaç derhal kesilmelidir."
          },
          {
            "baslik": "Yaşlılarda Düşme/Kırık, Bağımlılık ve Ertesi Gün Bozulması",
            "onem": "kritik",
            "aciklama": "Opioidlerle solunum depresyonu ve yaşlılarda düşme riski."
          }
        ],
        "kaynak": "TİTCK Stilnox KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol, Fluvoksamin, Siprofloksasin ve SSS Depresanları",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Ağır solunum depresyonu, kompleks uyku davranışı ve toksik düzey artışı."
          }
        ],
        "kaynak": "TİTCK Stilnox KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Uyku apne sendromu, miyastenia gravis, ağır solunum yetmezliği, ağır karaciğer yetmezliği.",
          "Zolpideme bağlı kompleks uyku davranışı öyküsü."
        ],
        "kaynak": "TİTCK Stilnox KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Yatmadan Hemen Önce ve 7–8 Saat Uyku Payı",
            "detay": "İlaç alındıktan sonra en az 7–8 saat kesintisiz uyku imkanı bulunmalıdır; hasta yatak kenarlıkları/düşme önlemleri açısından değerlendirilir."
          }
        ],
        "kaynak": "TİTCK Stilnox KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kompleks Uyku Davranışları, Düşme Riski ve Ertesi Gün Dikkat",
            "zamanlama": "İlk geceden itibaren her kontrolde",
            "dikkatEdilecekler": "Gece amnezik yürüyüş, sabah sersemliği."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Stilnox — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye tedarik durumu değişken))",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05CF02 (Zolpidem)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CF02",
            "dogrulamaNotu": "ATC kodu (N05CF02) ve WHO DDD bilgisi (10 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Zolpidem Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=zolpidem",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Zolpidem Complex Sleep Behaviors and Geriatric Fall Risks",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=zolpidem%20complex%20sleep%20behaviors%20falls%20elderly%20next-day%20impairment",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Stilnox / Sanval preparatlarının güncel anlık Türkiye piyasa bulunurluğu İTS/TİTCK üzerinden teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "10 mg/gün (yaşlı, kadın ve karaciğer yetmezliğinde 5 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, yalnızca yatmadan hemen önce (en az 7–8 saat uyunabilecekse)",
        "enSikYanEtkiler": [
          "Gündüz uyku hali / baş dönmesi",
          "Baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "imovane-zopiklon",
      "ticariAd": "Imovane",
      "etkenMadde": "Zopiklon",
      "etkenMaddeId": "zopiklon",
      "ruhsatSahibi": "Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye piyasasına arzı durduruldu)",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop)",
      "piyasaDurumuNotu": "Üretici firma tarafından ticari/ekonomik nedenlerle Türkiye piyasasına arzının durdurulduğu bildirilmiş olup eczane depolarında bulunmamaktadır (referans kayıt olarak yer alır).",
      "digerTicariIsimler": [],
      "kategoriId": "uyku-ilaclari",
      "farmakolojikGrup": "Uyku İlaçları",
      "altIlacGrubu": "Siklopirrolon Türevi Hipnotikler (Z-İlaçları)",
      "atcKodu": {
        "kod": "N05CF01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05C — Hipnotikler ve Sedatifler",
          "N05CF — Benzodiazepin Benzeri İlaçlar",
          "N05CF01 — Zopiklon"
        ],
        "whoDdd": "7.5 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CF01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (7.5 mg) — Piyasada Yok",
        "detay": "7.5 mg zopiklon içeren film tablet (güncel TİTCK aktif piyasada arzı durmuş ürün).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "7.5 mg Film Tablet (Arzı Durduruldu)",
            "bilesim": "7.5 mg zopiklon",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Kısa Süreli İnsomni (Yetişkin)",
            "kubBilgisi": "KÜB'de yatmadan hemen önce 7.5 mg (yaşlılarda ve karaciğer/böbrek yetmezliğinde 3.75 mg); maks. 4 hafta."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Kısa Süreli İnsomni (Uyku Başlatma/Sürdürme Güçlüğü)",
            "aciklama": "Yetişkinlerde kısa süreli hipnotik tedavi (not: Imovane'ın Türkiye piyasasına arzı üretici tarafından durdurulmuştur).",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Imovane KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "GABA-A reseptör kompleksine bağlanarak klorür akışını ve santral inhibisyonu artırır.",
        "farmakokinetikNotlar": [
          "Tükürük bezlerinden atılım nedeniyle tipik metalik/acı tat yan etkisi sık görülür."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Özel / MSS",
            "etkiler": "Ağızda metalik veya acı tat (disgözi), ağız kuruluğu, gündüz uyku hali, baş dönmesi"
          }
        ],
        "kaynak": "TİTCK Imovane KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Piyasa Arzı Durumu & Bağımlılık / Düşme Riski",
            "onem": "kritik",
            "aciklama": "Yaşlılarda düşme/kırık riski, kompleks uyku davranışları ve opioidlerle solunum depresyonu."
          }
        ],
        "kaynak": "TİTCK Imovane KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler, Alkol, Eritromisin ve SSS Depresanları",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Solunum depresyonu ve sedasyon artışı."
          }
        ],
        "kaynak": "TİTCK Imovane KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Miyastenia gravis, solunum yetmezliği, ağır uyku apnesi, ağır karaciğer yetmezliği."
        ],
        "kaynak": "TİTCK Imovane KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Metalik Tat ve Düşme Önlemi",
            "detay": "Hastaya ağızda metalik tat gelişebileceği, gece kalkarken destek alması gerektiği anlatılır."
          }
        ],
        "kaynak": "TİTCK Imovane KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Uyku Düzeni, Gündüz Sedasyonu ve Denge",
            "zamanlama": "Kısa süreli tedavi boyunca",
            "dikkatEdilecekler": "Ertesi gün performans bozukluğu, bağımlılık belirtileri."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Imovane — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Sanofi Sağlık Ürünleri Ltd. Şti. (Türkiye piyasasına arzı durduruldu))",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05CF01 (Zopiclone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CF01",
            "dogrulamaNotu": "ATC kodu (N05CF01) ve WHO DDD bilgisi (7.5 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Zopiclone",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Zopiklon ABD'de FDA ruhsatlı değildir (yalnızca S-enantiomeri eszopiklon ruhsatlıdır); TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Zopiclone Safety, Falls Risk and Dependence",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=zopiclone%20metallic%20taste%20falls%20elderly%20dependence%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Güncel TİTCK ruhsat iptali/askıya alma veya yeniden arz durumu ayrıca teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "7.5 mg/gün (yaşlı ve karaciğer/böbrek yetmezliğinde 3.75 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, yalnızca yatmadan hemen önce; en çok 4 hafta",
        "enSikYanEtkiler": [
          "Ağızda acı / metalik tat",
          "Ağız kuruluğu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "dormicum-midazolam",
      "ticariAd": "Dormicum",
      "etkenMadde": "Midazolam (Midazolam hidroklorür)",
      "etkenMaddeId": "midazolam",
      "ruhsatSahibi": "DEVA Holding A.Ş. / Roche",
      "receteTuru": "Yeşil reçete (Kontrole tabi psikotrop — hastane içi kullanım ağırlıklı)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Demizolam / Sedozolam",
          "firma": "ilgili hastane müstahzarları",
          "kayitId": null
        }
      ],
      "kategoriId": "uyku-ilaclari",
      "farmakolojikGrup": "Uyku İlaçları",
      "altIlacGrubu": "Kısa Etkili Parenteral Benzodiazepin (Sedatif / Hipnotik)",
      "atcKodu": {
        "kod": "N05CD08",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N05 — Psikoleptikler",
          "N05C — Hipnotikler ve Sedatifler",
          "N05CD — Benzodiazepin Türevleri",
          "N05CD08 — Midazolam"
        ],
        "whoDdd": "15 mg (Oral / Parenteral), 5 mg (Nazal), 10 mg (Sublingual)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CD08",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Enjeksiyonluk/infüzyonluk çözelti içeren ampul (5 mg/5 ml, 15 mg/3 ml, 50 mg/10 ml)",
        "detay": "Farklı konsantrasyonlarda IM/IV ampul formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg/5 ml, 15 mg/3 ml, 50 mg/10 ml Ampul",
            "bilesim": "Midazolam HCl",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Bilinçli Sedasyon, Anestezi İndüksiyonu ve Yoğun Bakım Sedasyonu",
            "kubBilgisi": "KÜB'de yalnızca resüsitasyon donanımı bulunan koşullarda, yaşa ve kiloya göre yavaş IV/IM titrasyonla uygulanır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "İşlemsel Sedasyon ve Yoğun Bakım Sedasyonu",
            "aciklama": "TİTCK KÜB onaylı hastane içi parenteral kullanım.",
            "dogrulandi": true
          },
          {
            "ad": "Akut Şiddetli Ajitasyon / Status Epileptikus (Hastane İçi)",
            "aciklama": "Acil ve psikiyatri yoğun bakımda monitörize kısa süreli sedasyon.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Dormicum KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Ultra-kısa/kısa etkili benzodiazepindir; GABA-A reseptörleri üzerinden hızlı anksiyoliz, sedasyon ve anterograd amnezi sağlar.",
        "farmakokinetikNotlar": [
          "CYP3A4 ile metabolize olur; etkisi dakikalar içinde başlar."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Solunum / KVS",
            "etkiler": "Solunum depresyonu, hipotansiyon, uzamış sedasyon, paradoksal ajitasyon (nadir)"
          }
        ],
        "kaynak": "TİTCK Dormicum KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Apne, Solunum Arresti ve Kardiyak Arrest (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Yalnızca sürekli solunum/SpO2 monitörizasyonu ve antidot (flumazenil) hazır bulunan ortamlarda uygulanmalıdır."
          }
        ],
        "kaynak": "TİTCK Dormicum KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioidler ve Güçlü CYP3A4 İnhibitörleri",
            "siddet": "Kontrendike / Kritik",
            "mekanizmaVeEtki": "Derin apne ve hipotansiyon riski."
          }
        ],
        "kaynak": "TİTCK Dormicum KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Benzodiazepin aşırı duyarlılığı.",
          "Ağır solunum yetmezliği veya akut solunum depresyonu."
        ],
        "kaynak": "TİTCK Dormicum KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sürekli Monitörizasyon ve Antidot Hazırlığı",
            "detay": "Parenteral uygulama sırasında SpO2, solunum sayısı, kan basıncı sürekli izlenir; O2, balon-valf-maske ve flumazenil erişilebilir tutulur."
          }
        ],
        "kaynak": "TİTCK Dormicum KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "SpO2, Solunum Hızı, KB ve Bilinç/Sedasyon Skoru",
            "zamanlama": "Uygulama boyunca ve derlenme süresince sürekli",
            "dikkatEdilecekler": "Apne, SpO2 <90%, bradipne, hipotansiyon."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Dormicum — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (DEVA Holding A.Ş. / Roche)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N05CD08 (Midazolam)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N05CD08",
            "dogrulamaNotu": "ATC kodu (N05CD08) ve WHO DDD bilgisi (15 mg (Oral / Parenteral), 5 mg (Nazal), 10 mg (Sublingual)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Midazolam Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=midazolam",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Midazolam Rapid Sedation and Cardiorespiratory Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=midazolam%20respiratory%20depression%20monitoring%20acute%20agitation%20sedation",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Sabit günlük üst sınır yok; endikasyon, yaş ve kiloya göre yavaş titre edilir (bilinçli sedasyonda başlangıç genelde 2–2.5 mg)",
        "cocukMaksDoz": "Kiloya göre (örn. IV titrasyonda 0.05–0.15 mg/kg); yalnızca hekim gözetiminde",
        "kullanimSaati": "Gün saati yoktur; yalnızca hastanede, resüsitasyon donanımı varken ihtiyaç anında uygulanır",
        "enSikYanEtkiler": [
          "Sedasyon / uzamış uyku hali",
          "Solunum depresyonu"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "ritalin-metilfenidat",
      "ticariAd": "Ritalin / Ritalin LA",
      "etkenMadde": "Metilfenidat (Metilfenidat hidroklorür)",
      "etkenMaddeId": "metilfenidat",
      "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
      "receteTuru": "Kırmızı reçete (Özel kontrole tabi stimülan)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Concerta",
          "firma": "Johnson & Johnson",
          "kayitId": "concerta-metilfenidat"
        },
        {
          "ad": "Medikinet Retard",
          "firma": "Assos İlaç",
          "kayitId": "medikinet-metilfenidat"
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Merkezi Sinir Sistemi Stimülanları (Psikostimülanlar)",
      "atcKodu": {
        "kod": "N06BA04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06B — Psikostimülanlar ve Nootropikler",
          "N06BA — Santral Etkili Sempatomimetikler",
          "N06BA04 — Metilfenidat"
        ],
        "whoDdd": "30 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (10 mg) ve Modifiye Salımlı LA Kapsül (20, 30 mg)",
        "detay": "Anlık salımlı 10 mg tablet ve uzun etkili LA kapsül formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg Tablet",
            "bilesim": "10 mg metilfenidat HCl (kısa etkili)",
            "ambalaj": "30 tablet blister"
          },
          {
            "etiket": "Ritalin LA 20 / 30 mg Kapsül",
            "bilesim": "20 mg veya 30 mg metilfenidat HCl (modifiye salımlı)",
            "ambalaj": "30 kapsül şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (≥6 Yaş ve Yetişkin)",
            "kubBilgisi": "KÜB'de anlık salımlı (Ritalin) günde 1–2 kez düşük doz başlangıç; uzun etkili formlar (Concerta 18–54 mg, Medikinet Retard 5–40 mg/60 mg) sabah günde tek doz olarak kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)",
            "aciklama": "6 yaş ve üzeri çocuklar, ergenler ve formuna göre yetişkinlerde kapsamlı tedavi programının parçası.",
            "dogrulandi": true
          },
          {
            "ad": "Narkolepsi (Ritalin KÜB)",
            "aciklama": "Anlık salımlı formda gündüz aşırı uyuklama tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Ritalin / Ritalin LA KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik dopamin ve noradrenalin taşıyıcılarını (DAT/NET) bloke ederek prefrontal korteks ve striatumda katekolamin düzeylerini artırır.",
        "farmakokinetikNotlar": [
          "Ritalin anlık salımlı (~3–4 saat etki); Ritalin LA, Medikinet Retard ve Concerta (OROS) farklı salım profillerine sahip uzun etkili formlardır; birebir mg değişimi yapılmadan önce form özellikleri dikkate alınır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / Büyüme",
            "etkiler": "İştah azalması, kilo kaybı, karın ağrısı, bulantı"
          },
          {
            "sistem": "MSS / KVS",
            "etkiler": "Uykusuzluk, baş ağrısı, sinirlilik, taşikardi, hafif kan basıncı artışı, ağız kuruluğu"
          }
        ],
        "kaynak": "TİTCK Ritalin / Ritalin LA KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kötüye Kullanım, Bağımlılık ve Saptırma Riski (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Kırmızı reçeteye tabidir; ilaç saklanması ve kötüye kullanım açısından yakından izlenmelidir."
          },
          {
            "baslik": "Kardiyovasküler Riskler ve Ani Ölüm",
            "onem": "kritik",
            "aciklama": "Yapısal kalp hastalığı, kardiyomiyopati veya ciddi aritmi öyküsü tedavi öncesi mutlaka taranmalıdır."
          },
          {
            "baslik": "Çocuklarda Büyüme (Boy/Kilo) Baskılanması & Psikoz/Mani/Priapizm",
            "onem": "yuksek",
            "aciklama": "Uzun süreli kullanımda boy ve kilo persentilleri takip edilmeli; yeni halüsinasyon, mani veya tik kötüleşmesi izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Ritalin / Ritalin LA KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ağır hipertansif kriz riski (en az 14 gün ara)."
          },
          {
            "grup": "Vazopresörler, Antihipertansifler ve Risperidon/Antipsikotikler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Kan basıncı dalgalanması ve antipsikotikle doz değişiminde EPS riski."
          }
        ],
        "kaynak": "TİTCK Ritalin / Ritalin LA KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Belirgin anksiyete, ajitasyon veya psikotik belirtiler; Tourette sendromu / aile öyküsü (KÜB).",
          "Glokom, feokromositoma, hipertiroidizm.",
          "Ağır hipertansiyon, anjina, kardiyak aritmiler, yapısal kalp hastalığı.",
          "MAOİ'lerle eşzamanlı kullanım ve son 14 gün."
        ],
        "kaynak": "TİTCK Ritalin / Ritalin LA KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması ve Yemek İlişkisi",
            "detay": "Concerta yemekten bağımsız sabah bütün yutulur (boş kabuk dışkıda görülebilir); Medikinet Retard kahvaltı ile veya hemen sonrasında alınmalıdır (aç karnına salım hızlanır)."
          },
          {
            "baslik": "Büyüme Eğrisi ve Kardiyak Tarama",
            "detay": "Çocuklarda her vizitte boy, kilo, nabız ve tansiyon ölçülerek büyüme eğrisine işlenir."
          }
        ],
        "kaynak": "TİTCK Ritalin / Ritalin LA KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Boy, Kilo, Nabız ve Kan Basıncı",
            "zamanlama": "Başlangıçta, her doz artışında ve en az 6 ayda bir (kiloda 3 ayda bir)",
            "dikkatEdilecekler": "Büyüme eğrisinden sapma, taşikardi, hipertansiyon."
          },
          {
            "parametre": "Psikiyatrik Belirtiler ve Uyku/İştah",
            "zamanlama": "Her kontrolde",
            "dikkatEdilecekler": "Tikler, agresyon, psikotik belirtiler, akşam rebound irritabilitesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Ritalin / Ritalin LA — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06BA04 (Methylphenidate)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
            "dogrulamaNotu": "ATC kodu (N06BA04) ve WHO DDD bilgisi (30 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Methylphenidate Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=methylphenidate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Methylphenidate Cardiovascular, Growth and Abuse Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=methylphenidate%20ADHD%20growth%20blood%20pressure%20heart%20rate%20abuse%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "60 mg/gün",
        "cocukMaksDoz": "6 yaş üstü: 60 mg/gün",
        "kullanimSaati": "Ritalin 10 mg: sabah ve öğle (2–3 doz, son doz öğleden sonra erken); Ritalin LA: sabah tek doz",
        "enSikYanEtkiler": [
          "İştah azalması",
          "Uykusuzluk / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "concerta-metilfenidat",
      "ticariAd": "Concerta",
      "etkenMadde": "Metilfenidat (Metilfenidat hidroklorür)",
      "etkenMaddeId": "metilfenidat",
      "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
      "receteTuru": "Kırmızı reçete (Özel kontrole tabi stimülan)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Ritalin / Ritalin LA",
          "firma": "Novartis",
          "kayitId": "ritalin-metilfenidat"
        },
        {
          "ad": "Medikinet Retard",
          "firma": "Assos İlaç",
          "kayitId": "medikinet-metilfenidat"
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Merkezi Sinir Sistemi Stimülanları (Psikostimülanlar)",
      "atcKodu": {
        "kod": "N06BA04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06B — Psikostimülanlar ve Nootropikler",
          "N06BA — Santral Etkili Sempatomimetikler",
          "N06BA04 — Metilfenidat"
        ],
        "whoDdd": "30 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "OROS Kontrollü Salım Tableti (18, 27, 36, 54 mg)",
        "detay": "Ozmotik kontrollü salım sistemiyle ~12 saat etki sağlayan, kırılmadan/çiğnenmeden yutulan tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "18 / 27 / 36 / 54 mg Kontrollü Salım Tableti",
            "bilesim": "Belirtilen güçte metilfenidat HCl",
            "ambalaj": "30 tablet şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (≥6 Yaş ve Yetişkin)",
            "kubBilgisi": "KÜB'de anlık salımlı (Ritalin) günde 1–2 kez düşük doz başlangıç; uzun etkili formlar (Concerta 18–54 mg, Medikinet Retard 5–40 mg/60 mg) sabah günde tek doz olarak kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)",
            "aciklama": "6 yaş ve üzeri çocuklar, ergenler ve formuna göre yetişkinlerde kapsamlı tedavi programının parçası.",
            "dogrulandi": true
          },
          {
            "ad": "Narkolepsi (Ritalin KÜB)",
            "aciklama": "Anlık salımlı formda gündüz aşırı uyuklama tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Concerta KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik dopamin ve noradrenalin taşıyıcılarını (DAT/NET) bloke ederek prefrontal korteks ve striatumda katekolamin düzeylerini artırır.",
        "farmakokinetikNotlar": [
          "Ritalin anlık salımlı (~3–4 saat etki); Ritalin LA, Medikinet Retard ve Concerta (OROS) farklı salım profillerine sahip uzun etkili formlardır; birebir mg değişimi yapılmadan önce form özellikleri dikkate alınır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / Büyüme",
            "etkiler": "İştah azalması, kilo kaybı, karın ağrısı, bulantı"
          },
          {
            "sistem": "MSS / KVS",
            "etkiler": "Uykusuzluk, baş ağrısı, sinirlilik, taşikardi, hafif kan basıncı artışı, ağız kuruluğu"
          }
        ],
        "kaynak": "TİTCK Concerta KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kötüye Kullanım, Bağımlılık ve Saptırma Riski (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Kırmızı reçeteye tabidir; ilaç saklanması ve kötüye kullanım açısından yakından izlenmelidir."
          },
          {
            "baslik": "Kardiyovasküler Riskler ve Ani Ölüm",
            "onem": "kritik",
            "aciklama": "Yapısal kalp hastalığı, kardiyomiyopati veya ciddi aritmi öyküsü tedavi öncesi mutlaka taranmalıdır."
          },
          {
            "baslik": "Çocuklarda Büyüme (Boy/Kilo) Baskılanması & Psikoz/Mani/Priapizm",
            "onem": "yuksek",
            "aciklama": "Uzun süreli kullanımda boy ve kilo persentilleri takip edilmeli; yeni halüsinasyon, mani veya tik kötüleşmesi izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Concerta KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ağır hipertansif kriz riski (en az 14 gün ara)."
          },
          {
            "grup": "Vazopresörler, Antihipertansifler ve Risperidon/Antipsikotikler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Kan basıncı dalgalanması ve antipsikotikle doz değişiminde EPS riski."
          }
        ],
        "kaynak": "TİTCK Concerta KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Belirgin anksiyete, ajitasyon veya psikotik belirtiler; Tourette sendromu / aile öyküsü (KÜB).",
          "Glokom, feokromositoma, hipertiroidizm.",
          "Ağır hipertansiyon, anjina, kardiyak aritmiler, yapısal kalp hastalığı.",
          "MAOİ'lerle eşzamanlı kullanım ve son 14 gün."
        ],
        "kaynak": "TİTCK Concerta KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması ve Yemek İlişkisi",
            "detay": "Concerta yemekten bağımsız sabah bütün yutulur (boş kabuk dışkıda görülebilir); Medikinet Retard kahvaltı ile veya hemen sonrasında alınmalıdır (aç karnına salım hızlanır)."
          },
          {
            "baslik": "Büyüme Eğrisi ve Kardiyak Tarama",
            "detay": "Çocuklarda her vizitte boy, kilo, nabız ve tansiyon ölçülerek büyüme eğrisine işlenir."
          }
        ],
        "kaynak": "TİTCK Concerta KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Boy, Kilo, Nabız ve Kan Basıncı",
            "zamanlama": "Başlangıçta, her doz artışında ve en az 6 ayda bir (kiloda 3 ayda bir)",
            "dikkatEdilecekler": "Büyüme eğrisinden sapma, taşikardi, hipertansiyon."
          },
          {
            "parametre": "Psikiyatrik Belirtiler ve Uyku/İştah",
            "zamanlama": "Her kontrolde",
            "dikkatEdilecekler": "Tikler, agresyon, psikotik belirtiler, akşam rebound irritabilitesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Concerta — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06BA04 (Methylphenidate)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
            "dogrulamaNotu": "ATC kodu (N06BA04) ve WHO DDD bilgisi (30 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Methylphenidate Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=methylphenidate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Methylphenidate Cardiovascular, Growth and Abuse Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=methylphenidate%20ADHD%20growth%20blood%20pressure%20heart%20rate%20abuse%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "72 mg/gün",
        "cocukMaksDoz": "6–12 yaş: 54 mg/gün; 13–17 yaş: 72 mg/gün (veya 2 mg/kg/gün); 6 yaş altı önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah; tablet bütün yutulur (ezilmez / çiğnenmez)",
        "enSikYanEtkiler": [
          "İştah azalması",
          "Uykusuzluk / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "medikinet-metilfenidat",
      "ticariAd": "Medikinet Retard",
      "etkenMadde": "Metilfenidat (Metilfenidat hidroklorür)",
      "etkenMaddeId": "metilfenidat",
      "ruhsatSahibi": "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
      "receteTuru": "Kırmızı reçete (Özel kontrole tabi stimülan)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Ritalin / Ritalin LA",
          "firma": "Novartis",
          "kayitId": "ritalin-metilfenidat"
        },
        {
          "ad": "Concerta",
          "firma": "Johnson & Johnson",
          "kayitId": "concerta-metilfenidat"
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Merkezi Sinir Sistemi Stimülanları (Psikostimülanlar)",
      "atcKodu": {
        "kod": "N06BA04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06B — Psikostimülanlar ve Nootropikler",
          "N06BA — Santral Etkili Sempatomimetikler",
          "N06BA04 — Metilfenidat"
        ],
        "whoDdd": "30 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Değiştirilmiş salımlı sert kapsül (5, 10, 20, 30, 40 mg)",
        "detay": "%50 hızlı + %50 yavaş salımlı pellet içeren, kahvaltıyla birlikte alınan (yutma güçlüğünde kapsül açılarak elma püresine serpilebilen) kapsüller.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 / 10 / 20 / 30 / 40 mg Retard Kapsül",
            "bilesim": "Belirtilen güçte metilfenidat HCl",
            "ambalaj": "30 kapsül blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (≥6 Yaş ve Yetişkin)",
            "kubBilgisi": "KÜB'de anlık salımlı (Ritalin) günde 1–2 kez düşük doz başlangıç; uzun etkili formlar (Concerta 18–54 mg, Medikinet Retard 5–40 mg/60 mg) sabah günde tek doz olarak kayıtlıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)",
            "aciklama": "6 yaş ve üzeri çocuklar, ergenler ve formuna göre yetişkinlerde kapsamlı tedavi programının parçası.",
            "dogrulandi": true
          },
          {
            "ad": "Narkolepsi (Ritalin KÜB)",
            "aciklama": "Anlık salımlı formda gündüz aşırı uyuklama tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Medikinet Retard KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik dopamin ve noradrenalin taşıyıcılarını (DAT/NET) bloke ederek prefrontal korteks ve striatumda katekolamin düzeylerini artırır.",
        "farmakokinetikNotlar": [
          "Ritalin anlık salımlı (~3–4 saat etki); Ritalin LA, Medikinet Retard ve Concerta (OROS) farklı salım profillerine sahip uzun etkili formlardır; birebir mg değişimi yapılmadan önce form özellikleri dikkate alınır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / Büyüme",
            "etkiler": "İştah azalması, kilo kaybı, karın ağrısı, bulantı"
          },
          {
            "sistem": "MSS / KVS",
            "etkiler": "Uykusuzluk, baş ağrısı, sinirlilik, taşikardi, hafif kan basıncı artışı, ağız kuruluğu"
          }
        ],
        "kaynak": "TİTCK Medikinet Retard KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Kötüye Kullanım, Bağımlılık ve Saptırma Riski (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Kırmızı reçeteye tabidir; ilaç saklanması ve kötüye kullanım açısından yakından izlenmelidir."
          },
          {
            "baslik": "Kardiyovasküler Riskler ve Ani Ölüm",
            "onem": "kritik",
            "aciklama": "Yapısal kalp hastalığı, kardiyomiyopati veya ciddi aritmi öyküsü tedavi öncesi mutlaka taranmalıdır."
          },
          {
            "baslik": "Çocuklarda Büyüme (Boy/Kilo) Baskılanması & Psikoz/Mani/Priapizm",
            "onem": "yuksek",
            "aciklama": "Uzun süreli kullanımda boy ve kilo persentilleri takip edilmeli; yeni halüsinasyon, mani veya tik kötüleşmesi izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Medikinet Retard KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ağır hipertansif kriz riski (en az 14 gün ara)."
          },
          {
            "grup": "Vazopresörler, Antihipertansifler ve Risperidon/Antipsikotikler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Kan basıncı dalgalanması ve antipsikotikle doz değişiminde EPS riski."
          }
        ],
        "kaynak": "TİTCK Medikinet Retard KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Belirgin anksiyete, ajitasyon veya psikotik belirtiler; Tourette sendromu / aile öyküsü (KÜB).",
          "Glokom, feokromositoma, hipertiroidizm.",
          "Ağır hipertansiyon, anjina, kardiyak aritmiler, yapısal kalp hastalığı.",
          "MAOİ'lerle eşzamanlı kullanım ve son 14 gün."
        ],
        "kaynak": "TİTCK Medikinet Retard KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulaması ve Yemek İlişkisi",
            "detay": "Concerta yemekten bağımsız sabah bütün yutulur (boş kabuk dışkıda görülebilir); Medikinet Retard kahvaltı ile veya hemen sonrasında alınmalıdır (aç karnına salım hızlanır)."
          },
          {
            "baslik": "Büyüme Eğrisi ve Kardiyak Tarama",
            "detay": "Çocuklarda her vizitte boy, kilo, nabız ve tansiyon ölçülerek büyüme eğrisine işlenir."
          }
        ],
        "kaynak": "TİTCK Medikinet Retard KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Boy, Kilo, Nabız ve Kan Basıncı",
            "zamanlama": "Başlangıçta, her doz artışında ve en az 6 ayda bir (kiloda 3 ayda bir)",
            "dikkatEdilecekler": "Büyüme eğrisinden sapma, taşikardi, hipertansiyon."
          },
          {
            "parametre": "Psikiyatrik Belirtiler ve Uyku/İştah",
            "zamanlama": "Her kontrolde",
            "dikkatEdilecekler": "Tikler, agresyon, psikotik belirtiler, akşam rebound irritabilitesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Medikinet Retard — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06BA04 (Methylphenidate)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA04",
            "dogrulamaNotu": "ATC kodu (N06BA04) ve WHO DDD bilgisi (30 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Methylphenidate Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=methylphenidate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Methylphenidate Cardiovascular, Growth and Abuse Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=methylphenidate%20ADHD%20growth%20blood%20pressure%20heart%20rate%20abuse%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "80 mg/gün",
        "cocukMaksDoz": "6 yaş üstü: 60 mg/gün",
        "kullanimSaati": "Günde 1 kez, sabah kahvaltıyla birlikte (içeriği yemeğe serpilerek alınabilir)",
        "enSikYanEtkiler": [
          "İştah azalması",
          "Uykusuzluk / baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "strattera-atomoksetin",
      "ticariAd": "Strattera",
      "etkenMadde": "Atomoksetin (Atomoksetin hidroklorür)",
      "etkenMaddeId": "atomoksetin",
      "ruhsatSahibi": "Lilly İlaç Ticaret Limited Şirketi",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Atoksin",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Attex",
          "firma": "Abdi İbrahim",
          "kayitId": null
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Seçici Noradrenalin Geri Alım İnhibitörü (Non-Stimülan DEHB İlacı)",
      "atcKodu": {
        "kod": "N06BA09",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06B — Psikostimülanlar ve Nootropikler",
          "N06BA — Santral Etkili Sempatomimetikler",
          "N06BA09 — Atomoksetin"
        ],
        "whoDdd": "80 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA09",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Sert kapsül (10, 18, 25, 40, 60, 80, 100 mg) ve Oral çözelti (4 mg/ml)",
        "detay": "Geniş doz aralıklı sert kapsüller ve 4 mg/ml oral çözelti (normal reçete ile verilir).",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 / 18 / 25 / 40 / 60 / 80 / 100 mg Kapsül",
            "bilesim": "Belirtilen güce eşdeğer atomoksetin HCl",
            "ambalaj": "28 kapsül blister"
          },
          {
            "etiket": "4 mg/ml Oral Çözelti",
            "bilesim": "1 ml'de 4 mg atomoksetin",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "DEHB (≥6 Yaş Çocuklar ve Yetişkinler)",
            "kubBilgisi": "KÜB'de ≤70 kg çocuklarda kiloya göre (~0.5 mg/kg/gün başlangıç, hedef ~1.2 mg/kg/gün); >70 kg ve yetişkinlerde 40 mg/gün başlangıç, hedef 80–100 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB)",
            "aciklama": "Stimülan olmayan (bağımlılık riski taşımayan) 24 saat etkili DEHB tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Strattera KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Presinaptik noradrenalin taşıyıcısını (NET) seçici olarak inhibe ederek prefrontal kortekste noradrenalin ve dolaylı olarak dopamini artırır.",
        "farmakokinetikNotlar": [
          "Tam klinik etkinin görülmesi 4–6 hafta sürebilir.",
          "CYP2D6 üzerinden metabolize olur (fluoksetin/paroksetin ile düzeyi belirgin artar)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / KVS / MSS",
            "etkiler": "İştah azalması, karın ağrısı, bulantı, somnolans veya uykusuzluk, ağız kuruluğu, nabız ve tansiyon artışı"
          }
        ],
        "kaynak": "TİTCK Strattera KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Çocuk ve Ergenlerde İntihar Düşüncesi Riski (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Özellikle tedavinin ilk aylarında ve doz değişikliklerinde intihar düşüncesi, agresyon ve duygu durum değişimleri yakından izlenmelidir."
          },
          {
            "baslik": "Ağır Karaciğer Hasarı (Nadir Hepatotoksisite)",
            "onem": "kritik",
            "aciklama": "Sarılık, koyu idrar, kaşıntı veya transaminaz yüksekliği gelişirse ilaç derhal ve kalıcı olarak kesilmelidir."
          }
        ],
        "kaynak": "TİTCK Strattera KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "MAOİ'ler",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Ciddi hipertansiyon ve hipertermi riski (14 gün ara)."
          },
          {
            "grup": "Güçlü CYP2D6 İnhibitörleri (Fluoksetin, Paroksetin, Kinidin)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Atomoksetin maruziyetini birkaç kat artırır; KÜB uyarınca doz artışı yavaşlatılmalı/sınırlandırılmalıdır."
          }
        ],
        "kaynak": "TİTCK Strattera KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "MAOİ'lerle eşzamanlı kullanım.",
          "Dar açılı glokom.",
          "Feokromositoma, ciddi kardiyovasküler veya serebrovasküler bozukluklar."
        ],
        "kaynak": "TİTCK Strattera KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Kapsül Açılmamalı (Oküler İritasyon Riski)",
            "detay": "Kapsül içeriği gözü tahriş edebileceğinden kapsüller açılmamalı, bütün yutulmalıdır; yutamayanlarda oral çözelti tercih edilir."
          },
          {
            "baslik": "Gecikmeli Etki Bilgilendirmesi",
            "detay": "Tam etkinin 4–6 haftada ortaya çıkacağı aileye ve hastaya anlatılır."
          }
        ],
        "kaynak": "TİTCK Strattera KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "İntihar Düşüncesi / Davranış, Nabız, KB, Boy/Kilo ve Sarılık Belirtileri",
            "zamanlama": "İlk aylarda sık ve her kontrolde",
            "dikkatEdilecekler": "Düşmanlık, intihar düşüncesi, koyu idrar, sağ üst kadran ağrısı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Strattera — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lilly İlaç Ticaret Limited Şirketi)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06BA09 (Atomoxetine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA09",
            "dogrulamaNotu": "ATC kodu (N06BA09) ve WHO DDD bilgisi (80 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Atomoxetine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=atomoxetine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Atomoxetine Suicidality Warning, Hepatotoxicity and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=atomoxetine%20suicidal%20ideation%20hepatotoxicity%20cardiovascular%20monitoring%20ADHD",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "100 mg/gün",
        "cocukMaksDoz": "6 yaş üstü: 70 kg altı 1.4 mg/kg/gün (en çok 100 mg); 70 kg üstü 100 mg/gün",
        "kullanimSaati": "Günde 1 kez sabah veya sabah + akşamüstü 2 doz; yemekle veya yemeksiz",
        "enSikYanEtkiler": [
          "İştah azalması",
          "Bulantı / uyku hali"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "guago-guanfasin",
      "ticariAd": "Guago",
      "etkenMadde": "Guanfasin (Guanfasin hidroklorür)",
      "etkenMaddeId": "guanfasin",
      "ruhsatSahibi": "Farma-Tek İlaç San. ve Tic. A.Ş.",
      "receteTuru": "Kısıtlanmış beyaz reçete (Uzman hekim / sağlık kurulu raporu)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Arislow ER",
          "firma": "Ali Raif İlaç",
          "kayitId": "arislow-guanfasin"
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Selektif Alfa-2A Adrenerjik Reseptör Agonisti (Non-Stimülan)",
      "atcKodu": {
        "kod": "C02AC02",
        "hiyerarsi": [
          "C — Kardiyovasküler Sistem",
          "C02 — Antihipertansifler",
          "C02A — Santral Etkili Antiadrenerjikler",
          "C02AC — İmidazolin Reseptör Agonistleri",
          "C02AC02 — Guanfasin"
        ],
        "whoDdd": "3 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=C02AC02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı tablet (1 mg, 3 mg vb. dozlar)",
        "detay": "DEHB tedavisinde kullanılan uzatılmış salımlı guanfasin tabletleri.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "1 mg / 3 mg Uzatılmış Salımlı Tablet (diğer dozlar KÜB'ten teyit edilmeli)",
            "bilesim": "Guanfasin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "DEHB (6–17 Yaş Çocuk ve Ergenler)",
            "kubBilgisi": "KÜB'de günde 1 kez 1 mg başlangıç; haftalık 1 mg artışla kiloya göre 1–7 mg/gün idame; keserken kademeli azaltılmalıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (6–17 Yaş)",
            "aciklama": "Stimülanların uygun olmadığı, tolere edilemediği veya etkisiz kaldığı çocuk ve ergenlerde.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Guago KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Prefrontal korteksteki postsinaptik alfa-2A adrenerjik reseptörleri seçici olarak uyararak dikkat, çalışma belleği ve dürtü kontrolünü güçlendirir; santral sempatik çıkışı azaltır.",
        "farmakokinetikNotlar": [
          "Yüksek yağlı yemekle birlikte alınırsa Cmax belirgin artar (uzatılmış salım bozulabilir; yüksek yağlı öğünle alınmamalıdır)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "KVS / MSS",
            "etkiler": "Somnolans, yorgunluk, hipotansiyon, bradikardi, baş ağrısı, karın ağrısı"
          }
        ],
        "kaynak": "TİTCK Guago KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Hipotansiyon, Bradikardi ve Senkop",
            "onem": "kritik",
            "aciklama": "Özellikle başlangıçta ve doz artışlarında nabız ve kan basıncı düşüşü gelişebilir."
          },
          {
            "baslik": "Ani Kesilmede Rebound Hipertansiyon",
            "onem": "yuksek",
            "aciklama": "Tedavi aniden kesilirse kan basıncı ve kalp hızında tehlikeli sıçrama görülebilir; kademeli azaltılmalıdır."
          }
        ],
        "kaynak": "TİTCK Guago KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri/İndükleyicileri & Valproat / Antihipertansifler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Guanfasin düzeyinde değişiklik (doz ayarı gerekir) ve aditif hipotansiyon/sedasyon."
          }
        ],
        "kaynak": "TİTCK Guago KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Guanfasine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Guago KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Bütün Yutma ve Yüksek Yağlı Öğün Uyarısı",
            "detay": "Uzatılmış salımlı tablet ezilmemeli/çiğnenmemeli; yüksek yağlı yemeklerle birlikte verilmemelidir."
          },
          {
            "baslik": "Aniden Bırakmama Eğitimi",
            "detay": "Rebound hipertansiyonu önlemek için ilacın atlanmaması ve hekim planıyla azaltılarak kesilmesi aileye öğretilir."
          }
        ],
        "kaynak": "TİTCK Guago KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı, Nabız ve Sedasyon",
            "zamanlama": "Başlangıçta, her doz artışında haftalık ve idamede 3 ayda bir",
            "dikkatEdilecekler": "Bradikardi, ortostatik hipotansiyon, senkop."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Guago — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Farma-Tek İlaç San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: C02AC02 (Guanfacine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=C02AC02",
            "dogrulamaNotu": "ATC kodu (C02AC02) ve WHO DDD bilgisi (3 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Guanfacine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=guanfacine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Guanfacine ER Hemodynamic Safety and Tapering Requirements",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=guanfacine%20extended%20release%20ADHD%20hypotension%20bradycardia%20rebound%20hypertension",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Guago'nun tüm ruhsatlı mg doz seçenekleri (2 mg / 4 mg bulunurluğu) TİTCK KÜB üzerinden teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "TİTCK KÜB/KT'de yetişkin endikasyonu yok (6–17 yaş için ruhsatlı)",
        "cocukMaksDoz": "6–17 yaş: kiloya göre en çok 7 mg/gün",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); ezilmez / çiğnenmez, yağlı yemekle alınmaz",
        "enSikYanEtkiler": [
          "Uyku hali / yorgunluk",
          "Baş ağrısı / karın ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "arislow-guanfasin",
      "ticariAd": "Arislow ER",
      "etkenMadde": "Guanfasin (Guanfasin hidroklorür)",
      "etkenMaddeId": "guanfasin",
      "ruhsatSahibi": "Ali Raif İlaç San. A.Ş.",
      "receteTuru": "Kısıtlanmış beyaz reçete (Uzman hekim / sağlık kurulu raporu)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Guago",
          "firma": "Farma-Tek İlaç",
          "kayitId": "guago-guanfasin"
        }
      ],
      "kategoriId": "dehb-ilaclari",
      "farmakolojikGrup": "DEHB İlaçları",
      "altIlacGrubu": "Selektif Alfa-2A Adrenerjik Reseptör Agonisti (Non-Stimülan)",
      "atcKodu": {
        "kod": "C02AC02",
        "hiyerarsi": [
          "C — Kardiyovasküler Sistem",
          "C02 — Antihipertansifler",
          "C02A — Santral Etkili Antiadrenerjikler",
          "C02AC — İmidazolin Reseptör Agonistleri",
          "C02AC02 — Guanfasin"
        ],
        "whoDdd": "3 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=C02AC02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı tablet (1, 2, 3 mg vb. dozlar)",
        "detay": "Eşdeğer uzatılmış salımlı guanfasin tablet formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "1 / 2 / 3 mg ER Tablet (4 mg bulunurluğu teyit edilmeli)",
            "bilesim": "Guanfasin HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "DEHB (6–17 Yaş Çocuk ve Ergenler)",
            "kubBilgisi": "KÜB'de günde 1 kez 1 mg başlangıç; haftalık 1 mg artışla kiloya göre 1–7 mg/gün idame; keserken kademeli azaltılmalıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Dikkat Eksikliği ve Hiperaktivite Bozukluğu (6–17 Yaş)",
            "aciklama": "Stimülanların uygun olmadığı, tolere edilemediği veya etkisiz kaldığı çocuk ve ergenlerde.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Arislow ER KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Prefrontal korteksteki postsinaptik alfa-2A adrenerjik reseptörleri seçici olarak uyararak dikkat, çalışma belleği ve dürtü kontrolünü güçlendirir; santral sempatik çıkışı azaltır.",
        "farmakokinetikNotlar": [
          "Yüksek yağlı yemekle birlikte alınırsa Cmax belirgin artar (uzatılmış salım bozulabilir; yüksek yağlı öğünle alınmamalıdır)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "KVS / MSS",
            "etkiler": "Somnolans, yorgunluk, hipotansiyon, bradikardi, baş ağrısı, karın ağrısı"
          }
        ],
        "kaynak": "TİTCK Arislow ER KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Hipotansiyon, Bradikardi ve Senkop",
            "onem": "kritik",
            "aciklama": "Özellikle başlangıçta ve doz artışlarında nabız ve kan basıncı düşüşü gelişebilir."
          },
          {
            "baslik": "Ani Kesilmede Rebound Hipertansiyon",
            "onem": "yuksek",
            "aciklama": "Tedavi aniden kesilirse kan basıncı ve kalp hızında tehlikeli sıçrama görülebilir; kademeli azaltılmalıdır."
          }
        ],
        "kaynak": "TİTCK Arislow ER KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP3A4 İnhibitörleri/İndükleyicileri & Valproat / Antihipertansifler",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Guanfasin düzeyinde değişiklik (doz ayarı gerekir) ve aditif hipotansiyon/sedasyon."
          }
        ],
        "kaynak": "TİTCK Arislow ER KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Guanfasine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Arislow ER KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Bütün Yutma ve Yüksek Yağlı Öğün Uyarısı",
            "detay": "Uzatılmış salımlı tablet ezilmemeli/çiğnenmemeli; yüksek yağlı yemeklerle birlikte verilmemelidir."
          },
          {
            "baslik": "Aniden Bırakmama Eğitimi",
            "detay": "Rebound hipertansiyonu önlemek için ilacın atlanmaması ve hekim planıyla azaltılarak kesilmesi aileye öğretilir."
          }
        ],
        "kaynak": "TİTCK Arislow ER KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Kan Basıncı, Nabız ve Sedasyon",
            "zamanlama": "Başlangıçta, her doz artışında haftalık ve idamede 3 ayda bir",
            "dikkatEdilecekler": "Bradikardi, ortostatik hipotansiyon, senkop."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Arislow ER — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Ali Raif İlaç San. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: C02AC02 (Guanfacine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=C02AC02",
            "dogrulamaNotu": "ATC kodu (C02AC02) ve WHO DDD bilgisi (3 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Guanfacine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=guanfacine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Guanfacine ER Hemodynamic Safety and Tapering Requirements",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=guanfacine%20extended%20release%20ADHD%20hypotension%20bradycardia%20rebound%20hypertension",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "TİTCK KÜB/KT'de yetişkin endikasyonu yok (6–17 yaş için ruhsatlı)",
        "cocukMaksDoz": "6–17 yaş: kiloya göre en çok 7 mg/gün",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte (sabah veya akşam); ezilmez / çiğnenmez, yağlı yemekle alınmaz",
        "enSikYanEtkiler": [
          "Uyku hali / yorgunluk",
          "Baş ağrısı / karın ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "aricept-donepezil",
      "ticariAd": "Aricept",
      "etkenMadde": "Donepezil (Donepezil hidroklorür)",
      "etkenMaddeId": "donepezil",
      "ruhsatSahibi": "Pfizer PFE İlaçları A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Doenza",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Alzil",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Demans İlaçları — Asetilkolinesteraz İnhibitörü",
      "atcKodu": {
        "kod": "N06DA02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06D — Antidemans İlaçlar",
          "N06DA — Antikolinesterazlar",
          "N06DA02 — Donepezil"
        ],
        "whoDdd": "7.5 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (5 mg ve 10 mg)",
        "detay": "5 mg ve 10 mg donepezil HCl içeren film tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "5 mg / 10 mg Film Tablet",
            "bilesim": "5 mg veya 10 mg donepezil HCl",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Hafif-Orta-Şiddetli Alzheimer Demansı (Yetişkin)",
            "kubBilgisi": "KÜB'de yatmadan önce günde 1 kez 5 mg başlangıç; 4–6 hafta sonra günde 1 kez 10 mg."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Alzheimer Tipi Demans",
            "aciklama": "Hafif, orta ve şiddetli evre semptomatik tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Aricept KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Santral sinir sisteminde asetilkolinesteraz enzimini geri dönüşümlü inhibe ederek kolinerjik nörotransmisyonu artırır.",
        "farmakokinetikNotlar": [
          "Yarılanma ömrü ~70 saattir; gece yatmadan önce uygulanır (kabus yaparsa hekimle sabah uygulaması değerlendirilir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı, ishal, iştahsızlık, kilo kaybı, kas krampları, uykusuzluk veya canlı rüyalar"
          }
        ],
        "kaynak": "TİTCK Aricept KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Bradikardi, AV Blok ve Senkop (Vagotonik Etki)",
            "onem": "kritik",
            "aciklama": "Hasta sinüs sendromu veya iletim kusuru olan yaşlılarda bradikardi ve düşme/senkopa yol açabilir."
          },
          {
            "baslik": "Peptik Ülser ve GİS Kanaması",
            "onem": "yuksek",
            "aciklama": "Mide asit sekresyonunu artırır; NSAİİ kullananlarda kanama riski yükselir."
          }
        ],
        "kaynak": "TİTCK Aricept KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Antikolinerjikler & Beta-Blokerler / Digoksin / NSAİİ'ler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Antikolinerjikler etkinliği antagonize eder; beta-blokerlerle bradikardi artar; NSAİİ'lerle GİS kanaması."
          }
        ],
        "kaynak": "TİTCK Aricept KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Donepezile veya piperidin türevlerine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Aricept KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Nabız, Kilo ve Gece Uygulaması",
            "detay": "Her vizitte nabız ve kilo ölçülür; aileye bradikardi/bayılma ve siyah dışkı (melena) belirtileri öğretilir."
          }
        ],
        "kaynak": "TİTCK Aricept KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Nabız, Kilo, GİS Kanama Bulguları ve Bilişsel Durum",
            "zamanlama": "Başlangıçta ve her kontrolde",
            "dikkatEdilecekler": "Nabız <50–55/dk, senkop, melena, belirgin kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Aricept — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Pfizer PFE İlaçları A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06DA02 (Donepezil)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA02",
            "dogrulamaNotu": "ATC kodu (N06DA02) ve WHO DDD bilgisi (7.5 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Donepezil Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=donepezil",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Donepezil Vagotonic Cardiac Effects and Nursing Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=donepezil%20bradycardia%20syncope%20GI%20bleeding%20nursing%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "10 mg/gün",
        "cocukMaksDoz": "Önerilmez (çocuklarda kullanımı yoktur)",
        "kullanimSaati": "Günde 1 kez, akşam yatmadan önce (uykusuzluk / canlı rüya varsa sabah)",
        "enSikYanEtkiler": [
          "Bulantı",
          "İshal"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "exelon-rivastigmin",
      "ticariAd": "Exelon",
      "etkenMadde": "Rivastigmin",
      "etkenMaddeId": "rivastigmin",
      "ruhsatSahibi": "Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Demans İlaçları — Asetil/Bütirilkolinesteraz İnhibitörü",
      "atcKodu": {
        "kod": "N06DA03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06D — Antidemans İlaçlar",
          "N06DA — Antikolinesterazlar",
          "N06DA03 — Rivastigmin"
        ],
        "whoDdd": "9 mg (Oral), 9.5 mg/24 saat (Transdermal flaster)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Kapsül (1.5–6 mg), Transdermal Flaster (4.6, 9.5, 13.3 mg/24 sa) ve Oral Solüsyon",
        "detay": "Oral kapsül, oral solüsyon ve 24 saatlik transdermal flaster formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "4.6 / 9.5 / 13.3 mg/24 saat Transdermal Flaster",
            "bilesim": "24 saatte salınan rivastigmin",
            "ambalaj": "30 flaster"
          },
          {
            "etiket": "1.5 / 3 / 4.5 / 6 mg Kapsül & Oral Solüsyon",
            "bilesim": "Rivastigmin hidrojen tartrat",
            "ambalaj": "Blister / Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Alzheimer ve Parkinson Demansı",
            "kubBilgisi": "KÜB'de oral günde 2 kez 1.5 mg başlangıç (maks. 12 mg/gün); transdermal flaster günde 1 kez 4.6 mg/24 saat başlangıç, idame 9.5 mg/24 saat (gerektiğinde 13.3 mg/24 saat)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Alzheimer Demansı ve Parkinson Hastalığına Bağlı Demans",
            "aciklama": "Hafif-orta (ve flaster formda şiddetli) demans tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Exelon KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Hem asetilkolinesteraz hem bütirilkolinesterazı psödo-geri dönüşümsüz olarak inhibe eder.",
        "farmakokinetikNotlar": [
          "Transdermal flaster GİS yan etkilerini (bulantı/kusma) oral forma göre belirgin azaltır; ancak eski flaster çıkarılmadan yenisinin yapıştırılması doz aşımına yol açar."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / Lokal",
            "etkiler": "Bulantı, kusma, iştahsızlık, kilo kaybı, baş dönmesi, flaster yerinde eritem"
          }
        ],
        "kaynak": "TİTCK Exelon KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Çoklu Flaster Uygulamasına Bağlı Doz Aşımı Hatası",
            "onem": "kritik",
            "aciklama": "Eski bant çıkarılmadan ikinci bant yapıştırılırsa ağır kolinerjik kriz (kusma, bradikardi, solunum depresyonu) gelişebilir."
          },
          {
            "baslik": "Şiddetli Kusmaya Bağlı Dehidratasyon / Özofagus Rüptürü (Nadir) & Bradikardi",
            "onem": "yuksek",
            "aciklama": "3 günden uzun ara verilirse en düşük doza dönülmelidir."
          }
        ],
        "kaynak": "TİTCK Exelon KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Antikolinerjikler ve Beta-Blokerler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Etki antagonizması ve bradikardi artışı."
          }
        ],
        "kaynak": "TİTCK Exelon KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Rivastigmine, diğer karbamat türevlerine aşırı duyarlılık.",
          "Önceki flaster kullanımında alerjik kontakt dermatit öyküsü."
        ],
        "kaynak": "TİTCK Exelon KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Transdermal Flaster Protokolü (Kritik)",
            "detay": "Her gün aynı saatte ÖNCE eski flaster çıkarılır, ardından yeni flaster temiz/kuru/kılsız sırt-üst kol-göğüs derisine yapıştırılır; aynı bölgeye 14 gün içinde tekrar yapıştırılmaz; üzerine tarih yazılır."
          }
        ],
        "kaynak": "TİTCK Exelon KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Uygulanan Flaster Sayısı, Kilo, GİS ve Nabız",
            "zamanlama": "Günlük bakıcı kontrolü ve her vizitte",
            "dikkatEdilecekler": "Çift bant varlığı, >3 gün ara sonrası titrasyon, kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Exelon — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Novartis Sağlık, Gıda ve Tarım Ürünleri San. ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06DA03 (Rivastigmine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA03",
            "dogrulamaNotu": "ATC kodu (N06DA03) ve WHO DDD bilgisi (9 mg (Oral), 9.5 mg/24 saat (Transdermal flaster)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Rivastigmine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=rivastigmine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Rivastigmine Transdermal Safety and Medication Error Prevention",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=rivastigmine%20transdermal%20patch%20medication%20error%20nursing%20GI%20weight%20loss",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 12 mg/gün; transdermal flaster 13.3 mg/24 saat",
        "cocukMaksDoz": "Önerilmez",
        "kullanimSaati": "Kapsül: sabah ve akşam yemekle 2 doz; flaster: günde 1 kez aynı saatte değiştirilir",
        "enSikYanEtkiler": [
          "Bulantı",
          "Kusma"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "reminyl-galantamin",
      "ticariAd": "Reminyl",
      "etkenMadde": "Galantamin (Galantamin hidrobromür)",
      "etkenMaddeId": "galantamin",
      "ruhsatSahibi": "Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": "TİTCK ruhsatlı olmakla birlikte bazı dozlarda dönemsel tedarik/bulunabilirlik dalgalanmaları bildirilmektedir.",
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Demans İlaçları — Kolinesteraz İnhibitörü ve Nikotinik Modülatör",
      "atcKodu": {
        "kod": "N06DA04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06D — Antidemans İlaçlar",
          "N06DA — Antikolinesterazlar",
          "N06DA04 — Galantamin"
        ],
        "whoDdd": "16 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Uzatılmış salımlı kapsül (8, 16, 24 mg)",
        "detay": "Günde tek doz uzatılmış salımlı kapsül formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "8 / 16 / 24 mg Uzatılmış Salımlı Kapsül",
            "bilesim": "Belirtilen güce eşdeğer galantamin HBr",
            "ambalaj": "28 kapsül blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Hafif-Orta Şiddette Alzheimer Demansı",
            "kubBilgisi": "KÜB'de günde 1 kez 8 mg uzatılmış salımlı kapsül ile 4 hafta başlangıç; idame 16–24 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Hafif ve Orta Şiddette Alzheimer Tipi Demans",
            "aciklama": "Bilişsel belirtilerin semptomatik tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Reminyl KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Geri dönüşümlü asetilkolinesteraz inhibitörüdür ve aynı zamanda presinaptik nikotinik reseptörleri allosterik olarak modüle eder.",
        "farmakokinetikNotlar": [
          "CYP2D6 ve CYP3A4 üzerinden metabolize olur; böbrek/karaciğer yetmezliğinde doz sınırı gerekir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı, kusma, ishal, iştahsızlık, kilo kaybı, baş dönmesi, bradikardi"
          }
        ],
        "kaynak": "TİTCK Reminyl KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Bradikardi / Senkop ve Ciddi Deri Reaksiyonları (SJS/AGEP)",
            "onem": "yuksek",
            "aciklama": "Döküntü görülürse kesilmelidir; kolinerjik vagotonik riskler geçerlidir."
          }
        ],
        "kaynak": "TİTCK Reminyl KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Güçlü CYP2D6/3A4 İnhibitörleri, Antikolinerjikler ve Beta-Blokerler",
            "siddet": "Orta-Yüksek",
            "mekanizmaVeEtki": "Düzey artışı ve bradikardi riski."
          }
        ],
        "kaynak": "TİTCK Reminyl KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ağır karaciğer veya ağır böbrek yetmezliği.",
          "Galantamine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Reminyl KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Kahvaltıyla Uygulama ve Sıvı Desteği",
            "detay": "GİS toleransı için sabah yemekle birlikte ve yeterli sıvı ile uygulanır."
          }
        ],
        "kaynak": "TİTCK Reminyl KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Nabız, Kilo, Döküntü ve GİS Toleransı",
            "zamanlama": "Titrasyonda aylık",
            "dikkatEdilecekler": "Bradikardi, senkop, kilo kaybı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Reminyl — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Johnson and Johnson Sıhhi Malzeme San. ve Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06DA04 (Galantamine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DA04",
            "dogrulamaNotu": "ATC kodu (N06DA04) ve WHO DDD bilgisi (16 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Galantamine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=galantamine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Galantamine Dual Mechanism, Cardiac and Skin Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=galantamine%20Alzheimer%20bradycardia%20SJS%20Stevens-Johnson%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "Reminyl'in güncel eczane depo bulunurluğu TİTCK/İTS üzerinden teyit edilmelidir.",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "24 mg/gün (uzatılmış salımlı)",
        "cocukMaksDoz": "Önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah kahvaltıyla birlikte; kapsül bütün yutulur",
        "enSikYanEtkiler": [
          "Bulantı",
          "Kusma / ishal"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "ebixa-memantin",
      "ticariAd": "Ebixa",
      "etkenMadde": "Memantin (Memantin hidroklorür)",
      "etkenMaddeId": "memantin",
      "ruhsatSahibi": "Lundbeck İlaç Tic. Ltd. Şti.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Memaxa",
          "firma": "ilgili jenerik",
          "kayitId": null
        },
        {
          "ad": "Melanda",
          "firma": "ilgili jenerik",
          "kayitId": null
        }
      ],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Demans İlaçları — NMDA Glutamat Reseptör Antagonisti",
      "atcKodu": {
        "kod": "N06DX01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06D — Antidemans İlaçlar",
          "N06DX — Diğer Antidemans İlaçlar",
          "N06DX01 — Memantin"
        ],
        "whoDdd": "20 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DX01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (10, 20 mg) ve Oral damla çözeltisi (10 mg/g)",
        "detay": "10 mg, 20 mg film kaplı tablet ve 10 mg/g oral damla.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "10 mg / 20 mg Film Tablet",
            "bilesim": "10 mg veya 20 mg memantin HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "10 mg/g Oral Damla",
            "bilesim": "Damla başına 0.5 mg memantin HCl",
            "ambalaj": "Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Orta ve Şiddetli Alzheimer Hastalığı",
            "kubBilgisi": "KÜB'de haftalık 5 mg artışlarla (1. hafta 5 mg → 4. hafta 20 mg/gün) titre edilir; orta-ağır böbrek yetmezliğinde maks. 10 mg/gün."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Orta ve Şiddetli Alzheimer Hastalığı",
            "aciklama": "Monoterapi veya donepezil gibi kolinesteraz inhibitörlerine ek tedavi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Ebixa KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Düşük-orta afiniteli, voltaja bağımlı, yarışmasız NMDA reseptör antagonisti olup patolojik glutamat eksitotoksisitesini azaltır.",
        "farmakokinetikNotlar": [
          "Büyük oranda böbreklerden değişmeden atılır; idrar pH'sını alkaliye çeviren durumlar klirensi belirgin azaltabilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / Genel",
            "etkiler": "Baş dönmesi, baş ağrısı, kabızlık, somnolans, hipertansiyon"
          }
        ],
        "kaynak": "TİTCK Ebixa KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Böbrek Yetmezliğinde Birikim ve İdrar pH Etkileşimi",
            "onem": "orta",
            "aciklama": "Alkali idrar (karbonik anhidraz inhibitörleri, şiddetli İYE, katı vejetaryen diyet) memantin düzeyini artırabilir."
          }
        ],
        "kaynak": "TİTCK Ebixa KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Amantadin, Ketamin, Dekstrometorfan & Karbonik Anhidraz İnhibitörleri",
            "siddet": "Orta",
            "mekanizmaVeEtki": "NMDA blokajında artış (psikoz/konfüzyon) ve renal atılımda azalma."
          }
        ],
        "kaynak": "TİTCK Ebixa KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Memantine aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Ebixa KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Haftalık Titrasyon ve Damla Ölçümü",
            "detay": "5 mg'dan 20 mg'a 4 haftalık kademeli çıkışa uyulur; damla formunda pompa/damlalık talimatına göre ölçülür."
          }
        ],
        "kaynak": "TİTCK Ebixa KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Böbrek Fonksiyonu (CrCl) ve Konfüzyon/Ajitasyon",
            "zamanlama": "Başlangıçta ve vizitlerde",
            "dikkatEdilecekler": "Baş dönmesi, halüsinasyon, İYE varlığı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Ebixa — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Lundbeck İlaç Tic. Ltd. Şti.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06DX01 (Memantine)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06DX01",
            "dogrulamaNotu": "ATC kodu (N06DX01) ve WHO DDD bilgisi (20 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Memantine Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=memantine",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Memantine NMDA Antagonism and Renal Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=memantine%20Alzheimer%20renal%20clearance%20urine%20pH%20monitoring",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "20 mg/gün (orta-ağır böbrek yetmezliğinde 10 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, her gün aynı saatte; yemekten bağımsız",
        "enSikYanEtkiler": [
          "Baş dönmesi",
          "Baş ağrısı / kabızlık"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "suboxone-buprenorfin-nalokson",
      "ticariAd": "Suboxone",
      "etkenMadde": "Buprenorfin / Nalokson",
      "etkenMaddeId": "buprenorfin-nalokson",
      "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
      "receteTuru": "Kırmızı reçete / Özel AMATEM ve ruhsatlı merkez protokolü",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Opioid Bağımlılığı İdame Tedavisi (Parsiyel Agonist / Antagonist)",
      "atcKodu": {
        "kod": "N07BC51",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N07 — Diğer Sinir Sistemi İlaçları",
          "N07B — Bağımlılık Bozukluklarında Kullanılan İlaçlar",
          "N07BC — Opioid Bağımlılığında Kullanılan İlaçlar",
          "N07BC51 — Buprenorfin, kombinasyonlar"
        ],
        "whoDdd": "8 mg (Sublingual)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BC51",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Dilaltı tablet (2 mg/0.5 mg ve 8 mg/2 mg)",
        "detay": "2 mg buprenorfin / 0.5 mg nalokson ve 8 mg buprenorfin / 2 mg nalokson dilaltı tabletler.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 mg/0.5 mg & 8 mg/2 mg Dilaltı Tablet",
            "bilesim": "Buprenorfin HCl + Nalokson HCl",
            "ambalaj": "Blister ambalaj"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Opioid Bağımlılığı İdame Tedavisi (≥15/16 Yaş)",
            "kubBilgisi": "KÜB'de yalnızca hasta nesnel opioid yoksunluk belirtileri göstermeye başladıktan sonra dilaltı indüksiyon (tipik idame genellikle 8–16 mg/gün buprenorfin eşdeğeri; maks. 24 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Opioid Bağımlılığı İkame / İdame Tedavisi",
            "aciklama": "Tıbbi, sosyal ve psikolojik tedavi çerçevesi içinde opioid kullanım bozukluğu tedavisi.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Suboxone KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Buprenorfin yüksek afiniteli mü-opioid parsiyel agonistidir (aşermeyi ve yoksunluğu bastırır, tavan etki gösterir); nalokson ise dilaltı emilimi çok düşük olup kötüye kullanım amaçlı IV enjekte edilirse akut yoksunluk tetikler.",
        "farmakokinetikNotlar": [
          "Yutulursa biyoyararlanımı çok düşüktür; dil altında tamamen eritilmelidir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Genel / GİS / MSS",
            "etkiler": "Baş ağrısı, kabızlık, uykusuzluk, bulantı, terleme, yoksunluk belirtileri (erken verilirse)"
          }
        ],
        "kaynak": "TİTCK Suboxone KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Benzodiazepin/Alkolle Fatal Solunum Depresyonu (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Diğer SSS depresanlarıyla birlikte kullanımda ölümcül solunum durması riski."
          },
          {
            "baslik": "Hızlandırılmış Yoksunluk (Precipitated Withdrawal) ve Hepatotoksisite",
            "onem": "kritik",
            "aciklama": "Tam opioid agonistinden çok erken geçilirse şiddetli yoksunluk başlar; karaciğer enzimleri izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Suboxone KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Benzodiazepinler, Alkol, Opioidler ve CYP3A4 İnhibitörleri",
            "siddet": "Kritik",
            "mekanizmaVeEtki": "Solunum depresyonu ve buprenorfin düzey artışı."
          }
        ],
        "kaynak": "TİTCK Suboxone KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ağır solunum yetmezliği, ağır karaciğer yetmezliği, akut alkolizm veya deliryum tremens."
        ],
        "kaynak": "TİTCK Suboxone KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Dilaltı (Sublingual) Doğrudan Gözetimli Uygulama",
            "detay": "Tablet dil altında tamamen çözünene kadar (5–10 dk) çiğnenmemeli, yutulmamalı, su içilmemeli ve konuşulmamalıdır; öncesi ağız suyla nemlendirilebilir."
          },
          {
            "baslik": "COWS Yoksunluk Skoru Kontrolü",
            "detay": "İlk doz öncesi hastanın yeterli opioid yoksunluğunda olduğu COWS skoruyla doğrulanır."
          }
        ],
        "kaynak": "TİTCK Suboxone KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Solunum, Sedasyon, KCFT ve İdrar Toksikolojisi",
            "zamanlama": "İndüksiyonda saatlik; idamede düzenli",
            "dikkatEdilecekler": "Solunum depresyonu, ikincil madde kullanımı, ALT/AST yükselmesi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Suboxone — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Liba Laboratuarları A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N07BC51 (Buprenorphine and naloxone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BC51",
            "dogrulamaNotu": "ATC kodu (N07BC51) ve WHO DDD bilgisi (8 mg (Sublingual)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Buprenorphine and naloxone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=buprenorphine%20naloxone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Buprenorphine/Naloxone Induction, Safety and Nursing Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=buprenorphine%20naloxone%20precipitated%20withdrawal%20liver%20respiratory%20depression%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "24 mg/gün (buprenorfin eşdeğeri); tipik idame 8–16 mg/gün",
        "cocukMaksDoz": "15 yaş altında güvenlilik gösterilmemiştir, önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah dilaltına; tamamen erimesi beklenir (yutulmaz). İlk doz yoksunluk belirtileri başladıktan sonra",
        "enSikYanEtkiler": [
          "Baş ağrısı",
          "Kabızlık / bulantı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "nokrev-naltrekson",
      "ticariAd": "Nokrev",
      "etkenMadde": "Naltrekson (Naltrekson hidroklorür)",
      "etkenMaddeId": "naltrekson",
      "ruhsatSahibi": "Liba Laboratuarları A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Ethylex (güncel piyasa/ithal durumu TİTCK'ten teyit edilmeli)",
          "firma": "ilgili ruhsat",
          "kayitId": null
        }
      ],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Opioid Reseptör Antagonisti (Alkol / Opioid Bağımlılığı)",
      "atcKodu": {
        "kod": "N07BB04",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N07 — Diğer Sinir Sistemi İlaçları",
          "N07B — Bağımlılık Bozuklukları",
          "N07BB — Alkol Bağımlılığı İlaçları",
          "N07BB04 — Naltrekson"
        ],
        "whoDdd": "50 mg (Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB04",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Film kaplı tablet (50 mg)",
        "detay": "50 mg naltrekson HCl içeren film kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "50 mg Film Tablet",
            "bilesim": "50 mg naltrekson HCl",
            "ambalaj": "28 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Alkol ve Opioid Bağımlılığı (Yetişkin)",
            "kubBilgisi": "KÜB'de tipik oral doz günde 1 kez 50 mg'dır; başlamadan önce en az 7–10 gün opioid kullanılmamış olduğu doğrulanmalıdır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Alkol Bağımlılığı (Nüks Önleme / Aşermeyi Azaltma)",
            "aciklama": "Psikososyal destekle birlikte alkol tüketim isteğini azaltma.",
            "dogrulandi": true
          },
          {
            "ad": "Opioid Bağımlılığı (Detoksifikasyon Sonrası)",
            "aciklama": "Opioidlerden tamamen arındırılmış hastalarda nüks önleme.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Nokrev KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Saf mü-opioid reseptör antagonistidir; alkolün endojen opioid aracılı ödül etkisini ve eksojen opioidlerin etkilerini bloke eder.",
        "farmakokinetikNotlar": [
          "Bağımlılık yapmaz; hasta naltrekson alırken yüksek doz opioid alarak blokajı aşmaya çalışırsa ani ölümcül doz aşımı gelişebilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS / MSS",
            "etkiler": "Bulantı, baş ağrısı, baş dönmesi, anksiyete, uykusuzluk, eklem/kas ağrısı"
          }
        ],
        "kaynak": "TİTCK Nokrev KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Hızlandırılmış Opioid Yoksunluğu",
            "onem": "kritik",
            "aciklama": "Vücudunda opioid bulunan hastaya verilirse dakikalar içinde yoğun kusma, ishal, ajitasyon ve dolaşım kollapsı gelişir."
          },
          {
            "baslik": "Hepatotoksisite ve Yüksek Doz Opioid Overdoz Riski",
            "onem": "kritik",
            "aciklama": "Akut hepatit/karaciğer yetmezliğinde kontrendikedir; acil ağrı kontrolünde opioid analjeziklerin etkisiz kalacağı bilinmelidir."
          }
        ],
        "kaynak": "TİTCK Nokrev KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Opioid Analjezikler ve Öksürük/İshal İlaçları",
            "siddet": "Kontrendike",
            "mekanizmaVeEtki": "Etkisizlik veya akut yoksunluk krizi."
          }
        ],
        "kaynak": "TİTCK Nokrev KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Akut hepatit veya karaciğer yetmezliği.",
          "Mevcut opioid bağımlılığı, pozitif idrar opioid taraması veya akut opioid yoksunluğu."
        ],
        "kaynak": "TİTCK Nokrev KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Opioid Arınma Doğrulaması",
            "detay": "İlk doz öncesi 7–10 günlük opioid-serbest dönem, idrar taraması ve gerekirse nalokson provokasyon testi sonucu doğrulanır."
          },
          {
            "baslik": "Acil Durum Kartı",
            "detay": "Hastaya acil cerrahi/travma halinde naltrekson kullandığını belirten kart taşıması önerilir."
          }
        ],
        "kaynak": "TİTCK Nokrev KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "KCFT (ALT/AST), Depresyon/İntihar ve Opioid Kullanım Durumu",
            "zamanlama": "Başlangıçta ve periyodik",
            "dikkatEdilecekler": "Sarılık, disfori, gizli opioid kullanımı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Nokrev — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Liba Laboratuarları A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N07BB04 (Naltrexone)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB04",
            "dogrulamaNotu": "ATC kodu (N07BB04) ve WHO DDD bilgisi (50 mg (Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Naltrexone Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=naltrexone",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Naltrexone Opioid-Free Verification and Hepatic Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=naltrexone%20precipitated%20opioid%20withdrawal%20hepatotoxicity%20alcohol%20dependence",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "50 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah yemekle birlikte (bulantıyı azaltır)",
        "enSikYanEtkiler": [
          "Bulantı",
          "Baş ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "campral-akamprosat",
      "ticariAd": "Campral",
      "etkenMadde": "Akamprosat kalsiyum",
      "etkenMaddeId": "akamprosat",
      "ruhsatSahibi": "Merck İlaç Ecza ve Kimya Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Alkol Bağımlılığı İdame İlacı (Glutamat/GABA Modülatörü)",
      "atcKodu": {
        "kod": "N07BB03",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N07 — Diğer Sinir Sistemi İlaçları",
          "N07B — Bağımlılık Bozuklukları",
          "N07BB — Alkol Bağımlılığı İlaçları",
          "N07BB03 — Akamprosat"
        ],
        "whoDdd": "2000 mg (2 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB03",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Enterik kaplı tablet (333 mg)",
        "detay": "333 mg akamprosat kalsiyum içeren enterik kaplı tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "333 mg Enterik Kaplı Tablet",
            "bilesim": "333 mg akamprosat kalsiyum",
            "ambalaj": "84 / 168 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Alkol Bağımlılığında Abstinansın Sürdürülmesi (Yetişkin)",
            "kubBilgisi": "KÜB'de ≥60 kg yetişkinlerde genellikle günde 3 kez 2 tablet (666 mg x 3 = 1998 mg/gün); <60 kg'da daha düşük doz; orta böbrek yetmezliğinde azaltılır."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Alkol Bağımlılığında Alkolsüzlüğün (Abstinansın) Sürdürülmesi",
            "aciklama": "Detoksifikasyon sonrası psikoterapiye ek olarak nüks önleme.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Campral KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Kronik alkol kesilmesi sonrası gelişen aşırı glutamaterjik aktiviteyi (NMDA/mGluR5) modüle ederek uzamış yoksunluk belirtilerini ve aşermeyi azaltır.",
        "farmakokinetikNotlar": [
          "Karaciğerde metabolize OLMAZ ve değişmeden böbreklerden atılır (alkole bağlı karaciğer hastalığı olanlarda güvenle kullanılabilir; böbrek fonksiyonu önemlidir)."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "GİS",
            "etkiler": "İshal (en sık), bulantı, karın ağrısı, kaşıntı"
          }
        ],
        "kaynak": "TİTCK Campral KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Böbrek Yetmezliği Kontrendikasyonu ve Depresyon/İntihar İzlemi",
            "onem": "yuksek",
            "aciklama": "Ağır böbrek yetmezliğinde kontrendikedir; alkol bağımlılığı sürecinde depresyon ve intihar riski izlenmelidir."
          }
        ],
        "kaynak": "TİTCK Campral KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Alkolle Kimyasal Etkileşim Yok",
            "siddet": "Düşük",
            "mekanizmaVeEtki": "Disülfiramdaki gibi alkolle toksik reaksiyon oluşturmaz; naltrekson ile birlikte kullanılabilir."
          }
        ],
        "kaynak": "TİTCK Campral KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Böbrek yetmezliği (serum kreatinin >120 mikromol/L veya CrCl ≤30 ml/dk).",
          "Emzirme."
        ],
        "kaynak": "TİTCK Campral KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Enterik Tablet Bütünlüğü ve Öğünlerle Alım",
            "detay": "Tabletler kırılmadan yemeklerle birlikte alınır; relaps olsa bile tedavinin kesilmeden hekime danışılması önerilir."
          }
        ],
        "kaynak": "TİTCK Campral KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Böbrek Fonksiyonu, Diyare ve Abstinans/Ruhsal Durum",
            "zamanlama": "Başlangıçta ve düzenli vizitlerde",
            "dikkatEdilecekler": "CrCl düşüşü, inatçı ishal, depresif belirtiler."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Campral — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Merck İlaç Ecza ve Kimya Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N07BB03 (Acamprosate)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB03",
            "dogrulamaNotu": "ATC kodu (N07BB03) ve WHO DDD bilgisi (2000 mg (2 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Acamprosate Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=acamprosate",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Acamprosate Renal Clearance and Alcohol Abstinence Support",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=acamprosate%20alcohol%20abstinence%20renal%20dosing%20diarrhea",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "1998 mg/gün (60 kg ve üzeri); 60 kg altında 1332 mg/gün",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 3 doz (sabah-öğle-akşam), yemekle birlikte",
        "enSikYanEtkiler": [
          "İshal",
          "Bulantı / karın ağrısı"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "antabus-disulfiram",
      "ticariAd": "Antabus",
      "etkenMadde": "Disülfiram",
      "etkenMaddeId": "disulfiram",
      "ruhsatSahibi": "Nobel İlaç Sanayii ve Ticaret A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Alkol Bağımlılığı Caydırıcı Ajanı (ALDH İnhibitörü)",
      "atcKodu": {
        "kod": "N07BB01",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N07 — Diğer Sinir Sistemi İlaçları",
          "N07B — Bağımlılık Bozuklukları",
          "N07BB — Alkol Bağımlılığı İlaçları",
          "N07BB01 — Disülfiram"
        ],
        "whoDdd": "200 mg (0.2 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB01",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (500 mg)",
        "detay": "500 mg disülfiram içeren çentikli tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "500 mg Tablet",
            "bilesim": "500 mg disülfiram",
            "ambalaj": "Blister / Şişe"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Kronik Alkolizmde Caydırıcı Destek (Yetişkin)",
            "kubBilgisi": "KÜB'de son alkol alımından en az 12–24 saat sonra başlanır; genellikle 250–500 mg/gün başlangıç ve 125–250 mg/gün idame."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Kronik Alkol Bağımlılığı Tedavisinde Yardımcı",
            "aciklama": "Tam bilgilendirilmiş onam ve motivasyonu yüksek hastalarda caydırıcı ajan.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Antabus KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Aldehit dehidrogenaz (ALDH) enzimini geri dönüşümsüz inhibe eder; alkol alındığında kanda asetaldehit birikerek şiddetli disülfiram-etanol reaksiyonu oluşturur.",
        "farmakokinetikNotlar": [
          "Enzim inhibisyonu geri dönüşümsüz olduğu için ilaç kesildikten sonra bile 1–2 hafta boyunca alkolle reaksiyon riski devam eder."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Genel / MSS",
            "etkiler": "Yorgunluk, baş ağrısı, ağızda metalik/sarımsak tadı, cilt döküntüsü"
          }
        ],
        "kaynak": "TİTCK Antabus KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Şiddetli Disülfiram-Alkol Reaksiyonu (Kutu Uyarısı)",
            "onem": "kritik",
            "aciklama": "Az miktarda alkol bile yüzde kızarma, şiddetli zonklayıcı baş ağrısı, kusma, taşikardi, hipotansiyon, solunum güçlüğü ve kardiyovasküler kollapsa yol açabilir."
          },
          {
            "baslik": "Hepatotoksisite, Optik Nörit ve Periferik Nöropati",
            "onem": "kritik",
            "aciklama": "Fatal hepatit olguları nedeniyle düzenli KCFT takibi şarttır."
          }
        ],
        "kaynak": "TİTCK Antabus KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Alkol ve Alkol İçeren Şuruplar/Gargaralar/Soslar, Metronidazol, İzoniyazid, Fenitoin, Varfarin",
            "siddet": "Kontrendike / Yüksek",
            "mekanizmaVeEtki": "Disülfiram reaksiyonu, akut psikoz/konfüzyon ve fenitoin/varfarin toksisitesi."
          }
        ],
        "kaynak": "TİTCK Antabus KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Ağır miyokard hastalığı veya koroner oklüzyon, psikozlar, yakın tarihli alkol alımı, disülfirama aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Antabus KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Gizli Alkol Kaynakları Eğitimi",
            "detay": "Hastaya yalnızca içki değil alkol içeren öksürük şurubu, gargara, tıraş losyonu, kolonya ve sirkeli soslardan bile kaçınması gerektiği; etkinin ilaç kesildikten 14 gün sonraya dek sürdüğü öğretilir."
          }
        ],
        "kaynak": "TİTCK Antabus KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "KCFT (ALT/AST) ve Nöropati/Görme Muayenesi",
            "zamanlama": "Başlangıçta, 2. haftada ve düzenli",
            "dikkatEdilecekler": "Sarılık, ekstremitelerde uyuşma, görme bulanıklığı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Antabus — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Nobel İlaç Sanayii ve Ticaret A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N07BB01 (Disulfiram)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N07BB01",
            "dogrulamaNotu": "ATC kodu (N07BB01) ve WHO DDD bilgisi (200 mg (0.2 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Disulfiram Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=disulfiram",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Disulfiram-Ethanol Reaction, Hepatotoxicity and Patient Education",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=disulfiram%20alcohol%20reaction%20hepatotoxicity%20peripheral%20neuropathy%20nursing",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "500 mg/gün (idamede 125–250 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Günde 1 kez, sabah (uyku hali yaparsa akşam); son alkolden en az 12–24 saat sonra başlanır",
        "enSikYanEtkiler": [
          "Yorgunluk / uyku hali",
          "Ağızda metalik tat"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "akineton-biperiden",
      "ticariAd": "Akineton",
      "etkenMadde": "Biperiden (Biperiden hidroklorür / laktat)",
      "etkenMaddeId": "biperiden",
      "ruhsatSahibi": "Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Santral Antikolinerjik (Antipsikotik EPS Profilaksisi ve Tedavisi)",
      "atcKodu": {
        "kod": "N04AA02",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N04 — Antiparkinson İlaçlar",
          "N04AA — Tersiyer Aminler",
          "N04AA02 — Biperiden"
        ],
        "whoDdd": "10 mg (Oral / Parenteral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N04AA02",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (2 mg) ve Ampul (5 mg/ml IM/IV)",
        "detay": "2 mg biperiden HCl tablet ve 5 mg/ml biperiden laktat ampul formları.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "2 mg Tablet",
            "bilesim": "2 mg biperiden HCl",
            "ambalaj": "Blister ambalaj"
          },
          {
            "etiket": "5 mg/1 ml Ampul",
            "bilesim": "5 mg biperiden laktat",
            "ambalaj": "Ampul"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "İlaca Bağlı Ekstrapiramidal Belirtiler (EPS) / Akut Distoni",
            "kubBilgisi": "KÜB'de oral genellikle günde 1–4 mg (bölünmüş dozlarda, maks. ~16 mg/gün); akut distonide 2.5–5 mg yavaş IV/IM ampul."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Antipsikotiklere Bağlı Ekstrapiramidal Belirtiler (EPS)",
            "aciklama": "Akut distoni, ilaca bağlı parkinsonizm ve akatizi kontrolü.",
            "dogrulandi": true
          },
          {
            "ad": "Parkinsonizm",
            "aciklama": "Ekstrapiramidal rijidite ve tremor.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Akineton KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Santral muskarinik (M1) asetilkolin reseptörlerini bloke ederek striatumda antipsikotik D2 blokajı sonucu bozulan dopamin-asetilkolin dengesini düzeltir.",
        "farmakokinetikNotlar": [
          "Kötüye kullanım/öforizan suistimal potansiyeli nedeniyle gereksiz uzun süreli profilaktik kullanımdan kaçınılmalıdır.",
          "Tardif diskineziyi kötüleştirebilir."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "Antikolinerjik",
            "etkiler": "Ağız kuruluğu, bulanık görme, kabızlık, idrar retansiyonu, taşikardi, konfüzyon/deliryum (yaşlılarda)"
          }
        ],
        "kaynak": "TİTCK Akineton KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Antikolinerjik Deliryum, Dar Açılı Glokom ve Tardif Diskinezi Riski",
            "onem": "yuksek",
            "aciklama": "Yaşlılarda konfüzyon ve halüsinasyona yol açabilir; tardif diskinezide kontrendikedir/kötüleştirir."
          }
        ],
        "kaynak": "TİTCK Akineton KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Diğer Antikolinerjikler (TSA, Klorpromazin, Klozapin)",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "Ağır antikolinerjik toksisite, paralitik ileus ve deliryum."
          }
        ],
        "kaynak": "TİTCK Akineton KÜB/KT & PubMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Dar açılı glokom.",
          "Mekanik gastrointestinal stenoz, megakolon, paralitik ileus.",
          "Tardif diskinezi ve miyastenia gravis (KÜB)."
        ],
        "kaynak": "TİTCK Akineton KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Akut Distoni Sonrası Hızlı Yanıt ve Yavaş Parenteral Uygulama",
            "detay": "Akut distonide IM/yavaş IV uygulama sonrası solunum ve kas gevşemesi dakikalar içinde gözlenir; baş dönmesi için hasta yatırılır."
          },
          {
            "baslik": "Bağırsak ve İdrar Çıkışı İzlemi",
            "detay": "Özellikle antipsikotiklerle birlikte kullanımda kabızlık ve idrar yapamama sorgulanır."
          }
        ],
        "kaynak": "TİTCK Akineton KÜB/KT, PubMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "EPS Gerilemesi, Bilişsel Durum ve Mesane/Barsak Fonksiyonu",
            "zamanlama": "Uygulama sonrası ve düzenli vizitlerde",
            "dikkatEdilecekler": "Deliryum, glob vezikale, kabızlık, kötüye kullanım talebi."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Akineton — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Assos İlaç Kimya Gıda Ürünleri Üretim ve Tic. A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N04AA02 (Biperiden)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N04AA02",
            "dogrulamaNotu": "ATC kodu (N04AA02) ve WHO DDD bilgisi (10 mg (Oral / Parenteral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (FDA) — Biperiden",
            "tur": "FDA Onaylı Ürün Monografı",
            "url": "https://dailymed.nlm.nih.gov/",
            "dogrulamaNotu": "Biperidenin ABD'deki ruhsatlı müstahzarı (Akineton) ticari olarak piyasadan çekilmiş olup güncel DailyMed monografı bulunmamaktadır; TİTCK KÜB/KT, WHO ATC ve PubMed esas alınmıştır.",
            "dogrulanmaDurumu": "Kapsam Dışı (FDA Ruhsatlı Değil)"
          },
          {
            "baslik": "PubMed (NCBI) — Biperiden Management of Antipsychotic-Induced EPS and Safety",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=biperiden%20extrapyramidal%20symptoms%20acute%20dystonia%20anticholinergic%20abuse",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "Oral 16 mg/gün; parenteral 2.5–5 mg'lık dozlarla günde en çok yaklaşık 20 mg",
        "cocukMaksDoz": "Kiloya göre (örn. parenteral yaklaşık 0.04 mg/kg; oral günde 1–3 kez 1 mg); yalnızca hekim kararıyla",
        "kullanimSaati": "Günde 2–3 bölünmüş doz (sabah-öğle-akşam), yemekle birlikte veya sonra",
        "enSikYanEtkiler": [
          "Ağız kuruluğu",
          "Bulanık görme"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    },
    {
      "id": "modiodal-modafinil",
      "ticariAd": "Modiodal",
      "etkenMadde": "Modafinil",
      "etkenMaddeId": "modafinil",
      "ruhsatSahibi": "Teva İlaçları Sanayi ve Ticaret A.Ş.",
      "receteTuru": "Beyaz reçete (Normal reçete)",
      "piyasaDurumuNotu": null,
      "digerTicariIsimler": [
        {
          "ad": "Modiwake",
          "firma": "Gen İlaç",
          "kayitId": null
        }
      ],
      "kategoriId": "diger-psikiyatrik-ilaclar",
      "farmakolojikGrup": "Diğer Psikiyatrik İlaçlar",
      "altIlacGrubu": "Uyanıklık Artırıcı Ajan (Eugeroik)",
      "atcKodu": {
        "kod": "N06BA07",
        "hiyerarsi": [
          "N — Sinir Sistemi",
          "N06 — Psikoanaleptikler",
          "N06B — Psikostimülanlar ve Nootropikler",
          "N06BA — Santral Etkili Sempatomimetikler",
          "N06BA07 — Modafinil"
        ],
        "whoDdd": "300 mg (0.3 g, Oral)",
        "kaynak": "WHO Collaborating Centre for Drug Statistics Methodology (ATC/DDD Index)",
        "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA07",
        "dogrulandi": true
      },
      "farmasotikForm": {
        "ozet": "Tablet (100 mg)",
        "detay": "100 mg modafinil içeren tablet.",
        "ekNot": null,
        "dogrulandi": true
      },
      "dozSecenekleri": {
        "uyariNotu": "Bu bölüm yalnızca TİTCK KÜB/KT'de kayıtlı ruhsatlı birim doz ve pozoloji özetini aktarır; hasta bazlı tedavi veya doz önerisi değildir.",
        "mevcutBirimDozlar": [
          {
            "etiket": "100 mg Tablet",
            "bilesim": "100 mg modafinil",
            "ambalaj": "30 tablet blister"
          }
        ],
        "kubPozolojiOzeti": [
          {
            "durum": "Narkolepsiye Bağlı Aşırı Uykululuk (Yetişkin)",
            "kubBilgisi": "KÜB'de sabah tek doz veya bölünmüş 200 mg/gün (maks. 400 mg/gün)."
          }
        ],
        "dogrulandi": true
      },
      "kullanimAlanlari": {
        "baslikNotu": "TİTCK onaylı Kısa Ürün Bilgisi (KÜB) kapsamındaki temel endikasyonlar:",
        "maddeler": [
          {
            "ad": "Narkolepsi (Katapleksili veya Katapleksisiz Aşırı Gündüz Uykululuğu)",
            "aciklama": "TİTCK KÜB onaylı temel endikasyon.",
            "dogrulandi": true
          }
        ],
        "kaynak": "TİTCK onaylı Modiodal KÜB/KT özeti",
        "dogrulandi": true
      },
      "etkiMekanizmasi": {
        "ozet": "Hipotalamik uyanıklık merkezlerini aktive eder ve zayıf dopamin taşıyıcısı inhibisyonuyla uyanıklığı artırır.",
        "farmakokinetikNotlar": [
          "CYP3A4'ü indükler ve hormonal kontraseptiflerin (doğum kontrol hapları) etkinliğini belirgin azaltır."
        ],
        "kaynak": "TİTCK KÜB/KT & Bilimsel Farmakoloji Kaynakları (PubMed / DailyMed)",
        "dogrulandi": true
      },
      "yayginYanEtkiler": {
        "maddeler": [
          {
            "sistem": "MSS / GİS",
            "etkiler": "Baş ağrısı (en sık), bulantı, sinirlilik, uykusuzluk, anksiyete, ağız kuruluğu"
          }
        ],
        "kaynak": "TİTCK Modiodal KÜB/KT",
        "dogrulandi": true
      },
      "ciddiYanEtkilerVeUyarilar": {
        "uyarilar": [
          {
            "baslik": "Ciddi Deri Reaksiyonları (SJS / TEN / DRESS)",
            "onem": "kritik",
            "aciklama": "Herhangi bir döküntü geliştiğinde ilaç derhal kesilmelidir."
          },
          {
            "baslik": "Psikiyatrik Belirtiler ve Hormonal Kontrasepsiyon Başarısızlığı",
            "onem": "yuksek",
            "aciklama": "Anksiyete, mani, psikoz tetiklenmesi ve doğum kontrol haplarının etkisiz kalması."
          }
        ],
        "kaynak": "TİTCK Modiodal KÜB/KT, PubMed, DailyMed",
        "dogrulandi": true
      },
      "ilacEtkilesimleri": {
        "maddeler": [
          {
            "grup": "Steroidal Oral Kontraseptifler & Siklosporin",
            "siddet": "Yüksek",
            "mekanizmaVeEtki": "CYP3A4 indüksiyonu nedeniyle gebelikten koruyuculuk düşer (ek bariyer yöntem gerekir)."
          }
        ],
        "kaynak": "TİTCK Modiodal KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kontrendikasyonlar": {
        "maddeler": [
          "Kontrolsüz orta-şiddetli hipertansiyon ve kardiyak aritmiler.",
          "Modafinile aşırı duyarlılık."
        ],
        "kaynak": "TİTCK Modiodal KÜB/KT",
        "dogrulandi": true
      },
      "hemsirelikBakimi": {
        "maddeler": [
          {
            "baslik": "Sabah Uygulama ve Ek Doğum Kontrolü Uyarısı",
            "detay": "Uykusuzluğu önlemek için sabah alınır; doğurgan çağdaki kadınlara tedavi süresince ve kesildikten 2 ay sonrasına dek bariyer korunma gerektiği anlatılır."
          }
        ],
        "kaynak": "TİTCK Modiodal KÜB/KT, PubMed & DailyMed",
        "dogrulandi": true
      },
      "hastaIzlemi": {
        "parametreler": [
          {
            "parametre": "Deri Döküntüsü, Kan Basıncı ve Ruhsal Durum",
            "zamanlama": "İlk haftalarda ve düzenli vizitlerde",
            "dikkatEdilecekler": "Döküntü, taşikardi, anksiyete/mani artışı."
          }
        ],
        "kaynak": "PubMed, TİTCK KÜB/KT & DailyMed",
        "dogrulandi": true
      },
      "kaynakBelgeler": {
        "titckKubKt": [
          {
            "baslik": "Modiodal — Kısa Ürün Bilgisi (KÜB) ve Kullanma Talimatı (KT) (Teva İlaçları Sanayi ve Ticaret A.Ş.)",
            "tur": "TİTCK Resmi Ulusal Düzenleyici Belge Özeti",
            "url": "https://www.titck.gov.tr/kubkt",
            "dogrulamaNotu": "Endikasyon, form, birim doz ve güvenlik özetleri çevrimiçi TİTCK KÜB/KT kayıtlarından derlenmiştir; tam PDF onay/revizyon tarihi ve ruhsat numarası TİTCK KÜB/KT portalından teyit edilmelidir.",
            "dogrulanmaDurumu": "Kısmi (Tam PDF sürüm tarihi teyit bekliyor)"
          }
        ],
        "whoAtc": [
          {
            "baslik": "WHO Collaborating Centre for Drug Statistics Methodology — ATC/DDD Index: N06BA07 (Modafinil)",
            "tur": "Uluslararası Sınıflandırma Standardı",
            "url": "https://atcddd.fhi.no/atc_ddd_index/?code=N06BA07",
            "dogrulamaNotu": "ATC kodu (N06BA07) ve WHO DDD bilgisi (300 mg (0.3 g, Oral)) doğrudan doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ],
        "bilimselKaynaklar": [
          {
            "baslik": "DailyMed (NLM / FDA) — Modafinil Prescribing Information",
            "tur": "FDA Onaylı Ürün Monografı (Güvenlik & Boxed Warning)",
            "url": "https://dailymed.nlm.nih.gov/dailymed/search.cfm?query=modafinil",
            "dogrulamaNotu": "Klinik uyarılar, siyah kutu uyarıları ve izlem parametreleri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          },
          {
            "baslik": "PubMed (NCBI) — Modafinil Dermatologic Risks, CYP Interactions and Monitoring",
            "tur": "Hakemli Bilimsel ve Hemşirelik Literatürü",
            "url": "https://pubmed.ncbi.nlm.nih.gov/?term=modafinil%20Stevens-Johnson%20syndrome%20oral%20contraceptives%20psychiatric%20safety",
            "dogrulamaNotu": "Klinik güvenlik, yan etki ve hemşirelik izlemi literatür verileri doğrulanmıştır.",
            "dogrulanmaDurumu": "Doğrulandı"
          }
        ]
      },
      "dogrulanmamisAlanlar": [
        "Resmi TİTCK KÜB/KT PDF dokümanının güncel onay/revizyon tarihi ve ruhsat numarası (https://www.titck.gov.tr/kubkt üzerinden doğrudan teyit edilmelidir).",
        "SGK geri ödeme koşulları ve güncel SUT maddeleri (bu el kitabı sürümünde yer almamaktadır)."
      ],
      "sonDogrulanmaTarihi": "2026-12-02",
      "ozetBilgi": {
        "yetiskinMaksDoz": "400 mg/gün (narkolepside genellikle 200 mg/gün)",
        "cocukMaksDoz": "18 yaş altında önerilmez",
        "kullanimSaati": "Sabah tek doz veya sabah + öğle; öğleden sonra geç alınmaz (uykusuzluk yapar)",
        "enSikYanEtkiler": [
          "Baş ağrısı",
          "Bulantı / sinirlilik"
        ],
        "not": "TİTCK KÜB/KT pozoloji özetidir; tedavi önerisi değildir."
      }
    }
  ]
};
