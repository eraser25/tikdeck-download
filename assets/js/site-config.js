/**
 * TikDeck web sitesi — MERKEZİ AYAR DOSYASI
 * ------------------------------------------------------------
 * Sürüm, indirme linki, sosyal bağlantılar ve tüm görsel/video
 * yolları buradan yönetilir. HTML'e dokunmadan güncelleyebilirsin.
 *
 * Görsel eklemek için:
 *   1) Dosyayı ilgili klasöre koy (ör. assets/images/hero/hero-desktop.webp)
 *   2) Aşağıda o alanın `src` değerini doldur.
 *   `src` boş kaldıkça sitede şık bir "görsel alanı" yer tutucusu görünür.
 */
window.TIKDECK_CONFIG = {
  siteUrl: 'https://tikdeck.download/',

  /* ---------------- İNDİRME / SÜRÜM ---------------- */
  
release: {
  windowsDownloadUrl: 'https://github.com/eraser25/tikdeck-download/releases/download/v26.4.3/TikDeck.Setup.26.4.3.exe',
  version: '26.4.3',
  fileSize: '122 MB',
  releaseDate: '2026-11-28',
  fileName: 'TikDeck.Setup.26.4.3.exe',

  githubRepo: 'eraser25/tikdeck-download',
  autoFetchLatest: true,
  assetPattern: '\\.exe$',
},


  /* ---------------- ANDROID EŞLİK UYGULAMASI ---------------- */
  android: {
    apkUrl: '',          // Doluysa "Android APK indir" butonu aktif olur
    playStoreUrl: '',
  },

  /* ---------------- BAĞLANTILAR ---------------- */
  links: {
    github: 'https://github.com/eraser25',
    instagram: 'https://www.instagram.com/whitecloudworks/',
    makerName: 'whitecloudworks',
    contactEmail: '',    // Doluysa footer'da e-posta linki görünür
  },

  /* ---------------- GÖRSEL ALANLARI ----------------
   * Her alan için: src (boşsa yer tutucu), alt (erişilebilirlik metni),
   * suggested (önerilen dosya yolu), size (önerilen ölçü).
   */
  images: {
    heroDesktop: { src: '', suggested: 'assets/images/hero/hero-desktop.webp', size: '1600×1000', alt: 'TikDeck masaüstü uygulaması' },
    heroPhone:   { src: '', suggested: 'assets/images/hero/hero-phone.webp',   size: '780×1600',  alt: 'TikDeck telefon kontrol paneli' },

    stepInstall: { src: '', suggested: 'assets/images/how-it-works/step-1-install.webp', size: '1200×800', alt: 'TikDeck Windows kurulumu' },
    stepConnect: { src: '', suggested: 'assets/images/how-it-works/step-2-connect.webp', size: '1200×800', alt: 'QR kod ile telefon eşleştirme' },
    stepControl: { src: '', suggested: 'assets/images/how-it-works/step-3-control.webp', size: '1200×800', alt: 'Telefondan bilgisayar kontrolü' },

    showcaseStream: { src: '', suggested: 'assets/images/features/showcase-stream.webp', size: '1400×900', alt: 'OBS ve ses mikseri paneli' },
    showcaseWork:   { src: '', suggested: 'assets/images/features/showcase-work.webp',   size: '1400×900', alt: 'Akıllı profiller ve iş akışı' },
  },

  /* ---------------- VİDEO ALANI ----------------
   * mp4/webm dosyası (src) veya YouTube embed linki (youtubeEmbed) verilebilir.
   */
  video: {
    src: '',            // Örn: 'assets/video/tikdeck-tanitim.mp4'
    poster: '',         // Örn: 'assets/images/hero/video-poster.webp'
    youtubeEmbed: '',   // Örn: 'https://www.youtube-nocookie.com/embed/VIDEO_ID'
    suggested: 'assets/video/tikdeck-tanitim.mp4',
  },
};
