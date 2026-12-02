/* TikDeck sitesi — etkileşimler, dil, sürüm bilgisi. Saf JS, bağımlılık yok. */
(function () {
  'use strict';

  var CFG = window.TIKDECK_CONFIG || {};
  var I18N = window.TIKDECK_I18N || { dictionaries: {} };
  var C = window.TIKDECK_CONTENT || { modes: [], updates: [], integrations: [], faq: [] };
  var STORAGE_KEY = 'tikdeck_site_lang';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var state = { lang: 'tr', release: {}, mode: 0, update: 0, updateAlt: false, cols: 'auto', period: 'y', filter: 'all', query: '' };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var L = function (obj) { return obj ? obj[state.lang] || obj.tr : ''; };
  function t(key, fallback) {
    var d = (I18N.dictionaries || {})[state.lang] || {};
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : fallback;
  }
  function storageGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function storageSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* yok say */ } }

  /* ---------------- Dil ---------------- */
  var originals = new Map();
  var originalAria = new Map();
  var originalPh = new Map();
  $$('[data-i18n]').forEach(function (el) { originals.set(el, el.textContent); });
  $$('[data-i18n-aria]').forEach(function (el) { originalAria.set(el, el.getAttribute('aria-label')); });
  $$('[data-i18n-placeholder]').forEach(function (el) { originalPh.set(el, el.getAttribute('placeholder')); });

  function detectLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'tr' || q === 'en') return q;
    var saved = storageGet(STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
    return (navigator.language || 'tr').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  }

  function applyLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'tr';
    document.documentElement.lang = state.lang;
    originals.forEach(function (orig, el) { el.textContent = state.lang === 'tr' ? orig : t(el.getAttribute('data-i18n'), orig); });
    originalAria.forEach(function (orig, el) { el.setAttribute('aria-label', state.lang === 'tr' ? orig : t(el.getAttribute('data-i18n-aria'), orig)); });
    originalPh.forEach(function (orig, el) { el.setAttribute('placeholder', state.lang === 'tr' ? orig : t(el.getAttribute('data-i18n-placeholder'), orig)); });
    var meta = (I18N.meta || {})[state.lang];
    if (meta) {
      document.title = meta.title;
      var d = $('meta[name="description"]');
      if (d) d.setAttribute('content', meta.description);
    }
    var btn = $('#lang-toggle');
    if (btn) btn.textContent = state.lang === 'tr' ? 'EN' : 'TR';
    renderPads();
    showMode(state.mode, true);
    renderExplorer();
    renderFit();
    renderIntegrations();
    renderPrice();
    renderFaq();
    renderRelease();
    renderAndroid();
  }

  /* ---------------- Menü ---------------- */
  function initMenu() {
    var btn = $('#menu-btn');
    var nav = $('#nav');
    var set = function (open) {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? t('a11y.menuClose', 'Menüyü kapat') : t('a11y.menu', 'Menüyü aç'));
    };
    btn.addEventListener('click', function () { set(!nav.classList.contains('is-open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });

    var top = $('.top');
    var onScroll = function () { top.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!('IntersectionObserver' in window)) return;
    var links = $$('.nav a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || !map[en.target.id]) return;
        links.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        map[en.target.id].classList.add('is-active');
        map[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Hero: telefon → ekran ---------------- */
  var ICONS = {
    stream: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></svg>',
    game: '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 12h.01M18 14h.01"/></svg>',
    dj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/></svg>',
    ai: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
  };
  var autoTimer = null;
  var userTookOver = false;

  function renderPads() {
    var wrap = $('#rig-pads');
    if (!wrap) return;
    wrap.innerHTML = '';
    C.modes.forEach(function (m, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pad';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === state.mode));
      b.setAttribute('aria-controls', 'rig-img');
      b.style.setProperty('--c', m.color);
      b.innerHTML = ICONS[m.id] || '';
      var s = document.createElement('span');
      s.textContent = L(m.pad);
      b.appendChild(s);
      b.addEventListener('click', function () {
        userTookOver = true;
        stopAuto();
        press(i);
      });
      b.addEventListener('keydown', function (e) {
        var n = C.modes.length;
        var to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : -1;
        if (to < 0) return;
        e.preventDefault();
        userTookOver = true;
        stopAuto();
        press(to);
        wrap.children[to].focus();
      });
      wrap.appendChild(b);
    });
  }

  function pulse(done) {
    var path = $('#wire-path');
    var dot = $('#wire-pulse');
    var wire = $('.rig-wire');
    if (!path || !dot || reduceMotion || !wire || getComputedStyle(wire).display === 'none') return done();
    var len = path.getTotalLength();
    var start = null;
    var dur = 340;
    dot.style.opacity = '1';
    function step(ts) {
      if (!start) start = ts;
      var k = Math.min(1, (ts - start) / dur);
      var p = path.getPointAtLength(len * k);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
      if (k < 1) requestAnimationFrame(step);
      else {
        dot.style.opacity = '0';
        done();
      }
    }
    requestAnimationFrame(step);
  }

  function press(i) {
    var pads = $$('#rig-pads .pad');
    var pad = pads[i];
    if (pad) {
      pad.classList.add('is-pressed');
      setTimeout(function () { pad.classList.remove('is-pressed'); }, 140);
    }
    pads.forEach(function (p, k) { p.setAttribute('aria-selected', String(k === i)); });
    pulse(function () { showMode(i); });
  }

  function showMode(i, instant) {
    state.mode = i;
    var m = C.modes[i];
    if (!m) return;
    var img = $('#rig-img');
    var swap = function () {
      img.src = m.img;
      img.alt = L(m.title);
      $('#rig-title').textContent = L(m.title);
      $('#rig-text').textContent = L(m.text);
      img.classList.remove('is-swapping');
    };
    if (instant || reduceMotion) return swap();
    img.classList.add('is-swapping');
    setTimeout(swap, 180);
  }

  function startAuto() {
    if (reduceMotion || userTookOver) return;
    stopAuto();
    autoTimer = setInterval(function () { press((state.mode + 1) % C.modes.length); }, 4200);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }
  function initRig() {
    // Görselleri önceden yükle ki geçişte boşluk olmasın
    C.modes.forEach(function (m) { var im = new Image(); im.src = m.img; });
    var rig = $('#rig');
    if (!rig || !('IntersectionObserver' in window)) return startAuto();
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) startAuto();
      else stopAuto();
    }).observe(rig);
    rig.addEventListener('mouseenter', stopAuto);
    rig.addEventListener('mouseleave', startAuto);
  }

  /* ---------------- Yenilikler gezgini ---------------- */
  function renderExplorer() {
    var tabs = $('#explorer-tabs');
    if (!tabs) return;
    tabs.innerHTML = '';
    C.updates.forEach(function (u, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ex-tab';
      b.id = 'ex-tab-' + u.id;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(i === state.update));
      b.setAttribute('aria-controls', 'explorer-panel');
      b.textContent = L(u.title);
      var tag = document.createElement('span');
      tag.className = u.pro ? 'tag-pro' : 'tag-free';
      tag.textContent = u.pro ? 'PRO' : state.lang === 'tr' ? 'Ücretsiz' : 'Free';
      b.appendChild(tag);
      b.addEventListener('click', function () {
        state.update = i;
        state.updateAlt = false;
        renderExplorer();
      });
      b.addEventListener('keydown', function (e) {
        var n = C.updates.length;
        var to = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? (i - 1 + n) % n : -1;
        if (to < 0) return;
        e.preventDefault();
        state.update = to;
        state.updateAlt = false;
        renderExplorer();
        tabs.children[to].focus();
      });
      tabs.appendChild(b);
    });
    var u = C.updates[state.update];
    $('#explorer-panel').setAttribute('aria-labelledby', 'ex-tab-' + u.id);
    var img = $('#ex-img');
    var src = state.updateAlt && u.img2 ? u.img2 : u.img;
    img.src = src;
    img.alt = L(u.title);
    img.classList.toggle('is-portrait', /phone-stream/.test(src));
    var sw = $('#ex-swap');
    sw.hidden = !u.img2;
    $('#ex-title').textContent = L(u.title);
    $('#ex-lead').textContent = L(u.lead);
    var ul = $('#ex-points');
    ul.innerHTML = '';
    (u.points[state.lang] || u.points.tr).forEach(function (p) {
      var li = document.createElement('li');
      li.textContent = p;
      ul.appendChild(li);
    });
  }
  function initExplorer() {
    var sw = $('#ex-swap');
    if (sw) sw.addEventListener('click', function () { state.updateAlt = !state.updateAlt; renderExplorer(); });
    C.updates.forEach(function (u) { [u.img, u.img2].forEach(function (s) { if (s) { var im = new Image(); im.src = s; } }); });
  }

  /* ---------------- Telefonuna göre (uygulamadaki formülün aynısı) ---------------- */
  var PAD_COLORS = ['#6366F1', '#6366F1', '#0EA5A4', '#F59E0B', '#E2557A', '#0B8EF3', '#6366F1', '#334155'];
  // 393 × 852 bir telefonda ızgara alanı (üst satır, sayfa noktaları ve alt çubuk çıkınca)
  var CANVAS = { w: 393, h: 852 - 36 - 16 - 54 };
  var BUTTONS = 30;
  function grid(choice) {
    var innerW = CANVAS.w - 20;
    var innerH = CANVAS.h - 20;
    var autoCols = Math.max(2, Math.min(5, Math.floor((innerW + 10) / 102) || 2));
    var cols = choice === 'auto' ? autoCols : choice;
    var gap = cols >= 5 ? 8 : 10;
    var cellW = (innerW - gap * (cols - 1)) / cols;
    var rows = Math.max(1, Math.floor((innerH + gap) / (cellW + gap)));
    return { cols: cols, rows: rows, autoCols: autoCols, pages: Math.ceil(BUTTONS / (cols * rows)) };
  }
  function renderFit() {
    var seg = $('#fit-seg');
    if (!seg) return;
    var auto = grid('auto');
    seg.innerHTML = '';
    ['auto', 2, 3, 4, 5, 6].forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(c === state.cols));
      b.textContent = c === 'auto' ? (state.lang === 'tr' ? 'Oto' : 'Auto') + ' (' + auto.autoCols + ')' : String(c);
      b.addEventListener('click', function () { state.cols = c; renderFit(); });
      seg.appendChild(b);
    });
    var g = grid(state.cols);
    $('#fit-readout').textContent =
      state.lang === 'tr'
        ? g.cols + ' sütun × ' + g.rows + ' satır. ' + BUTTONS + ' tuş ' + g.pages + ' sayfaya sığıyor.'
        : g.cols + ' columns × ' + g.rows + ' rows. ' + BUTTONS + ' keys fit on ' + g.pages + ' pages.';
    var box = $('#fit-grid');
    box.style.gridTemplateColumns = 'repeat(' + g.cols + ', 1fr)';
    box.style.gridTemplateRows = 'repeat(' + g.rows + ', 1fr)';
    box.innerHTML = '';
    for (var i = 0; i < g.cols * g.rows; i++) {
      var s = document.createElement('span');
      s.style.setProperty('--c', PAD_COLORS[i % PAD_COLORS.length]);
      box.appendChild(s);
    }
    var dots = $('#fit-dots');
    dots.innerHTML = '';
    for (var p = 0; p < g.pages; p++) {
      var d = document.createElement('i');
      if (p === 0) d.className = 'on';
      dots.appendChild(d);
    }
  }

  /* ---------------- Entegrasyonlar ---------------- */
  var EN_NAMES = {
    'Bağış uyarıları': 'Donation alerts',
    'Ekran okuma (her oyun)': 'Screen reading (any game)',
    'YouTube / Netflix / Twitch (tarayıcı)': 'YouTube / Netflix / Twitch (browser)',
    'Windows ses mikseri': 'Windows volume mixer',
    'DJ mikser': 'DJ mixer',
    'MCP sunucusu': 'MCP server',
    'Kısayollar ve makrolar': 'Shortcuts and macros',
    'Uygulama başlatma': 'Launch apps',
    'Klasör ve dosya': 'Folders and files',
    'Kilitle / güç': 'Lock / power',
    'Sistem izleme': 'System monitoring',
    'Akıllı ev': 'Smart home',
  };
  function renderIntegrations() {
    var ul = $('#int-list');
    if (!ul) return;
    var q = state.query.trim().toLocaleLowerCase(state.lang === 'tr' ? 'tr-TR' : 'en-US');
    ul.innerHTML = '';
    var shown = 0;
    C.integrations.forEach(function (it) {
      var name = state.lang === 'en' && EN_NAMES[it[0]] ? EN_NAMES[it[0]] : it[0];
      if (state.filter !== 'all' && it[1] !== state.filter) return;
      if (q && name.toLocaleLowerCase().indexOf(q) === -1 && it[0].toLocaleLowerCase('tr-TR').indexOf(q) === -1) return;
      var li = document.createElement('li');
      li.setAttribute('data-c', it[1]);
      li.textContent = name;
      ul.appendChild(li);
      shown++;
    });
    $('#int-empty').hidden = shown > 0;
  }
  function initIntegrations() {
    var input = $('#int-search');
    if (input) input.addEventListener('input', function () { state.query = input.value; renderIntegrations(); });
    $$('#int-filters button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.filter = b.getAttribute('data-f');
        $$('#int-filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        renderIntegrations();
      });
    });
  }

  /* ---------------- PRO fiyatları ---------------- */
  var PRICES = {
    m: { tr: '89 ₺', en: '$3.99', unit: 'pro.unitM', note: 'pro.noteM', trUnit: '/ ay', trNote: 'İstediğin zaman iptal edebilirsin.' },
    y: { tr: '699 ₺', en: '$29.99', unit: 'pro.unitY', note: 'pro.noteY', trUnit: '/ yıl', trNote: 'Aylık 58 ₺’ye gelir.' },
    l: { tr: '1.499 ₺', en: '$59.99', unit: 'pro.unitL', note: 'pro.noteL', trUnit: 'tek sefer', trNote: 'Bir kez öde, gelecekteki tüm güncellemeler dahil.' },
  };
  function renderPrice() {
    var p = PRICES[state.period];
    if (!$('#pro-price')) return;
    $('#pro-price').textContent = p[state.lang];
    $('#pro-unit').textContent = state.lang === 'tr' ? p.trUnit : t(p.unit, p.trUnit);
    $('#pro-note').textContent = state.lang === 'tr' ? p.trNote : t(p.note, p.trNote);
    $$('#pro-period button').forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-p') === state.period)); });
  }
  function initPrice() {
    $$('#pro-period button').forEach(function (b) {
      b.addEventListener('click', function () { state.period = b.getAttribute('data-p'); renderPrice(); });
    });
  }

  /* ---------------- SSS ---------------- */
  function renderFaq() {
    var box = $('#faq');
    if (!box) return;
    var open = $$('details', box).map(function (d) { return d.open; });
    box.innerHTML = '';
    C.faq.forEach(function (f, i) {
      var d = document.createElement('details');
      if (open[i]) d.open = true;
      var s = document.createElement('summary');
      s.textContent = L(f.q);
      var p = document.createElement('p');
      p.textContent = L(f.a);
      d.appendChild(s);
      d.appendChild(p);
      box.appendChild(d);
    });
  }

  /* ---------------- İndirme / sürüm ---------------- */
  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    try { return d.toLocaleDateString(state.lang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { return iso; }
  }
  function formatSize(bytes) {
    if (!bytes) return '';
    var mb = bytes / (1024 * 1024);
    return (mb >= 10 ? Math.round(mb) : mb.toFixed(1)) + ' MB';
  }
  function setLink(a, url) {
    if (!a) return;
    if (url) {
      a.href = url;
      a.classList.remove('is-disabled');
      a.removeAttribute('aria-disabled');
      a.rel = 'noopener';
    } else {
      a.href = '#indir';
      a.classList.add('is-disabled');
      a.setAttribute('aria-disabled', 'true');
    }
  }
  function renderRelease() {
    var r = state.release;
    var set = function (k, v) { var el = $('[data-release="' + k + '"]'); if (el) el.textContent = v || '—'; };
    set('version', r.version ? (String(r.version).charAt(0).toLowerCase() === 'v' ? r.version : 'v' + r.version) : '');
    set('fileSize', r.fileSize);
    set('releaseDate', formatDate(r.releaseDate));
    var win = $('#dl-windows');
    setLink(win, r.windowsDownloadUrl);
    var lbl = win && $('.dl-label', win);
    if (lbl) lbl.textContent = r.windowsDownloadUrl ? t('dl.windows', 'Windows için indir') : t('dl.soon', 'Yakında indirilebilir');
    if (lbl && state.lang === 'tr') lbl.textContent = r.windowsDownloadUrl ? 'Windows için indir' : 'Yakında indirilebilir';
    var hero = $('#hero-dl');
    if (hero && r.windowsDownloadUrl) hero.href = r.windowsDownloadUrl;
    var file = $('#dl-file');
    if (file) {
      file.hidden = !r.fileName;
      file.textContent = r.fileName || '';
    }
    var rel = $('#dl-releases');
    if (rel && r.githubRepo) {
      rel.hidden = false;
      rel.href = 'https://github.com/' + r.githubRepo + '/releases';
      rel.target = '_blank';
      rel.rel = 'noopener';
    }
  }
  function renderAndroid() {
    var a = $('#dl-android');
    if (!a) return;
    var conf = CFG.android || {};
    var url = conf.apkUrl || conf.playStoreUrl || '';
    setLink(a, url);
    var l = $('.dl-label', a);
    if (!l) return;
    if (!url) l.textContent = state.lang === 'tr' ? 'Android uygulaması yakında' : t('dl.soonShort', 'Coming soon');
    else if (conf.apkUrl) l.textContent = state.lang === 'tr' ? 'Android APK indir' : t('dl.downloadApk', 'Download Android APK');
    else l.textContent = state.lang === 'tr' ? "Google Play'den edin" : t('dl.playStore', 'Get it on Google Play');
  }
  function fetchLatestRelease() {
    var r = state.release;
    if (!r.githubRepo || r.autoFetchLatest === false || !window.fetch) return;
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
    fetch('https://api.github.com/repos/' + r.githubRepo + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        clearTimeout(timer);
        if (!data) return;
        var pattern;
        try { pattern = new RegExp(r.assetPattern || '\\.exe$', 'i'); } catch (e) { pattern = /\.exe$/i; }
        var asset = (data.assets || []).filter(function (a) { return pattern.test(a.name); })[0];
        // Son sürümde kurulum dosyası varsa o kullanılır; yoksa site-config'teki değerler kalır.
        if (!asset) return;
        r.version = data.tag_name || data.name || r.version;
        r.releaseDate = data.published_at || r.releaseDate;
        r.windowsDownloadUrl = asset.browser_download_url;
        r.fileSize = formatSize(asset.size);
        r.fileName = asset.name;
        renderRelease();
      })
      .catch(function () { clearTimeout(timer); });
  }

  /* ---------------- Başlat ---------------- */
  function init() {
    state.release = Object.assign({}, CFG.release || {});
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
    var Lk = CFG.links || {};
    $$('[data-link="email"]').forEach(function (a) { if (Lk.contactEmail) { a.href = 'mailto:' + Lk.contactEmail; a.hidden = false; } });
    $$('.is-disabled').forEach(function (a) { a.addEventListener('click', function (e) { if (a.classList.contains('is-disabled')) e.preventDefault(); }); });
    $('#lang-toggle').addEventListener('click', function () {
      var next = state.lang === 'tr' ? 'en' : 'tr';
      storageSet(STORAGE_KEY, next);
      applyLang(next);
    });
    initMenu();
    initExplorer();
    initIntegrations();
    initPrice();
    applyLang(detectLang());
    initRig();
    fetchLatestRelease();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
