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


---------------------------------------------------------------------------------------------------------------
# TikDeck – CS2 Telemetry Mapping ve Widget Eşleştirme Hatasını Düzelt

TikDeck'in mevcut oyun telemetrisi sistemini incele ve CS2 (Counter-Strike 2) verilerinin yanlış widget alanlarına aktarılması sorununu düzelt.

## Mevcut hata
CS2'de öldürme (Kills) değeri vites göstergesinde görünüyor. Mermi, can ve diğer FPS değerleri de yanlış göstergelere eşleşebiliyor.

## 1. Kaynak verileri doğru eşleştir

CS2 GSI verilerini aşağıdaki şekilde eşleştir:

- HP → player.state.health
- Armor → player.state.armor
- Kills → player.match_stats.kills
- Deaths → player.match_stats.deaths
- Assists → player.match_stats.assists
- Score → player.match_stats.score
- Ammo Clip → Aktif silahın player.weapons[].ammo_clip alanı
- Ammo Max → Aktif silahın ammo_clip_max alanı
- Ammo Reserve → Aktif silahın ammo_reserve alanı
- Weapon Name → Aktif silahın name alanı
- Weapon State → Aktif silahın state alanı

Aktif silahı seçerken yalnızca ilk silahı kullanma. GSI içindeki aktif silahın state değerini kontrol et.

## 2. SimHub ve CS2 verilerini birbirinden ayır

- SimHub yarış telemetrisi mevcut işlevlerini korumalı.
- CS2 GSI verileri FPS telemetrisi olarak ayrı bir namespace altında tutulmalı.
- CS2 Kills hiçbir koşulda Gear alanına yazılmamalı.
- CS2 Ammo hiçbir koşulda RPM, Speed veya Gear alanına yazılmamalı.
- FPS telemetrisi yarış telemetrisinin alanlarını ezmemeli.

## 3. Widget veri kaynağı eşleştirmesi

Her widget kendi veri kaynağını açıkça seçebilmeli:

- Speed → SimHub Speed
- RPM → SimHub RPM
- Gear → SimHub Gear
- HP → CS2 Health
- Armor → CS2 Armor
- Kills → CS2 Kills
- Deaths → CS2 Deaths
- Ammo → CS2 Ammo Clip
- Reserve Ammo → CS2 Ammo Reserve

Mevcut widget türlerini ve kullanıcı ayarlarını bozma.

## 4. Veri doğrulama

- Eksik veriyi 0 olarak göstermeye çalışma; uygun boş/bilinmiyor durumu kullan.
- Değer tiplerini kontrol et.
- SimHub ve GSI kaynaklarını karıştırma.
- Oyun kapandığında eski CS2 değerlerini temizle.
- Silah değiştiğinde mermi göstergesini yeni aktif silaha göre güncelle.
- Round ve maç geçişlerinde değerleri doğru yenile.

## 5. Test

CS2 açıkken aşağıdaki testleri yap:

1. Mermi sayısı değişince yalnızca Ammo widget güncellenmeli.
2. Öldürme sayısı artınca yalnızca Kills widget güncellenmeli.
3. Can azalınca yalnızca HP widget güncellenmeli.
4. Silah değişince Ammo ve Weapon Name güncellenmeli.
5. CS2 kapatılınca FPS verileri temizlenmeli.
6. SimHub yarış telemetrisi eskisi gibi çalışmalı.

Önce mevcut veri akışını ve mapping kodunu incele. Hatanın gerçek kaynağını bul, sonra minimum gerekli değişiklikleri yap. Çalışan SimHub entegrasyonunu bozma. Tamamlanan değişiklikleri dosya adları ve test sonuçlarıyla raporla.

