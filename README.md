# tikdeck.download

Resmî TikDeck ürün ve indirme sitesi. Saf statik HTML/CSS/JS, **build adımı yoktur**; Cloudflare Pages kök dizini doğrudan yayınlar.

## Yapı

```
index.html               Ana sayfa (TR varsayılan, SEO + Open Graph)
404.html                 Bulunamadı sayfası
assets/css/style.css     Tüm stiller
assets/js/site-config.js MERKEZİ AYARLAR: sürüm, indirme linki, görsel/video yolları, sosyal linkler
assets/js/i18n.js        Dil sözlükleri (EN; yeni dil buradan eklenir)
assets/js/main.js        Menü, dil seçimi, filtre, görsel alanları, GitHub sürüm çekme
assets/images/...        Görseller (bkz. assets/images/README.md)
assets/video/            Tanıtım videosu
_headers                 Cloudflare Pages güvenlik/önbellek başlıkları
robots.txt, sitemap.xml, site.webmanifest, favicon.ico
```

## Sık yapılan güncellemeler

- **İndirme linki / sürüm:** `assets/js/site-config.js` → `release`. `windowsDownloadUrl`, `version`, `fileSize`, `releaseDate` alanlarını doldur.
  Ya da `githubRepo: 'kullanici/repo'` yaz; son GitHub sürümü (sürüm, tarih, boyut, `.exe` linki) otomatik çekilir.
- **Android APK:** `site-config.js` → `android.apkUrl`.
- **Görseller:** dosyayı `assets/images/<klasör>/` içine koy, `site-config.js` → `images.<alan>.src` değerini yaz.
- **Video:** `site-config.js` → `video.src` (mp4) veya `video.youtubeEmbed`.
- **Entegrasyon durumu:** `index.html` içinde `#int-grid` listesindeki kartın `status-native | status-shortcut | status-dev` sınıfını ve metnini değiştir.

## Cloudflare Pages

Framework preset: **None**, build command: **boş**, output directory: **/** (kök).

## Önbellek (ÖNEMLİ)

Cloudflare CSS/JS dosyalarını saatlerce önbellekte tutar. `site-config.js`, `main.js`, `i18n.js`
veya `style.css` dosyasını değiştirdiğinde, `index.html` (ve `404.html`) içindeki `?v=...`
değerini yeni bir değerle değiştir (ör. `?v=20261201-1`). Böylece ziyaretçiler yeni dosyayı hemen alır.

