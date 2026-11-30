/**
 * TikDeck web sitesi — MERKEZİ AYAR DOSYASI
 * ------------------------------------------------------------
 * Sürüm, indirme linki, sosyal bağlantılar ve tüm görsel/video
 * yolları buradan yönetilir. HTML'e dokunmadan güncelleyebilirsin.
 *
 * ÖNEMLİ: Düzenledikten sonra dosyanın en sonundaki "};" satırının
 * silinmediğinden emin ol. Bu dosyada bir parantez eksik kalırsa
 * tüm ayarlar okunamaz ve indirme butonu "Yakında" görünür.
 *
 * Görsel eklemek için:
 *   1) Dosyayı ilgili klasöre koy (ör. assets/images/hero/heroDesktop.webp)
 *   2) Aşağıda o alanın `src` değerine dosyanın yolunu birebir aynı yaz
 *      (büyük/küçük harf dahil).
 *   `src` boş kaldıkça sitede bir "görsel alanı" yer tutucusu görünür.
 */
window.TIKDECK_CONFIG = {
  siteUrl: 'https://tikdeck.download/',

  /* ---------------- İNDİRME / SÜRÜM ---------------- */
  release: {
    // Kurulum dosyasının doğrudan linki. Boşken buton "Yakında" olarak görünür.
    windowsDownloadUrl: 'https://github.com/eraser25/tikdeck-download/releases/download/v26.4.3/TikDeck.Setup.26.4.3.exe',
    version: '26.4.3',
    fileSize: '122 MB',
    releaseDate: '2026-11-28',
    fileName: 'TikDeck.Setup.26.4.3.exe',

    // GitHub Releases. autoFetchLatest: true ise yukarıdaki alanlardan
    // BOŞ bırakılanlar son GitHub sürümünden otomatik doldurulur.
    // Yeni sürüm çıkınca yukarıdaki 5 alanı boşaltman yeterli.
    githubRepo: 'eraser25/tikdeck-download',
    autoFetchLatest: true,
    assetPattern: '\\.exe$', // Hangi release dosyası Windows kurulumu sayılsın (RegExp)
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
   * src: dosya yolu (boşsa yer tutucu görünür)
   * alt: görme engelliler ve arama motorları için açıklama
   * Görsel alanları, yüklenen görselin kendi en-boy oranına uyar; kırpılmaz.
   */
  images: {
    heroDesktop:    { src: 'assets/images/hero/heroDesktop.webp',           alt: 'TikDeck masaüstü uygulaması, koyu tema' },
    heroPhone:      { src: 'assets/images/hero/heroPhone.webp',             alt: 'TikDeck telefon kontrol paneli' },

    stepInstall:    { src: 'assets/images/how-it-works/stepInstall.webp',   alt: 'TikDeck Windows indirme ve kurulum bilgileri' },
    stepConnect:    { src: 'assets/images/how-it-works/stepConnect.webp',   alt: 'Telefonu QR, USB veya uzak ağ ile eşleştirme ekranları' },
    stepControl:    { src: 'assets/images/how-it-works/stepControl.webp',   alt: 'TikDeck kontrol paneli düzenleme ekranı' },

    showcaseStream: { src: 'assets/images/features/showcaseStream.webp',    alt: 'TikDeck kontrol paneli: medya, ses ve sistem butonları' },
    showcaseWork:   { src: 'assets/images/features/showcaseWork.webp',      alt: 'Smart Profiles uygulama eşleştirme ayarları' },
  },

  /* ---------------- VİDEO ALANI ----------------
   * mp4/webm dosyası (src) veya YouTube embed linki (youtubeEmbed) verilebilir.
   * İkisi de boşsa video bölümü tamamen gizlenir.
   */
  video: {
    src: '',            // Örn: 'assets/video/tikdeck-tanitim.mp4'
    poster: '',         // Örn: 'assets/images/hero/video-poster.webp'
    youtubeEmbed: '',   // Örn: 'https://www.youtube-nocookie.com/embed/VIDEO_ID'
  },
};
