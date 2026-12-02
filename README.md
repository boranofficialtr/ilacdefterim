# Psikiyatrik İlaçlar Dijital El Kitabı

Hemşireler, hekimler ve diğer sağlık çalışanları için Türkiye'de kullanılan psikiyatrik ilaçlara yönelik hazırlanmış, mobil uyumlu HTML/CSS/JS dijital başvuru kaynağı.

## Veri Kapsamı (Sürüm 1.0.0)
- **Toplam Kayıt:** 73 ayrı ticari ürün kaydı (60 etken madde)
- **7 Kategori:** Antidepresanlar (20), Antipsikotikler (19), Anksiyolitikler (8), Duygudurum Düzenleyiciler (6), Uyku İlaçları (4), DEHB İlaçları (6), Diğer Psikiyatrik İlaçlar (10).
- **Esas Alınan Kaynaklar:** TİTCK KÜB/KT, WHO ATC/DDD Index, FDA DailyMed ve PubMed.

## Dosya Yapısı
- `index.html`: Ana katalog, arama sistemi, 7 kategori filtresi, favoriler ve eşdeğer grup ilişkileri.
- `ilac.html`: Seçilen ilacın tüm başlık ve tablolarını içeren ayrı detay sayfası (`ilac.html?id=...`).
- `css/styles.css`: Sağlık temalı (beyaz, lacivert, açık mavi), mobil uyumlu ve PDF/yazdırma destekli stil dosyası.
- `data/ilaclar.json`: Ana JSON veri tabanı.
- `data/ilaclar-fallback.js`: `file://` protokolü ile açılış için otomatik senkronize yedek veri yükleyici.
- `icons/` + `manifest.webmanifest`: Site simgesi (şeffaf arka planlı favicon, Apple touch ve PWA ikonları).
- `scripts/ozet-bilgiler.js`: Kartlarda görünen maks. günlük doz (yetişkin/çocuk), kullanım saati ve en sık yan etki verileri.
- `scripts/`: Kategori modülleri (`cat-*.js`) ve `build-db.js` doğrulama/derleme betiği.

## Veri Tabanını Güncelleme
`scripts/cat-*.js` dosyalarında ekleme/düzenleme yaptıktan sonra şu komutu çalıştırarak `data/ilaclar.json` ve `data/ilaclar-fallback.js` dosyalarını doğrulayıp yeniden üretebilirsiniz:

```bash
node scripts/build-db.js
```
