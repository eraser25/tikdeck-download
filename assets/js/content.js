/**
 * Sitenin değişen içerikleri (TR + EN). Yeni özellik / entegrasyon / SSS buradan eklenir.
 * Görsel yolları assets/images/app/ içindedir (uygulamadan alınmış gerçek ekran görüntüleri).
 */
window.TIKDECK_CONTENT = {
  /* Hero'daki "telefon → bilgisayar" demosu: telefondaki her tuş ekrandaki modu değiştirir */
  modes: [
    {
      id: 'stream',
      pad: { tr: 'Yayın', en: 'Stream' },
      color: '#6366F1',
      img: 'assets/images/app/hero-desktop.webp',
      title: { tr: 'Yayın masası', en: 'Stream desk' },
      text: {
        tr: 'OBS sahneleri, canlı süre, bitrate ve kopan kare tek bakışta. Twitch, YouTube ve Kick aynı tuşlardan.',
        en: 'OBS scenes, live time, bitrate and dropped frames at a glance. Twitch, YouTube and Kick from the same keys.',
      },
    },
    {
      id: 'game',
      pad: { tr: 'Oyun', en: 'Game' },
      color: '#0EA5A4',
      img: 'assets/images/app/hud-cs2.webp',
      title: { tr: 'Oyun HUD', en: 'Game HUD' },
      text: {
        tr: 'Can, zırh, mermi ve skor telefonunda canlı. CS2, GTA V, EA FC ve ekran okumayla her oyun.',
        en: 'Health, armor, ammo and score live on your phone. CS2, GTA V, EA FC and any game through screen reading.',
      },
    },
    {
      id: 'dj',
      pad: { tr: 'DJ', en: 'DJ' },
      color: '#F59E0B',
      img: 'assets/images/app/dj-panels.webp',
      title: { tr: 'DJ mikser', en: 'DJ mixer' },
      text: {
        tr: 'İki deck, döngü, hot cue, EQ, sampler ve kayıt. Müzik klasöründeki şarkılarla hemen çal.',
        en: 'Two decks, loops, hot cues, EQ, sampler and recording. Play straight from your music folder.',
      },
    },
    {
      id: 'ai',
      pad: { tr: 'Yapay zeka', en: 'AI' },
      color: '#E2557A',
      img: 'assets/images/app/ai-claude.webp',
      title: { tr: 'Yapay zeka stüdyosu', en: 'AI studio' },
      text: {
        tr: 'Claude ve Codex kotası, sıfırlanmaya kalan süre ve son sohbet. 25 hazır kod eylemi tek dokunuşta.',
        en: 'Claude and Codex quota, time until reset and the latest chat. 25 ready-made code actions in one tap.',
      },
    },
  ],

  /* "Bu sürümde" bölümü: son eklenenler */
  updates: [
    {
      id: 'dj',
      pro: true,
      img: 'assets/images/app/dj-vinyl.webp',
      img2: 'assets/images/app/dj-panels.webp',
      title: { tr: 'DJ mikser', en: 'DJ mixer' },
      lead: {
        tr: 'Gerçekten çalan iki deck. Plağı çevirerek sar, döngüye al, hot cue bırak, mixini kaydet.',
        en: 'Two decks that actually play. Spin the platter to scrub, loop, drop hot cues and record your mix.',
      },
      points: {
        tr: ['Vuruşa göre döngü (8 – 1/4) ve IN / OUT', '6 hot cue, CUE ve RESET', 'Tiz / orta / bas, filtre, bas güçlendirme, eko', 'Pitch, BPM tahmini ve SYNC', 'Mix kaydı Müzik klasörüne kaydedilir'],
        en: ['Beat loops (8 – 1/4) and IN / OUT', '6 hot cues, CUE and RESET', 'High / mid / low, filter, bass boost, echo', 'Pitch, BPM detection and SYNC', 'Mix recordings saved to your Music folder'],
      },
    },
    {
      id: 'ai',
      pro: true,
      img: 'assets/images/app/ai-claude.webp',
      img2: 'assets/images/app/ai-code.webp',
      title: { tr: 'Yapay zeka stüdyosu', en: 'AI studio' },
      lead: {
        tr: 'Claude, Codex, Antigravity ve Gemini tek profilde. Kota yüzdeleri uydurma değil; bilgisayarındaki gerçek kayıtlardan okunur.',
        en: 'Claude, Codex, Antigravity and Gemini in one profile. Quota numbers are read from the real logs on your PC, not guessed.',
      },
      points: {
        tr: ['5 saatlik ve haftalık sınır, sıfırlanmaya canlı geri sayım', 'Kullanım kredileri ve kalan sıfırlama hakkı', 'Claude Code ve Codex son sohbeti', '25 kod eylemi: test, commit, README, SQL, regex…'],
        en: ['5-hour and weekly limits with a live reset countdown', 'Usage credits and remaining limit resets', 'Latest Claude Code and Codex chat', '25 code actions: tests, commit, README, SQL, regex…'],
      },
    },
    {
      id: 'hud',
      pro: true,
      img: 'assets/images/app/hud-cs2.webp',
      img2: 'assets/images/app/calibrator.webp',
      title: { tr: 'Oyun HUD ve ekran okuma', en: 'Game HUD and screen reading' },
      lead: {
        tr: 'Oyunun can ve mana barlarını bir kez işaretle; oyunu her açtığında TikDeck aynı yerleri kendisi okur.',
        en: 'Mark the health and mana bars once; every time you launch the game TikDeck reads the same spots on its own.',
      },
      points: {
        tr: ['Büyüteç ve yakınlaştırmayla piksel hassasında seçim', 'Barlar, hazır göstergeleri ve sayılar (OCR)', 'CS2 için resmî GSI, yarış oyunları için SimHub', 'Can düşünce yanıp sönen kart ve telefon titreşimi'],
        en: ['Pixel-precise selection with a loupe and zoom', 'Bars, ready indicators and numbers (OCR)', 'Official GSI for CS2, SimHub for racing games', 'Flashing card and phone vibration on low health'],
      },
    },
    {
      id: 'fit',
      pro: false,
      img: 'assets/images/app/fit-portrait.webp',
      img2: 'assets/images/app/phone-stream.webp',
      title: { tr: 'Bağlı cihaz ekranına göre', en: 'Fit to the connected device' },
      lead: {
        tr: 'Telefonun ekran boyutunu bildirir; bilgisayarda düzenlerken telefonun birebir görüntüsünü görürsün. Kayma yok.',
        en: 'Your phone reports its screen size, so you edit on the PC while seeing an exact copy of the phone. Nothing shifts.',
      },
      points: {
        tr: ['Oto, 2, 3, 4, 5 veya 6 sütun; satırlar otomatik', 'Sayfa sayfa düzenleme', 'Telefon dönerse düzen bozulmaz, sorar', 'Ücretsiz planda da var'],
        en: ['Auto, 2, 3, 4, 5 or 6 columns; rows calculated', 'Edit page by page', 'Rotating the phone never breaks the layout', 'Included in the free plan'],
      },
    },
    {
      id: 'auto',
      pro: true,
      img: 'assets/images/app/automations.webp',
      title: { tr: 'Yayın otomasyonları', en: 'Stream automations' },
      lead: {
        tr: 'Takip, abone, bağış veya raid gelince seçtiğin eylemler kendiliğinden çalışır.',
        en: 'When a follow, sub, donation or raid comes in, the actions you picked run on their own.',
      },
      points: {
        tr: ['Yayın başlayınca Discord duyurusu', 'Zamanlı mesajlar ve sohbet komutları', 'Otomatik moderasyon', 'Hedef kutlamaları ve yayın sonu özeti'],
        en: ['Discord announcement when you go live', 'Timed messages and chat commands', 'Auto-moderation', 'Goal celebrations and end-of-stream summary'],
      },
    },
  ],

  /* Entegrasyonlar: kat = filtre */
  integrations: [
    ['OBS Studio', 'stream'], ['Streamlabs', 'stream'], ['Twitch', 'stream'], ['YouTube Live', 'stream'], ['Kick', 'stream'],
    ['Streamer.bot', 'stream'], ['Mix It Up', 'stream'], ['Bağış uyarıları', 'stream'], ['Discord', 'stream'],
    ['CS2 (GSI)', 'game'], ['SimHub', 'game'], ['GTA V', 'game'], ['EA FC', 'game'], ['Knight Online', 'game'], ['Ekran okuma (her oyun)', 'game'],
    ['Spotify', 'media'], ['YouTube / Netflix / Twitch (tarayıcı)', 'media'], ['Voicemeeter', 'media'], ['Windows ses mikseri', 'media'], ['DJ mikser', 'media'],
    ['Claude', 'ai'], ['Codex', 'ai'], ['Antigravity', 'ai'], ['Gemini CLI', 'ai'], ['Ollama', 'ai'], ['MCP sunucusu', 'ai'],
    ['Kısayollar ve makrolar', 'system'], ['Uygulama başlatma', 'system'], ['Klasör ve dosya', 'system'], ['Kilitle / güç', 'system'], ['Sistem izleme', 'system'], ['Akıllı ev', 'system'],
  ],

  /* Yayıncılar bölümü: simülatör metinleri, klasör turu ve otomasyon kuralları */
  stream: {
    pads: [
      { id: 'intro', icon: 'film', color: '#E11D48', tr: 'Intro', en: 'Intro' },
      { id: 'game', icon: 'game', color: '#6366F1', tr: 'Oyun sahnesi', en: 'Game scene' },
      { id: 'chat', icon: 'chat', color: '#7C3AED', tr: 'Sohbet sahnesi', en: 'Chat scene' },
      { id: 'mic', icon: 'mic', color: '#0EA5A4', tr: 'Mikrofon', en: 'Microphone' },
      { id: 'mod', icon: 'shield', color: '#DC2626', tr: 'Spam’i sil', en: 'Remove spam' },
      { id: 'poll', icon: 'poll', color: '#9146FF', tr: 'Anket aç', en: 'Start poll' },
      { id: 'clip', icon: 'scissors', color: '#0B8EF3', tr: 'Klip al', en: 'Clip it' },
      { id: 'brb', icon: 'coffee', color: '#D97706', tr: 'Ara ver', en: 'Be right back' },
    ],
    scenes: { intro: 'Intro', game: { tr: 'Oyun', en: 'Game' }, chat: { tr: 'Sohbet', en: 'Just Chatting' }, brb: { tr: 'Ara', en: 'BRB' } },
    chat: [
      ['Zeynep', '#f472b6', { tr: 'selam herkese 👋', en: 'hi everyone 👋' }],
      ['burak_tr', '#38bdf8', { tr: 'bu seed çok iyi', en: 'this seed is great' }],
      ['CanGamer', '#34d399', { tr: 'creeper arkanda!!', en: 'creeper behind you!!' }],
      ['ece.k', '#facc15', { tr: 'hangi shader paketini kullanıyorsun?', en: 'which shader pack is that?' }],
      ['Mert', '#a78bfa', { tr: 'elmas buldun mu', en: 'found diamonds yet?' }],
      ['deniz_44', '#fb923c', { tr: 'GG', en: 'GG' }],
      ['Elif', '#f87171', { tr: 'YouTube’dan selamlar', en: 'hello from YouTube' }],
      ['xBaran', '#4ade80', { tr: 'Kick ailesi burada', en: 'Kick fam is here' }],
    ],
    spam: ['b0t_izle', { tr: 'BEDAVA İZLEYİCİ 👉 fr33-viewz.xyz', en: 'FREE VIEWERS 👉 fr33-viewz.xyz' }],
    events: [
      { kind: 'follow', who: 'ayse_k', tr: 'takip etti', en: 'followed' },
      { kind: 'donation', who: 'Zeynep', amount: '150 TL', tr: 'bağış yaptı', en: 'donated', note: { tr: 'Hardcore modda ölme!', en: 'Don’t die in hardcore!' } },
      { kind: 'sub', who: 'Mert', tr: '7 aydır abone', en: 'subscribed for 7 months' },
      { kind: 'raid', who: 'KomşuYayıncı', amount: '38', tr: 'izleyiciyle raid attı', en: 'raided with viewers' },
      { kind: 'follow', who: 'yeni_kick', tr: 'Kick’te takip etti', en: 'followed on Kick' },
    ],
    text: {
      tr: {
        program: 'Yayın programı', live: 'CANLI', viewers: 'izleyici', chat: 'Sohbet', scenes: 'Sahneler', mic: 'Mikrofon', muted: 'Sessiz',
        log: 'TikDeck otomasyonları', ready: 'Hazır. Olay bekleniyor…',
        introTitle: 'Yayın başlıyor', introSub: 'Gece Minecraft yayını',
        brbTitle: 'Birazdan dönüyorum', chatTitle: 'Sohbet zamanı',
        pollQ: 'Sıradaki biyom?', pollA: ['Nether', 'End', 'Okyanus'],
        clipSaved: 'Son 30 saniye klip olarak kaydedildi',
        modDone: 'b0t_izle 10 dk susturuldu, mesajı silindi',
        autoMod: 'Otomatik moderasyon: link içeren mesaj silindi',
        thanks: function (w) { return 'Hoş geldin ' + w + ', takibin için teşekkürler!'; },
        logFollow: function (w) { return 'Yeni takipçi → sohbete teşekkür yazıldı (' + w + ')'; },
        logDonation: function (w, a) { return a + ' bağış → kutlama sesi ve ekranda uyarı (' + w + ')'; },
        logSub: function (w) { return 'Abonelik → abone duvarı güncellendi (' + w + ')'; },
        logRaid: function (w) { return 'Raid → shoutout gönderildi (' + w + ')'; },
        logScene: function (n) { return 'Sahne değişti: ' + n; },
        logMic: function (on) { return on ? 'Mikrofon açıldı' : 'Mikrofon kapatıldı'; },
        logPoll: 'Twitch anketi açıldı (2 dk)',
        logIntro: 'Intro videosu oynatıldı, sonra Oyun sahnesine geçildi',
        hint: 'Telefondaki tuşlara bas. Olaylar kendi gelir, otomasyonlar cevaplar.',
      },
      en: {
        program: 'Streaming software', live: 'LIVE', viewers: 'viewers', chat: 'Chat', scenes: 'Scenes', mic: 'Microphone', muted: 'Muted',
        log: 'TikDeck automations', ready: 'Ready. Waiting for events…',
        introTitle: 'Stream starting', introSub: 'Late-night Minecraft stream',
        brbTitle: 'Be right back', chatTitle: 'Just chatting',
        pollQ: 'Next biome?', pollA: ['Nether', 'End', 'Ocean'],
        clipSaved: 'Last 30 seconds saved as a clip',
        modDone: 'b0t_izle timed out for 10 min, message removed',
        autoMod: 'Auto-moderation: message with a link removed',
        thanks: function (w) { return 'Welcome ' + w + ', thanks for the follow!'; },
        logFollow: function (w) { return 'New follower → thank-you sent to chat (' + w + ')'; },
        logDonation: function (w, a) { return a + ' donation → celebration sound and alert (' + w + ')'; },
        logSub: function (w) { return 'Subscription → sub wall updated (' + w + ')'; },
        logRaid: function (w) { return 'Raid → shoutout sent (' + w + ')'; },
        logScene: function (n) { return 'Scene switched: ' + n; },
        logMic: function (on) { return on ? 'Microphone on' : 'Microphone muted'; },
        logPoll: 'Twitch poll started (2 min)',
        logIntro: 'Intro video played, then switched to the Game scene',
        hint: 'Press the keys on the phone. Events arrive on their own and automations answer them.',
      },
    },
    folders: [
      {
        name: { tr: 'Yayın', en: 'Stream' }, img: 'assets/images/app/folder-yayin.webp',
        title: { tr: 'Yayının kontrol paneli', en: 'Your stream’s control panel' },
        points: {
          tr: ['Canlı süre, bitrate, kopan kare ve ağ sağlığı tek bakışta', 'Sahne geçişi, mikrofon, kamera ve masaüstü sesi', 'Klip kaydı (replay buffer) ve sanal kamera', 'Acil durdur: yayını ve kaydı tek tuşla keser'],
          en: ['Live time, bitrate, dropped frames and network health at a glance', 'Scene switching, mic, camera and desktop audio', 'Replay buffer clips and virtual camera', 'Emergency stop ends the stream and recording with one key'],
        },
      },
      {
        name: { tr: 'Twitch', en: 'Twitch' }, img: 'assets/images/app/folder-twitch.webp',
        title: { tr: 'Twitch kanalın canlı', en: 'Your Twitch channel, live' },
        points: {
          tr: ['Anlık izleyici, takipçi, abone ve bits kartları', 'Son olaylar akışı, takipçi hedefi ve soru-cevap kutusu', 'Klip al, işaretçi koy, başlık ve kategori değiştir', 'Reklam, shoutout ve raid tek dokunuşla'],
          en: ['Live viewers, followers, subs and bits cards', 'Recent events feed, follower goal and Q&A box', 'Clip, add a marker, change title and category', 'Ads, shoutout and raid with one tap'],
        },
      },
      {
        name: { tr: 'Sohbet & Mod', en: 'Chat & Mod' }, img: 'assets/images/app/folder-sohbet.webp',
        title: { tr: 'Sohbeti telefondan oku ve yönet', en: 'Read and run chat from your phone' },
        points: {
          tr: ['Canlı sohbet, soru soranlar ve bahsedenler vurgulu', 'Yavaş mod, takipçi modu, emote modu aç-kapa', 'Sohbeti temizle, son yazanı sustur, sohbeti kilitle', 'Anket ve çekiliş kartı: katılımcıyı gör, kazananı çek'],
          en: ['Live chat with questions and mentions highlighted', 'Toggle slow, follower-only and emote-only modes', 'Clear chat, time out the last sender, lock chat', 'Poll and giveaway cards: see entrants, draw a winner'],
        },
      },
      {
        name: { tr: 'YouTube & Kick', en: 'YouTube & Kick' }, img: 'assets/images/app/folder-youtube-kick.webp',
        title: { tr: 'Çoklu yayında tek sohbet', en: 'One chat for multistreaming' },
        points: {
          tr: ['YouTube ve Kick izleyici, abone, beğeni kartları', 'Twitch, YouTube ve Kick mesajları tek kutuda', 'Super Chat ve Kick olayları ayrı akışlarda', 'Başlık değiştir, mesaj gönder, YouTube kotasını izle'],
          en: ['YouTube and Kick viewers, subscribers and likes', 'Twitch, YouTube and Kick messages in one box', 'Super Chats and Kick events in their own feeds', 'Change titles, send messages, watch your YouTube quota'],
        },
      },
      {
        name: { tr: 'Sahne & Medya', en: 'Scenes & Media' }, img: 'assets/images/app/folder-sahne.webp',
        title: { tr: 'Intro, geçiş ve efektler', en: 'Intros, transitions and effects' },
        points: {
          tr: ['Intro, outro ve “birazdan dönüyorum” videoları', 'Yayında görsel, yazı ya da animasyon göster', 'Stinger geçişi ve ses efekti tuşları', 'Kayıt kontrolü ve müzik çalar'],
          en: ['Intro, outro and be-right-back videos', 'Show an image, text or animation on stream', 'Stinger transitions and sound-effect keys', 'Recording controls and a music player'],
        },
      },
      {
        name: { tr: 'Bağış & Köprüler', en: 'Donations & Bridges' }, img: 'assets/images/app/folder-bagis.webp',
        title: { tr: 'Bağışlar ve diğer araçların', en: 'Donations and your other tools' },
        points: {
          tr: ['Bağış toplamı, hedef ve son bağışlar (Streamlabs, StreamElements)', 'Streamer.bot eylemleri ve Voicemeeter kanalları', 'Otomatik moderasyon ve zamanlı mesajları aç-kapa', 'Yayın sonu özeti tek dokunuşla'],
          en: ['Donation total, goal and recent donations (Streamlabs, StreamElements)', 'Streamer.bot actions and Voicemeeter strips', 'Toggle auto-moderation and timed messages', 'End-of-stream summary with one tap'],
        },
      },
    ],
    rules: [
      { when: { tr: 'Yeni takipçi', en: 'New follower' }, then: { tr: 'Sohbete teşekkür yaz, alarm sesi çal', en: 'Thank them in chat, play an alert sound' } },
      { when: { tr: '100 TL üstü bağış', en: 'Donation over a set amount' }, then: { tr: 'Kutlama sahnesine geç, ses efekti çal', en: 'Switch to a celebration scene, play a sound' } },
      { when: { tr: 'Yayın başladı', en: 'Stream started' }, then: { tr: 'Discord’a duyuru gönder, istatistikleri sıfırla', en: 'Announce on Discord, reset session stats' } },
      { when: { tr: 'Sohbette link ya da spam', en: 'Link or spam in chat' }, then: { tr: 'Mesajı sil, yazanı sustur', en: 'Delete it, time out the sender' } },
      { when: { tr: 'Her 15 dakikada bir', en: 'Every 15 minutes' }, then: { tr: 'Sohbete Discord bağlantısını yaz', en: 'Post your Discord link in chat' } },
      { when: { tr: '!discord komutu', en: 'The !discord command' }, then: { tr: 'Otomatik cevap ver', en: 'Reply automatically' } },
      { when: { tr: 'Kare kaybı ya da sessiz mikrofon', en: 'Dropped frames or a silent mic' }, then: { tr: 'Telefonda uyarı göster', en: 'Warn you on the phone' } },
      { when: { tr: 'Yayın bitti', en: 'Stream ended' }, then: { tr: 'Kaydı durdur, özeti Discord’a gönder', en: 'Stop recording, post the summary to Discord' } },
    ],
  },

  faq: [
    {
      q: { tr: 'TikDeck ücretsiz mi?', en: 'Is TikDeck free?' },
      a: {
        tr: 'Evet, ücretsiz planla başlarsın: klasör başına 6 tuş, temel medya ve ses kontrolü, kısayollar, 1 oyun için ekran okuma ve bağlı cihaz ekranına göre düzen. Sınırsız tuş ve profil, yayın otomasyonları, DJ mikser, yapay zeka stüdyosu ve oyun HUD için PRO gerekir.',
        en: 'Yes, you start on the free plan: 6 keys per folder, basic media and volume control, shortcuts, screen reading for one game and fit-to-device layout. Unlimited keys and profiles, stream automations, the DJ mixer, AI studio and game HUD need PRO.',
      },
    },
    {
      q: { tr: 'Telefonuma ne kurmam gerekiyor?', en: 'What do I install on my phone?' },
      a: {
        tr: 'Android uygulamasını kurabilir ya da hiçbir şey kurmadan telefonun tarayıcısından QR kodu okutarak bağlanabilirsin. iPhone tarayıcıdan çalışır.',
        en: 'Install the Android app, or connect without installing anything by scanning the QR code with your phone browser. iPhone works through the browser.',
      },
    },
    {
      q: { tr: 'Aynı Wi-Fi’da olmak zorunda mıyım?', en: 'Do I have to be on the same Wi-Fi?' },
      a: {
        tr: 'Hayır. Aynı ağda en hızlısıdır; USB (ADB) ile kablolu, uzak bağlantıyla da farklı ağdan kullanabilirsin.',
        en: 'No. The same network is fastest; you can also use USB (ADB) or connect remotely from another network.',
      },
    },
    {
      q: { tr: 'Oyunlarda ban riski var mı?', en: 'Can I get banned in games?' },
      a: {
        tr: 'TikDeck oyunun belleğine dokunmaz; ekran görüntüsünü okur ve senin bastığın tuşu gönderir. Yine de bazı hile korumaları programın gönderdiği tuşu fark edebilir. Can düşünce kendiliğinden pot basmak gibi otomatik oynama yoktur ve eklenmeyecek; bu oyun kurallarına aykırıdır.',
        en: 'TikDeck never touches game memory; it reads the screen and sends the key you press. Some anti-cheat systems can still notice keys sent by a program. There is no automatic play such as drinking a potion on low health, and there won’t be: it breaks game rules.',
      },
    },
    {
      q: { tr: 'Yapay zeka kotaları nereden geliyor?', en: 'Where do the AI quota numbers come from?' },
      a: {
        tr: 'Bilgisayarındaki Claude Code ve Codex kayıtlarından. İstersen claude.ai oturum anahtarını ekleyip anlık kota, kredi ve sıfırlama hakkını da görebilirsin. Anahtar yalnızca bilgisayarında kalır.',
        en: 'From the Claude Code and Codex logs on your PC. You can optionally add your claude.ai session key for live quota, credits and limit resets. The key never leaves your PC except to claude.ai.',
      },
    },
    {
      q: { tr: 'Hangi Windows sürümlerinde çalışır?', en: 'Which Windows versions are supported?' },
      a: { tr: 'Windows 10 ve Windows 11, 64 bit.', en: 'Windows 10 and Windows 11, 64-bit.' },
    },
  ],
};
