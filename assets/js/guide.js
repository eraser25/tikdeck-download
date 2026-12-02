/* TikDeck kılavuzu: arama, içindekiler vurgusu, menü. Bağımlılık yok. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EN = document.documentElement.lang === 'en';

  /* ---------- Dil değiştirme: tercihi kaydet, aynı başlıkla diğer kılavuza geç ---------- */
  $$('[data-switch-lang]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      try { localStorage.setItem('tikdeck_site_lang', a.getAttribute('data-switch-lang')); } catch (err) { /* yok say */ }
      location.href = a.getAttribute('href') + location.hash;
    });
  });

  // Türkçe karakterleri sadeleştir: "çalma" ile "calma" aynı sonucu versin
  function norm(s) {
    return String(s || '')
      .toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/î/g, 'i');
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  /* ---------- Menü (mobil) ---------- */
  var menuBtn = $('#menu-btn');
  var nav = $('#nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }
  var top = $('.top');
  window.addEventListener('scroll', function () { top.classList.toggle('is-scrolled', window.scrollY > 8); }, { passive: true });
  var y = $('#year');
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- Arama dizini: her h2 ve h3 bir kayıt ---------- */
  var index = [];
  $$('.g-sec').forEach(function (sec) {
    var h2 = $('h2', sec);
    var secTitle = h2 ? h2.textContent.replace('PRO', '').trim() : '';
    var current = { id: sec.id, title: secTitle, path: '', text: '', el: sec };
    var push = function () { if (current.text.trim() || current.title) index.push(current); };
    Array.prototype.forEach.call(sec.children, function (ch) {
      if (ch.tagName === 'H2') return;
      if (ch.tagName === 'H3') {
        push();
        if (!ch.id) ch.id = sec.id + '-' + norm(ch.textContent).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        current = { id: ch.id, title: ch.textContent.trim(), path: secTitle, text: '', el: ch };
        return;
      }
      current.text += ' ' + ch.textContent.replace(/\s+/g, ' ');
    });
    push();
  });
  index.forEach(function (it) {
    it.nTitle = norm(it.title);
    it.nPath = norm(it.path);
    it.nText = norm(it.text);
  });

  function snippet(text, terms) {
    var n = norm(text);
    var pos = -1;
    terms.forEach(function (t) { var p = n.indexOf(t); if (p >= 0 && (pos < 0 || p < pos)) pos = p; });
    if (pos < 0) return esc(text.trim().slice(0, 140)) + '…';
    var start = Math.max(0, pos - 50);
    var piece = text.slice(start, start + 170);
    var nPiece = norm(piece);
    // Vurgula: normalize edilmiş metinde bul, orijinal metinde aynı aralığı işaretle (uzunluklar eşit)
    var marks = [];
    terms.forEach(function (t) {
      var i = nPiece.indexOf(t);
      while (i >= 0 && t) { marks.push([i, i + t.length]); i = nPiece.indexOf(t, i + t.length); }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = '';
    var last = 0;
    marks.forEach(function (m) {
      if (m[0] < last) return;
      out += esc(piece.slice(last, m[0])) + '<mark>' + esc(piece.slice(m[0], m[1])) + '</mark>';
      last = m[1];
    });
    out += esc(piece.slice(last));
    return (start > 0 ? '…' : '') + out.trim() + '…';
  }
  function markTitle(title, terms) {
    var n = norm(title);
    var out = '';
    var last = 0;
    var marks = [];
    terms.forEach(function (t) { var i = n.indexOf(t); if (i >= 0) marks.push([i, i + t.length]); });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    marks.forEach(function (m) {
      if (m[0] < last) return;
      out += esc(title.slice(last, m[0])) + '<mark>' + esc(title.slice(m[0], m[1])) + '</mark>';
      last = m[1];
    });
    return out + esc(title.slice(last));
  }

  var input = $('#g-q');
  var box = $('#g-results');
  var active = -1;

  function search(q) {
    var terms = norm(q).split(/\s+/).filter(function (t) { return t.length >= 2; });
    if (!terms.length) return [];
    var res = [];
    index.forEach(function (it) {
      var score = 0;
      var all = true;
      terms.forEach(function (t) {
        var inTitle = it.nTitle.indexOf(t) >= 0;
        var inPath = it.nPath.indexOf(t) >= 0;
        var inText = it.nText.indexOf(t) >= 0;
        if (!inTitle && !inPath && !inText) all = false;
        score += (inTitle ? 10 : 0) + (inPath ? 3 : 0) + (inText ? 2 + Math.min(4, it.nText.split(t).length - 1) : 0);
      });
      if (all) res.push({ it: it, score: score });
    });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, 12).map(function (r) { return { it: r.it, terms: terms }; });
  }

  function render() {
    var q = input.value.trim();
    var res = search(q);
    active = -1;
    if (!q || q.length < 2) {
      box.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!res.length) {
      box.innerHTML = EN
        ? '<p class="g-empty">No results for "' + esc(q) + '". Try a shorter word or browse the contents on the left.</p>'
        : '<p class="g-empty">"' + esc(q) + '" için sonuç yok. Daha kısa bir kelime dene ya da soldaki başlıklara göz at.</p>';
    } else {
      box.innerHTML = res.map(function (r, i) {
        return '<a class="g-result" role="option" id="g-opt-' + i + '" href="#' + r.it.id + '" data-terms="' + esc(r.terms.join(' ')) + '">' +
          (r.it.path ? '<span class="g-result-path">' + esc(r.it.path) + '</span><br>' : '') +
          '<span class="g-result-title">' + markTitle(r.it.title, r.terms) + '</span>' +
          '<p class="g-result-snippet">' + snippet(r.it.text, r.terms) + '</p></a>';
      }).join('');
    }
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function go(a) {
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    box.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', '#' + id);
    highlight(target, (a.getAttribute('data-terms') || '').split(' '));
  }

  // Hedef bölümde aranan kelimeleri kısa süreliğine işaretle
  var lastHits = [];
  function clearHits() {
    lastHits.forEach(function (m) {
      var p = m.parentNode;
      if (!p) return;
      p.replaceChild(document.createTextNode(m.textContent), m);
      p.normalize();
    });
    lastHits = [];
  }
  function highlight(target, terms) {
    clearHits();
    terms = terms.filter(Boolean);
    var scope = target.tagName === 'H3' ? target.parentNode : target;
    target.classList.remove('g-flash');
    void target.offsetWidth;
    target.classList.add('g-flash');
    if (!terms.length) return;
    var walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var text = node.nodeValue;
      var n = norm(text);
      var hits = [];
      terms.forEach(function (t) { var i = n.indexOf(t); while (i >= 0) { hits.push([i, i + t.length]); i = n.indexOf(t, i + t.length); } });
      if (!hits.length) return;
      hits.sort(function (a, b) { return a[0] - b[0]; });
      var frag = document.createDocumentFragment();
      var last = 0;
      hits.forEach(function (h) {
        if (h[0] < last) return;
        frag.appendChild(document.createTextNode(text.slice(last, h[0])));
        var m = document.createElement('mark');
        m.className = 'g-hit';
        m.textContent = text.slice(h[0], h[1]);
        frag.appendChild(m);
        lastHits.push(m);
        last = h[1];
      });
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
    setTimeout(clearHits, 6000);
  }

  if (input && box) {
    var tmr;
    input.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(render, 80); });
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) render(); });
    input.addEventListener('keydown', function (e) {
      var opts = $$('.g-result', box);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!opts.length) return;
        e.preventDefault();
        active = e.key === 'ArrowDown' ? (active + 1) % opts.length : (active - 1 + opts.length) % opts.length;
        opts.forEach(function (o, i) { o.classList.toggle('is-active', i === active); });
        input.setAttribute('aria-activedescendant', opts[active].id);
        opts[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        if (opts.length) { e.preventDefault(); go(opts[Math.max(0, active)]); }
      } else if (e.key === 'Escape') {
        box.hidden = true;
        input.setAttribute('aria-expanded', 'false');
      }
    });
    box.addEventListener('click', function (e) {
      var a = e.target.closest('.g-result');
      if (a) { e.preventDefault(); go(a); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.g-search')) { box.hidden = true; input.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
    var qp = new URLSearchParams(location.search).get('q');
    if (qp) { input.value = qp; render(); }
  }

  /* ---------- İçindekiler: okunan bölümü vurgula ---------- */
  var tocLinks = $$('.g-toc a');
  var map = {};
  tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var secs = $$('.g-sec');
  var ticking = false;
  function spy() {
    ticking = false;
    var cur = secs[0];
    for (var i = 0; i < secs.length; i++) {
      if (secs[i].getBoundingClientRect().top < 160) cur = secs[i];
      else break;
    }
    tocLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
    var link = cur && map[cur.id];
    if (link) { link.classList.add('is-active'); link.setAttribute('aria-current', 'true'); }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();

  // Mobilde içindekilerden bir başlık seçilince listeyi kapat
  var tocBox = $('.g-toc-box');
  var mq = window.matchMedia('(max-width: 960px)');
  function syncToc() { if (tocBox) tocBox.open = !mq.matches; }
  syncToc();
  if (mq.addEventListener) mq.addEventListener('change', syncToc);
  tocLinks.forEach(function (a) { a.addEventListener('click', function () { if (mq.matches && tocBox) tocBox.open = false; }); });
})();
