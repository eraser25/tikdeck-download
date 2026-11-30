/* TikDeck — site davranışları (framework yok) */
(function () {
  'use strict';

  var CFG = window.TIKDECK_CONFIG || {};
  var I18N = window.TIKDECK_I18N || { defaultLang: 'tr', dictionaries: {}, meta: {} };
  var SUPPORTED = ['tr', 'en'];
  var STORAGE_KEY = 'tikdeck_site_lang';
  var state = { lang: I18N.defaultLang || 'tr', release: {} };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  document.documentElement.classList.remove('no-js');

  function t(key, fallback) {
    var d = I18N.dictionaries[state.lang] || {};
    if (Object.prototype.hasOwnProperty.call(d, key)) return d[key];
    var tr = I18N.dictionaries.tr || {};
    if (state.lang === 'tr' && Object.prototype.hasOwnProperty.call(tr, key)) return tr[key];
    return fallback;
  }

  function storageGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function storageSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* yok say */ } }

  /* ---------------- i18n ---------------- */
  var originals = new Map();
  $$('[data-i18n]').forEach(function (el) { originals.set(el, el.textContent); });
  var originalAria = new Map();
  $$('[data-i18n-aria]').forEach(function (el) { originalAria.set(el, el.getAttribute('aria-label')); });

  function detectLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && SUPPORTED.indexOf(q) !== -1) return q;
    var s = storageGet(STORAGE_KEY);
    if (s && SUPPORTED.indexOf(s) !== -1) return s;
    // Tarayıcı diline göre otomatik geçiş kapalı: arama motorları Türkçe içeriği,
    // İngilizceyi ise ?lang=en adresinde görür (hreflang ile tanımlı).
    return I18N.defaultLang || 'tr';
  }

  function applyLang(lang) {
    state.lang = SUPPORTED.indexOf(lang) !== -1 ? lang : 'tr';
    document.documentElement.lang = state.lang;

    originals.forEach(function (orig, el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = state.lang === 'tr' ? orig : t(key, orig);
    });
    originalAria.forEach(function (orig, el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', state.lang === 'tr' ? orig : t(key, orig));
    });

    var meta = (I18N.meta || {})[state.lang];
    if (meta) {
      document.title = meta.title;
      var md = $('meta[name="description"]');
      if (md) md.setAttribute('content', meta.description);
    }

    var cur = $('.lang-current');
    if (cur) cur.textContent = state.lang.toUpperCase();
    $$('#lang-menu [data-lang]').forEach(function (li) {
      li.setAttribute('aria-selected', String(li.getAttribute('data-lang') === state.lang));
    });

    renderSlots();
    renderVideo();
    renderRelease();
    renderAndroid();
    syncMenuAria();
  }

  /* ---------------- Dil menüsü ---------------- */
  function initLangMenu() {
    var btn = $('.lang-btn');
    var menu = $('#lang-menu');
    if (!btn || !menu) return;
    var items = $$('[data-lang]', menu);

    function open() {
      menu.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      var sel = items.filter(function (i) { return i.getAttribute('aria-selected') === 'true'; })[0] || items[0];
      sel.focus();
    }
    function close(focusBtn) {
      menu.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      if (focusBtn) btn.focus();
    }
    function choose(li) {
      var lang = li.getAttribute('data-lang');
      storageSet(STORAGE_KEY, lang);
      applyLang(lang);
      close(true);
    }

    btn.addEventListener('click', function () { menu.hidden ? open() : close(false); });
    items.forEach(function (li, idx) {
      li.addEventListener('click', function () { choose(li); });
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(li); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx - 1 + items.length) % items.length].focus(); }
        else if (e.key === 'Escape') { close(true); }
        else if (e.key === 'Tab') { close(false); }
      });
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !e.target.closest('.lang-switch')) close(false);
    });
  }

  /* ---------------- Mobil menü ---------------- */
  var menuBtn = $('.menu-toggle');
  var mobileMenu = $('#mobile-menu');

  function syncMenuAria() {
    if (!menuBtn) return;
    var openNow = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-label', openNow ? t('a11y.menuClose', 'Menüyü kapat') : (state.lang === 'tr' ? 'Menüyü aç' : t('a11y.menu', 'Open menu')));
  }
  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    syncMenuAria();
  }
  function initMobileMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.addEventListener('click', function () { setMenu(mobileMenu.hidden); });
    $$('a', mobileMenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileMenu.hidden) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });
  }

  /* ---------------- Header & aktif menü ---------------- */
  function initHeader() {
    var header = $('.site-header');
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!('IntersectionObserver' in window)) return;
    var links = $$('.main-nav a');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
          map[en.target.id].classList.add('is-active');
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Görünür olunca animasyon ---------------- */
  function initReveal() {
    var els = $$('.reveal');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Görsel alanları ---------------- */
  function placeholder(iconId, title, hint, size) {
    var d = document.createElement('div');
    d.className = 'slot-placeholder';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML =
      '<svg class="ic"><use href="#' + iconId + '"/></svg>' +
      '<strong></strong>' + (hint ? '<code></code>' : '') + (size ? '<span class="slot-size"></span>' : '');
    d.querySelector('strong').textContent = title;
    if (hint) d.querySelector('code').textContent = hint;
    if (size) d.querySelector('.slot-size').textContent = size;
    return d;
  }

  function renderSlots() {
    var images = CFG.images || {};
    $$('[data-slot]').forEach(function (fig) {
      var key = fig.getAttribute('data-slot');
      var conf = images[key] || {};
      fig.innerHTML = '';
      fig.classList.remove('has-media');
      var showPh = function () {
        fig.classList.remove('has-media');
        fig.innerHTML = '';
        fig.setAttribute('role', 'img');
        fig.setAttribute('aria-label', (t('slot.image', 'Görsel alanı')) + ': ' + (conf.alt || key));
        fig.appendChild(placeholder('i-image', t('slot.image', 'Görsel alanı'), conf.suggested || '', conf.size || ''));
      };
      if (!conf.src) return showPh();
      fig.removeAttribute('role');
      fig.removeAttribute('aria-label');
      var img = new Image();
      img.alt = conf.alt || '';
      img.decoding = 'async';
      img.loading = key === 'heroDesktop' || key === 'heroPhone' ? 'eager' : 'lazy';
      img.onerror = showPh;
      img.onload = function () {
        // Çerçeve görselin kendi oranını alır; görsel kırpılmaz.
        var w = img.naturalWidth, h = img.naturalHeight;
        if (!w || !h) return;
        fig.style.aspectRatio = w + ' / ' + h;
        fig.classList.toggle('is-landscape', w > h);
        fig.classList.toggle('is-portrait', h >= w);
      };
      img.src = conf.src;
      fig.appendChild(img);
      fig.classList.add('has-media');
    });
  }

  function renderVideo() {
    var slot = $('#video-slot');
    if (!slot) return;
    var v = CFG.video || {};
    slot.innerHTML = '';
    var vw = slot.closest('.video-wrap');
    if (vw) vw.hidden = false;
    if (v.youtubeEmbed) {
      var f = document.createElement('iframe');
      f.src = v.youtubeEmbed;
      f.title = 'TikDeck';
      f.loading = 'lazy';
      f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      slot.appendChild(f);
      return;
    }
    if (v.src) {
      var vid = document.createElement('video');
      vid.src = v.src;
      if (v.poster) vid.poster = v.poster;
      vid.controls = true;
      vid.preload = 'none';
      vid.playsInline = true;
      slot.appendChild(vid);
      return;
    }
    // Video tanımlı değilse alanı tamamen gizle (boş yer tutucu gösterme).
    var wrap = slot.closest('.video-wrap');
    if (wrap) wrap.hidden = true;
  }

  /* ---------------- Entegrasyon filtresi ---------------- */
  function initFilters() {
    var chips = $$('.int-filters .chip');
    var cards = $$('#int-grid .int-card');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        cards.forEach(function (card) {
          card.classList.toggle('is-hidden', f !== 'all' && card.getAttribute('data-cat') !== f);
        });
      });
    });
  }

  /* ---------------- İndirme / sürüm ---------------- */
  function formatDate(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    try {
      return d.toLocaleDateString(state.lang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) { return iso; }
  }
  function formatSize(bytes) {
    if (!bytes) return '';
    var mb = bytes / (1024 * 1024);
    return (mb >= 10 ? Math.round(mb) : mb.toFixed(1)) + ' MB';
  }

  function setLinkState(a, url, label) {
    var lbl = $('.dl-label', a);
    if (url) {
      a.href = url;
      a.classList.remove('is-disabled');
      a.removeAttribute('aria-disabled');
      a.setAttribute('rel', 'noopener');
      if (lbl && label) lbl.textContent = label;
    } else {
      a.href = '#indir';
      a.classList.add('is-disabled');
      a.setAttribute('aria-disabled', 'true');
    }
  }

  function renderRelease() {
    var r = state.release;
    var dash = '—';
    var set = function (k, v) { var el = $('[data-release="' + k + '"]'); if (el) el.textContent = v || dash; };
    set('version', r.version ? (String(r.version).charAt(0).toLowerCase() === 'v' ? r.version : 'v' + r.version) : '');
    set('fileSize', r.fileSize);
    set('releaseDate', formatDate(r.releaseDate));

    var win = $('#dl-windows');
    if (win) {
      setLinkState(win, r.windowsDownloadUrl, t('dl.download', 'Windows İçin İndir'));
      var lbl = $('.dl-label', win);
      if (!r.windowsDownloadUrl && lbl) lbl.textContent = t('dl.soon', 'Yakında indirilebilir');
    }

    var file = $('#dl-file');
    if (file) {
      file.hidden = !r.fileName;
      file.textContent = r.fileName || '';
    }

    var rel = $('#dl-releases');
    var relUrl = r.githubRepo ? 'https://github.com/' + r.githubRepo + '/releases' : '';
    if (rel) {
      rel.hidden = !relUrl;
      if (relUrl) { rel.href = relUrl; rel.target = '_blank'; rel.rel = 'noopener'; }
    }
    $$('[data-link="releases"]').forEach(function (a) { if (relUrl) a.href = relUrl; });
  }

  function renderAndroid() {
    var a = $('#dl-android');
    if (!a) return;
    var conf = CFG.android || {};
    var url = conf.apkUrl || conf.playStoreUrl || '';
    var label = conf.apkUrl ? t('dl.downloadApk', 'Android APK indir') : t('dl.playStore', "Google Play'den edin");
    setLinkState(a, url, label);
    if (!url) { var l = $('.dl-label', a); if (l) l.textContent = state.lang === 'tr' ? 'Yakında' : t('dl.soonShort', 'Coming soon'); }
  }

  function fetchLatestRelease() {
    var r = state.release;
    if (!r.githubRepo || r.autoFetchLatest === false || !window.fetch) return;
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 6000);
    fetch('https://api.github.com/repos/' + r.githubRepo + '/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
      signal: ctrl ? ctrl.signal : undefined,
    })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        clearTimeout(timer);
        if (!data) return;
        var pattern;
        try { pattern = new RegExp(r.assetPattern || '\\.exe$', 'i'); } catch (e) { pattern = /\.exe$/i; }
        var asset = (data.assets || []).filter(function (a) { return pattern.test(a.name); })[0];
        // Elle girilmiş değerler önceliklidir; boş alanlar GitHub'dan doldurulur.
        if (!r.version) r.version = data.tag_name || data.name || '';
        if (!r.releaseDate) r.releaseDate = data.published_at || '';
        if (asset) {
          if (!r.windowsDownloadUrl) r.windowsDownloadUrl = asset.browser_download_url;
          if (!r.fileSize) r.fileSize = formatSize(asset.size);
          if (!r.fileName) r.fileName = asset.name;
        }
        renderRelease();
      })
      .catch(function () { clearTimeout(timer); });
  }

  /* ---------------- Bağlantılar ---------------- */
  function initLinks() {
    var L = CFG.links || {};
    $$('[data-link="github"]').forEach(function (a) { if (L.github) a.href = L.github; });
    $$('[data-link="instagram"]').forEach(function (a) { if (L.instagram) a.href = L.instagram; });
    $$('[data-link="email"]').forEach(function (a) {
      if (L.contactEmail) { a.href = 'mailto:' + L.contactEmail; a.hidden = false; }
    });
    $$('.is-disabled').forEach(function (a) {
      a.addEventListener('click', function (e) { if (a.classList.contains('is-disabled')) e.preventDefault(); });
    });
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Başlat ---------------- */
  function init() {
    state.release = Object.assign({}, CFG.release || {});
    initLinks();
    initLangMenu();
    initMobileMenu();
    initHeader();
    initFilters();
    applyLang(detectLang());
    initReveal();
    fetchLatestRelease();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
