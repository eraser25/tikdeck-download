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

  /* Görseller ve değişen metinler artık assets/js/content.js içinde
   * (modlar, "Bu sürümde" yenilikleri, entegrasyonlar, SSS).
   * Uygulama ekran görüntüleri: assets/images/app/
   */
};
