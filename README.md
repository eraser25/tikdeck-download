<div align="center">

<img src="assets/images/brand/tikdeck-icon-192.png" width="96" height="96" alt="TikDeck">

# TikDeck

**Telefonun, bilgisayarının kumandası.**
Yayıncılar için bir yayın masası, oyuncular için ikinci ekran, herkes için tek dokunuşluk kısayollar.

[![Son sürüm](https://img.shields.io/github/v/release/eraser25/tikdeck-download?label=s%C3%BCr%C3%BCm&color=6366f1)](https://github.com/eraser25/tikdeck-download/releases/latest)
[![İndirme](https://img.shields.io/github/downloads/eraser25/tikdeck-download/total?label=indirme&color=0b8ef3)](https://github.com/eraser25/tikdeck-download/releases)
![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-0b8ef3)
![Android](https://img.shields.io/badge/Android-uygulama%20%2B%20taray%C4%B1c%C4%B1-22c55e)

**[⬇ Windows için indir](https://github.com/eraser25/tikdeck-download/releases/latest)** &nbsp;·&nbsp;
**[tikdeck.download](https://tikdeck.download)** &nbsp;·&nbsp;
**[Kullanım kılavuzu](https://tikdeck.download/kilavuz)** &nbsp;·&nbsp;
**[English](#english)**

<br>

<img src="assets/images/readme/banner.webp" width="820" alt="TikDeck: telefonun yayın masan olsun">

</div>

---

## TikDeck nedir?

TikDeck, bilgisayarına kurduğun bir Windows uygulaması ve telefonunda açtığın bir kumanda ekranından oluşur. Telefondaki tuşlara bastığında bilgisayarında iş olur: OBS sahnesi değişir, mikrofon kapanır, Twitch'te klip alınır, bir program açılır, kısayol gönderilir. Tuşların arasına canlı bilgi kartları (widget) da koyabilirsin: yayın süresi, izleyici sayısı, sohbet, bağışlar, oyunda can ve mermi, yapay zeka kotaları.

Ayrı bir kontrol cihazı almana gerek yok; elindeki telefon ya da tablet yeterli.

<div align="center">
<img src="assets/images/readme/phones.webp" width="900" alt="TikDeck telefon ekranları: yayın masası, sohbet yönetimi, çoklu platform ve bağışlar">
</div>

## Yayıncılar için

Hazır **Yayıncı Stüdyo** profiliyle gelir. Kurar kurmaz dokuz klasörlük bir yayın masası seni bekler; hesaplarını bağla, tuşlar çalışsın.

| Klasör | Neler var |
|---|---|
| **Yayın** | Canlı süre, bitrate, kopan kare, ağ sağlığı; sahne geçişi, mikrofon, kamera, klip kaydı, acil durdur |
| **Twitch** | İzleyici, takipçi, abone, bits; olay akışı, takipçi hedefi, klip, işaretçi, başlık ve kategori, reklam, shoutout, raid |
| **Sohbet & Mod** | Canlı sohbet; yavaş mod, takipçi modu, sohbeti temizle, son yazanı sustur, anket, çekiliş |
| **YouTube & Kick** | İki platformun istatistikleri, üç platformun sohbeti tek kutuda, Super Chat ve Kick olayları |
| **Sahne & Medya** | Intro, outro ve "birazdan dönüyorum" videoları, ekranda görsel ve yazı, stinger geçişi, ses efektleri |
| **Bağış & Köprüler** | Streamlabs ve StreamElements bağışları, hedef çubuğu; Streamer.bot ve Voicemeeter tuşları |

**Yayın otomasyonları** kuralı bir kez kurarsın, yayın boyunca kendisi çalışır:
yeni takipçiye sohbette teşekkür, tutara göre bağış kutlaması, raid gelince karşılama, yayın başlayınca Discord duyurusu, zamanlı mesajlar, `!komut` cevapları, otomatik moderasyon, bağlantı kopunca "teknik sorun" sahnesine geçiş.

<img src="assets/images/app/folder-yayin.webp" width="100%" alt="Masaüstü uygulamasında Yayın klasörü">

## Oyuncular, yazılımcılar ve diğerleri

- **Oyun HUD:** CS2'de can, zırh, mermi, para ve skor (Valve GSI). Resmî verisi olmayan oyunlarda **ekran okuma**: can barını ve sayıları bir kez işaretlersin, TikDeck ekrandan okur. Can düşünce kart yanıp söner, telefon titrer. Yarış oyunları için SimHub.
- **Yapay zeka:** Claude, Codex, Gemini, Antigravity ve Ollama kullanım kotaları, sıfırlanma süreleri ve son sohbetler canlı; tek tuşla kod istemleri.
- **DJ mikser:** iki deck, plak sarma, EQ, döngü, hot cue, sampler ve kayıt.
- **Smart Profiles:** öndeki uygulamaya göre profil kendiliğinden değişir (Photoshop'ta tasarım tuşları, oyunda oyun tuşları).
- **Ses mikseri:** her uygulamanın sesi ayrı kaydırıcıda; mikrofon dinleme ve gürültü engelleme.
- **Meslek paketleri:** Geliştirici, Video Editörü, Tasarımcı, Eğitmen, Muhasebe, Ofis, Sosyal Medya.

<table>
<tr>
<td width="50%"><img src="assets/images/app/hud-cs2.webp" alt="CS2 oyun HUD widget'ları"></td>
<td width="50%"><img src="assets/images/app/ai-overview.webp" alt="Yapay zeka kota halkaları"></td>
</tr>
<tr>
<td><img src="assets/images/app/calibrator.webp" alt="Ekran okuma kalibratörü"></td>
<td><img src="assets/images/app/dj-vinyl.webp" alt="DJ mikser"></td>
</tr>
</table>

## Kurulum

1. [Son sürümden](https://github.com/eraser25/tikdeck-download/releases/latest) **TikDeck Setup** dosyasını indir ve çalıştır. Windows "Bilgisayarınız korundu" derse **Ek bilgi → Yine de çalıştır**.
2. TikDeck'i aç. Güvenlik duvarı sorarsa **Özel ağlar** iznini ver.
3. Sağ üstteki Wi-Fi simgesine tıkla, QR kodu telefonunla okut. Telefon ve bilgisayar aynı Wi-Fi'da olmalı; olmuyorsa HTTPS köprüsü (mobil veriyle de çalışır) ya da USB kablo var.

Adım adım anlatım, bağlantı kurulumları (OBS, Twitch, YouTube, Kick, bağışlar) ve hazır kurgular için **[kullanım kılavuzuna](https://tikdeck.download/kilavuz)** bak.

**Gerekenler:** Windows 10 ya da 11 (64 bit). Telefonda Android uygulaması ya da herhangi bir güncel tarayıcı; iPhone ve iPad tarayıcıdan çalışır.

## Bağlantılar

OBS Studio · Twitch · YouTube · Kick · Streamlabs · StreamElements · Streamer.bot · Mix It Up · Voicemeeter · Spotify · Discord webhook · Steam · Philips Hue · Git, VS Code, Docker · Claude, Codex, Gemini, Antigravity, Ollama · CS2 ve Dota 2 (GSI) · SimHub

## Ücretsiz ve PRO

Ücretsiz planda klasör başına 6 tuş, 1 ana profil, temel medya ve ses eylemleri, klavye kısayolları, Wi-Fi bağlantısı ve 1 oyun için ekran okuma var. **PRO** sınırsız tuş ve profil, OBS, Twitch, YouTube ve Kick eylemleri, yayın otomasyonları, DJ mikser, yapay zeka stüdyosu ve betikleri açar. Ayrıntılar [sitede](https://tikdeck.download/#pro).

## Gizlilik

Bütün anahtarlar, şifreler ve bağlantı bilgileri yalnızca senin bilgisayarında saklanır. Ekran okuma oyunun belleğine dokunmaz, sadece ekranda görüneni okur. **Yayıncı modu** açıkken IP adresleri, bağlantı adresleri, token ve e-posta bilgileri ekranda gizlenir.

## Destek

Sorular ve öneriler için [Instagram](https://www.instagram.com/whitecloudworks/). Sık sorulanlar [sitede](https://tikdeck.download/#sss) ve [kılavuzun sorun giderme bölümünde](https://tikdeck.download/kilavuz#sorun).

---

<a id="english"></a>

## English

**TikDeck turns your phone into a remote for your PC.** Install the Windows app, scan the QR code with your phone, and every key you press does something on your computer: switch OBS scenes, mute your mic, clip on Twitch, open apps, send shortcuts. Live widgets sit between the keys: stream time, viewers, chat, donations, in-game health and ammo, AI usage quotas.

- **For streamers:** a ready-made Streamer Studio profile with folders for your stream, Twitch, chat moderation, YouTube & Kick, scenes & media, and donations. Stream automations thank new followers, celebrate donations, welcome raids, announce on Discord and switch to a "technical difficulties" scene if your connection drops.
- **For gamers:** a CS2 HUD (Valve GSI), screen reading for any other game, a low-health flash with phone vibration, SimHub for racing.
- **And more:** AI quota tracking (Claude, Codex, Gemini, Antigravity, Ollama), a two-deck DJ mixer, Smart Profiles, a per-app audio mixer.

**[Download for Windows](https://github.com/eraser25/tikdeck-download/releases/latest)** · **[Website](https://tikdeck.download/?lang=en)** · **[User guide](https://tikdeck.download/guide)**

Requires Windows 10 or 11 (64-bit). On the phone, the Android app or any modern browser (iPhone and iPad work in the browser). The app's screens are in Turkish.

---

<details>
<summary><b>Bu depo hakkında (site geliştirme notları)</b></summary>

<br>

Bu depo TikDeck'in indirme sürümlerini (Releases) ve **tikdeck.download** sitesini barındırır. Site saf statik HTML/CSS/JS'dir, **build adımı yoktur**; Cloudflare Pages kök dizini doğrudan yayınlar.

### Yapı

```
index.html               Ana sayfa (TR varsayılan, SEO + Open Graph)
kilavuz.html             Kullanım kılavuzu (TR)
guide.html               User guide (EN)
404.html                 Bulunamadı sayfası
assets/css/style.css     Site stilleri
assets/css/guide.css     Kılavuz stilleri
assets/js/site-config.js MERKEZİ AYARLAR: sürüm, indirme linki, sosyal linkler
assets/js/i18n.js        Dil sözlükleri (EN)
assets/js/content.js     Değişen içerik: modlar, yenilikler, yayıncı bölümü, entegrasyonlar, SSS (TR + EN)
assets/js/main.js        Ana sayfa etkileşimleri, dil, GitHub sürüm çekme
assets/js/guide.js       Kılavuz araması ve içindekiler
assets/fonts/            Yazı tipleri (Bricolage Grotesque, Onest — SIL OFL)
assets/images/app/       Uygulamadan alınmış ekran görüntüleri
assets/images/readme/    Bu README'nin görselleri
_headers                 Cloudflare Pages güvenlik/önbellek başlıkları
robots.txt, sitemap.xml, site.webmanifest, favicon.ico
```

### Sık yapılan güncellemeler

- **Yeni sürüm:** GitHub'da `vX.Y.Z` etiketiyle yayın oluştur, `.exe`'yi ekle ve **Latest** işaretle. Site son sürümü (numara, tarih, boyut, indirme linki) kendisi çeker. Elle girmek istersen `assets/js/site-config.js` → `release`.
- **Android:** `site-config.js` → `android.apkUrl` ya da `android.playStoreUrl`.
- **Görseller / yenilikler:** ekran görüntüsünü `assets/images/app/` içine koy, `assets/js/content.js` içinde ilgili `img` alanına yaz.
- **Entegrasyonlar:** `assets/js/content.js` → `integrations` listesine `['Ad', 'kategori']` ekle (stream, game, media, ai, system).

### Cloudflare Pages

Framework preset: **None**, build command: **boş**, output directory: **/** (kök).

### Önbellek

Cloudflare CSS/JS dosyalarını saatlerce önbellekte tutar. Bir CSS ya da JS dosyasını değiştirdiğinde, onu yükleyen HTML dosyalarındaki `?v=...` değerini yenisiyle değiştir (ör. `?v=20261217-1`).

</details>
