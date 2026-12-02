# tikdeck.download

Resmî TikDeck ürün ve indirme sitesi. Saf statik HTML/CSS/JS, **build adımı yoktur**; Cloudflare Pages kök dizini doğrudan yayınlar.

## Yapı

```
index.html               Ana sayfa (TR varsayılan, SEO + Open Graph)
404.html                 Bulunamadı sayfası
assets/css/style.css     Tüm stiller
assets/js/site-config.js MERKEZİ AYARLAR: sürüm, indirme linki, görsel/video yolları, sosyal linkler
assets/js/i18n.js        Dil sözlükleri (EN; yeni dil buradan eklenir)
assets/js/content.js     Değişen içerik: hero modları, "Bu sürümde", entegrasyonlar, SSS (TR + EN)
assets/js/main.js        Etkileşimler (telefon → ekran demosu, sütun demosu, filtre, fiyat), dil, GitHub sürüm çekme
assets/fonts/            Yazı tipleri (Bricolage Grotesque, Onest — SIL OFL), siteyle birlikte gelir
assets/images/app/       Uygulamadan alınmış ekran görüntüleri
assets/images/...        Görseller (bkz. assets/images/README.md)
assets/video/            Tanıtım videosu
_headers                 Cloudflare Pages güvenlik/önbellek başlıkları
robots.txt, sitemap.xml, site.webmanifest, favicon.ico
```

## Sık yapılan güncellemeler

- **İndirme linki / sürüm:** `assets/js/site-config.js` → `release`. `windowsDownloadUrl`, `version`, `fileSize`, `releaseDate` alanlarını doldur.
  Ya da `githubRepo: 'kullanici/repo'` yaz; son GitHub sürümü (sürüm, tarih, boyut, `.exe` linki) otomatik çekilir.
- **Android APK:** `site-config.js` → `android.apkUrl`.
- **Görseller / yenilikler:** ekran görüntüsünü `assets/images/app/` içine koy, `assets/js/content.js` içinde ilgili `img` alanına yaz.
- **Video:** `site-config.js` → `video.src` (mp4) veya `video.youtubeEmbed`.
- **Entegrasyonlar:** `assets/js/content.js` → `integrations` listesine `['Ad', 'kategori']` ekle (stream, game, media, ai, system).

## Cloudflare Pages

Framework preset: **None**, build command: **boş**, output directory: **/** (kök).

## Önbellek (ÖNEMLİ)

Cloudflare CSS/JS dosyalarını saatlerce önbellekte tutar. `site-config.js`, `main.js`, `i18n.js`
veya `style.css` dosyasını değiştirdiğinde, `index.html` (ve `404.html`) içindeki `?v=...`
değerini yeni bir değerle değiştir (ör. `?v=20261201-1`). Böylece ziyaretçiler yeni dosyayı hemen alır.

