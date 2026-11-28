# Görsel klasörleri

| Klasör | Ne konur | Ayar anahtarı (`assets/js/site-config.js` → `images`) |
|---|---|---|
| `brand/` | Logo, favicon, uygulama ikonları | (sabit) |
| `hero/` | `hero-desktop.webp` (1600×1000), `hero-phone.webp` (780×1600) | `heroDesktop`, `heroPhone` |
| `features/` | `showcase-stream.webp`, `showcase-work.webp` (1400×900) | `showcaseStream`, `showcaseWork` |
| `how-it-works/` | `step-1-install.webp`, `step-2-connect.webp`, `step-3-control.webp` (1200×800) | `stepInstall`, `stepConnect`, `stepControl` |
| `integrations/` | İleride entegrasyon logoları için (lisanslı/izinli olanlar) | — |
| `og/` | Sosyal medya paylaşım görseli (1200×630) | — |

Görseli klasöre koy, sonra `site-config.js` içinde ilgili alanın `src` değerine yolunu yaz.
`src` boşken sitede yer tutucu görünür. WebP (kalite ~80) önerilir.
Video için `assets/video/` klasörünü ve `site-config.js` → `video` alanını kullan.
