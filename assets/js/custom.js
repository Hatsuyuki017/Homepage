/* custom.js — the Custom menu: every colour scheme from Hatsuyuki017/Quizzz.
   Hovering (or focusing) a scheme shows this page in miniature in that scheme;
   choosing one repaints the page, opening it as a circle from the point that
   was clicked, as Quizzz does. The scheme list (assets/js/palettes.js, copied
   from Quizzz unchanged) is large, so it is fetched only when the menu first
   opens; the chosen scheme is kept in localStorage and painted from the
   inline script in <head> on the next visit. */
(function (root) {
  'use strict';
  var doc = root.document, html = doc.documentElement;
  var DEFAULT = 'zima-blue', KEY = 'palette';
  var TEXT = {
    en: {
      title: 'Colour schemes', search: 'Search by name or source', all: 'All', count: '{n} of {total}', empty: 'No scheme matches.',
      loading: 'Loading schemes…', close: 'Close', pill: 'Academic Homepage',
      g: { ledger: 'Originals', rock: 'Rock albums', anime: 'Anime', classical: 'Classical antiquity', renaissance: 'Renaissance', film: 'Film',
           china: 'Classical China', japan: 'Traditional Japan', place: 'Places', book: 'Literature', game: 'Games', people: 'People' }
    },
    zh: {
      title: '配色方案', search: '按名称或出处搜索', all: '全部', count: '{n} / {total}', empty: '没有符合的配色。',
      loading: '正在载入配色…', close: '关闭', pill: '学术主页',
      g: { ledger: '账簿原色', rock: '摇滚唱片', anime: '日本动画', classical: '西方古典', renaissance: '文艺复兴', film: '电影',
           china: '中国古典', japan: '日本传统', place: '地域风情', book: '文学', game: '游戏', people: '人物' }
    }
  };
  var TOKENS = ['--p-bg', '--p-ink', '--p-a', '--p-b', '--p-c', '--p-d', '--p-e'];

  function $(id) { return doc.getElementById(id); }
  function lang() { return html.lang === 'zh-CN' ? 'zh' : 'en'; }
  function tx() { return TEXT[lang()]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var btn = $('custom'), panel = $('scheme'), list = $('schemeList'), groupsBox = $('schemeGroups');
  var search = $('schemeSearch'), countBox = $('schemeCount'), peek = $('peek'), motif = $('heroMotif');
  var themeMeta = doc.querySelector('meta[name="theme-color"]');
  var state = { g: 'all', q: '' };

  /* ---------- the scheme list, fetched on first use ---------- */
  var loading = null;
  function load() {
    if (root.QL && root.QL.PALETTES) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (ok, fail) {
      var s = doc.createElement('script');
      s.src = 'assets/js/palettes.js';
      s.onload = function () { ok(); };
      s.onerror = function () { loading = null; fail(); };
      doc.head.appendChild(s);
    });
    return loading;
  }
  function all() { return root.QL.PALETTES; }
  function find(id) {
    var ps = all();
    for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i];
    return null;
  }

  /* ---------- a scheme's pieces, as Quizzz draws them ---------- */
  var iconSeq = 0;
  /* Icons that carry ids (masks) are written with '~' before each id; every drawing gets its own prefix. */
  function icon(p) {
    var body = p.icon.indexOf('~') < 0 ? p.icon : p.icon.replace(/~/g, 'h' + (++iconSeq) + '-');
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  function name(p) { return lang() === 'zh' ? p.z : p.n; }
  /* The line under a name: its English name in Chinese, its source in English. */
  function alt(p) { return lang() === 'zh' ? (p.n === p.z ? p.src : p.n) : (p.src === p.n ? '' : p.src); }
  function vars(p) {
    return '--p-bg:' + p.bg + ';--p-ink:' + p.ink + ';--p-a:' + p.cats[0] + ';--p-b:' + p.cats[1] + ';--p-c:' + p.cats[2] + ';--p-d:' + p.cats[3] + ';--p-e:' + p.cats[4];
  }
  function current() { return html.getAttribute('data-palette') || DEFAULT; }

  /* ---------- painting ---------- */
  function paint(p) {
    TOKENS.forEach(function (k, i) { html.style.setProperty(k, i === 0 ? p.bg : i === 1 ? p.ink : p.cats[i - 2]); });
    html.setAttribute('data-palette', p.id);
    html.setAttribute('data-tex', p.tex);
    if (p.dark) html.setAttribute('data-paper', 'dark'); else html.removeAttribute('data-paper');
    if (themeMeta) themeMeta.setAttribute('content', p.bg);
    motif.innerHTML = p.id === DEFAULT ? '' : icon(p);
  }
  function keep(p) {
    try {
      if (p.id === DEFAULT) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify({ id: p.id, bg: p.bg, ink: p.ink, cats: p.cats, dark: p.dark, tex: p.tex, icon: p.icon }));
    } catch (e) { /* storage unavailable */ }
  }
  /* The head script painted the colours; the motif needs the icon it kept. */
  (function restore() {
    try {
      var p = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (p && p.id && p.icon) { motif.innerHTML = icon(p); if (themeMeta) themeMeta.setAttribute('content', p.bg); }
    } catch (e) { /* storage unavailable */ }
  })();

  /* ---------- the menu ---------- */
  function matches(p) {
    var q = state.q.trim().toLowerCase();
    if (state.g !== 'all' && p.g !== state.g) return false;
    return !q || (p.z + ' ' + p.n + ' ' + p.src + ' ' + p.id).toLowerCase().indexOf(q) >= 0;
  }
  function card(p, cur) {
    var on = p.id === cur;
    return '<button type="button" class="pcard' + (on ? ' is-on' : '') + '" data-scheme="' + p.id + '" aria-pressed="' + on + '" title="' + esc(lang() === 'zh' ? p.bio : p.be) + '">' +
      '<span class="pcard__chips"><span class="pcard__plate" style="' + vars(p) + '">' + icon(p) + '</span>' +
      p.cats.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' +
      '<span class="pcard__head"><span><span class="pcard__name">' + esc(name(p)) + '</span><span class="pcard__alt">' + esc(alt(p)) + '</span></span>' +
      (on ? '<span class="pcard__tick" aria-hidden="true">✓</span>' : '') + '</span></button>';
  }
  function renderGroups() {
    var t = tx(), ps = all();
    groupsBox.innerHTML = ['all'].concat(root.QL.PALETTE_GROUPS).map(function (g) {
      var n = g === 'all' ? ps.length : ps.filter(function (p) { return p.g === g; }).length;
      return '<button type="button" class="gchip" data-group="' + g + '" aria-pressed="' + (state.g === g) + '">' + esc(g === 'all' ? t.all : t.g[g]) + '<b>' + n + '</b></button>';
    }).join('');
  }
  function renderList() {
    var t = tx(), cur = current(), hit = all().filter(matches), out = '';
    var groups = state.g === 'all' ? root.QL.PALETTE_GROUPS : [state.g];
    groups.forEach(function (g) {
      var ps = hit.filter(function (p) { return p.g === g; });
      if (!ps.length) return;
      out += '<section class="pgroup"><header class="pgroup__head"><h3 class="pgroup__name">' + esc(t.g[g]) + '</h3><span class="pgroup__n">' + ps.length +
        '</span></header><div class="pgrid">' + ps.map(function (p) { return card(p, cur); }).join('') + '</div></section>';
    });
    list.innerHTML = out || '<p class="scheme__empty">' + esc(t.empty) + '</p>';
    countBox.textContent = t.count.replace('{n}', hit.length).replace('{total}', all().length);
  }
  function renderChrome() {
    var t = tx();
    $('schemeTitle').textContent = t.title;
    search.placeholder = t.search;
    search.setAttribute('aria-label', t.search);
    $('schemeClose').setAttribute('aria-label', t.close);
  }
  function render() { renderChrome(); renderGroups(); renderList(); }

  function isOpen() { return !panel.hidden; }
  function open() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    renderChrome();
    if (!(root.QL && root.QL.PALETTES)) list.innerHTML = '<p class="scheme__loading">' + esc(tx().loading) + '</p>';
    load().then(function () {
      if (!isOpen()) return;
      render();
      var on = list.querySelector('.pcard.is-on');
      if (on && state.g === 'all' && !state.q) on.scrollIntoView({ block: 'center' });
    }, function () { list.innerHTML = '<p class="scheme__empty">Could not load assets/js/palettes.js.</p>'; });
  }
  function close(refocus) {
    if (!isOpen()) return;
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    hidePeek();
    if (refocus) btn.focus();
  }

  btn.addEventListener('click', function () { if (isOpen()) close(false); else open(); });
  btn.addEventListener('pointerenter', function () { load().catch(function () {}); });
  $('schemeClose').addEventListener('click', function () { close(true); });
  search.addEventListener('input', function () { state.q = search.value; if (root.QL && root.QL.PALETTES) renderList(); });
  groupsBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-group]');
    if (!b) return;
    state.g = b.getAttribute('data-group');
    renderGroups(); renderList();
    list.scrollTop = 0;
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-scheme]');
    if (!b) return;
    var x = e.clientX, y = e.clientY;
    if (!e.detail) { var r = b.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; } // keyboard
    switchTo(b.getAttribute('data-scheme'), x, y);
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) close(true); });
  doc.addEventListener('pointerdown', function (e) {
    if (isOpen() && !panel.contains(e.target) && !btn.contains(e.target)) close(false);
  });
  // the language switch re-renders the page; follow it
  $('lang').addEventListener('click', function () { if (isOpen() && root.QL && root.QL.PALETTES) render(); });

  /* ---------- hover sample: this page in miniature, in the hovered scheme ---------- */
  function sample(p) {
    return '<div class="peek__bar"></div>' +
      '<div class="peek__nav"><span class="peek__logo"></span><i></i><i></i><i></i><i></i><em></em><em></em></div>' +
      '<div class="peek__hero"><div class="hero__tex"></div><div class="peek__motif">' + icon(p) + '</div>' +
        '<div class="peek__text"><span class="peek__pill">[ ' + esc(tx().pill) + ' ]</span><b>' + esc(name(p)) + '</b><span>' + esc(alt(p) || p.src) + '</span>' +
        '<div class="peek__rule"></div><div class="peek__links"><i></i><i></i><i></i><i></i></div></div>' +
        '<div class="peek__photo"></div></div>' +
      '<div class="peek__panel"><span class="peek__label"><span>01</span><span>NEWS</span></span><u></u><s></s></div>' +
      '<div class="peek__foot">' + p.cats.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '<em></em></div>';
  }
  function showPeek(el) {
    var p = find(el.getAttribute('data-scheme')), box = el.getBoundingClientRect();
    var w = 304, hgt = 190, gap = 12, right = box.right + gap + w <= root.innerWidth;
    if (!p || root.innerWidth < 720 || p.id === current()) { hidePeek(); return; }
    peek.setAttribute('style', vars(p));
    peek.setAttribute('data-palette', p.id);
    peek.setAttribute('data-tex', p.tex);
    if (p.dark) peek.setAttribute('data-paper', 'dark'); else peek.removeAttribute('data-paper');
    peek.innerHTML = sample(p);
    peek.style.left = Math.round(right ? box.right + gap : Math.max(8, box.left - gap - w)) + 'px';
    peek.style.top = Math.round(Math.min(Math.max(8, box.top + box.height / 2 - hgt / 2), root.innerHeight - hgt - 8)) + 'px';
    peek.style.setProperty('--peek-origin', right ? 'left center' : 'right center');
    peek.classList.add('is-on');
  }
  function hidePeek() { peek.classList.remove('is-on'); }
  function over(e) {
    var el = e.target.closest ? e.target.closest('[data-scheme]') : null;
    if (el) showPeek(el);
  }
  function out(e) {
    var el = e.target.closest ? e.target.closest('[data-scheme]') : null;
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) hidePeek();
  }
  list.addEventListener('mouseover', over);
  list.addEventListener('focusin', over);
  list.addEventListener('mouseout', out);
  list.addEventListener('focusout', out);
  list.addEventListener('scroll', hidePeek, { passive: true });
  root.addEventListener('scroll', hidePeek, { passive: true });

  /* ---------- switching ---------- */
  /* Keep the choice and repaint. Where the browser can, the new scheme opens
     as a circle from (x, y); elsewhere a disc of the new ground colour does
     the same job; with reduced motion the change is immediate. (Quizzz app.js) */
  var wiping = false;
  function switchTo(id, x, y) {
    var p = find(id);
    if (!p) return;
    var commit = function () { keep(p); paint(p); renderList(); };
    var still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var r = Math.ceil(Math.sqrt(Math.pow(Math.max(x, root.innerWidth - x), 2) + Math.pow(Math.max(y, root.innerHeight - y), 2)));
    var from = 'circle(0px at ' + x + 'px ' + y + 'px)', to = 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)';
    hidePeek();
    if (still || wiping || p.id === current() || !html.animate) { commit(); return; }
    wiping = true;
    if (doc.startViewTransition) {
      html.classList.add('is-wiping');
      var vt = doc.startViewTransition(commit), done = function () { html.classList.remove('is-wiping'); wiping = false; };
      vt.ready.then(function () {
        html.animate({ clipPath: [from, to] }, { duration: 760, easing: 'cubic-bezier(.3, .7, .2, 1)', pseudoElement: '::view-transition-new(root)' });
      }).catch(function () {});
      vt.finished.then(done, done);
      return;
    }
    var disc = doc.createElement('div');
    disc.className = 'wipe';
    disc.style.background = p.bg;
    doc.body.appendChild(disc);
    var grow = disc.animate({ clipPath: [from, to] }, { duration: 520, easing: 'cubic-bezier(.3, .7, .2, 1)', fill: 'forwards' });
    grow.onfinish = function () {
      commit();
      disc.style.opacity = '0';
      root.setTimeout(function () { disc.remove(); wiping = false; }, 280);
    };
  }
})(window);
