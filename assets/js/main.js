/* main.js — renders data.js into the page and runs the small interactions. */
(function () {
  'use strict';

  var UI = {
    en: {
      'nav.about': 'About', 'nav.news': 'News', 'nav.research': 'Research', 'nav.background': 'Background', 'nav.skills': 'Skills',
      'sec.news': 'News', 'sec.research': 'Research & Publications', 'sec.background': 'Background', 'sec.skills': 'Skills',
      'hint.research': 'Click a title to read more.',
      'grp.education': 'Education', 'grp.experience': 'Experience', 'grp.honors': 'Honours & Awards',
      type: { research: 'Research', paper: 'Paper', award: 'Award', study: 'Study' },
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      lang: 'ZH'
    },
    zh: {
      'nav.about': '关于我', 'nav.news': '动态', 'nav.research': '科研', 'nav.background': '经历', 'nav.skills': '技能',
      'sec.news': '动态', 'sec.research': '科研与论文', 'sec.background': '学习与工作', 'sec.skills': '技能',
      'hint.research': '点击标题展开详情。',
      'grp.education': '教育经历', 'grp.experience': '科研经历', 'grp.honors': '荣誉奖项',
      type: { research: '科研', paper: '论文', award: '获奖', study: '学业' },
      months: null,
      lang: 'EN'
    }
  };

  var lang = 'en';
  try { lang = localStorage.getItem('lang') === 'zh' ? 'zh' : 'en'; } catch (e) { /* storage unavailable */ }

  function t(v) { return v && typeof v === 'object' ? (v[lang] || v.en) : v; }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var ICONS = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M3 5.5h18v13H3zM3 6l9 7 9-7"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM7.37 4.38a.94.94 0 1 1 0 1.88.94.94 0 0 1 0-1.88zM6.6 7.76h1.53v10.21H6.6zm3.76 0h4.13c3.94 0 5.67 2.81 5.67 5.11 0 2.5-1.95 5.11-5.65 5.11h-4.15zm1.53 1.37v7.47h2.43c3.47 0 4.26-2.63 4.26-3.73 0-1.8-1.15-3.74-4.33-3.74z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>'
  };

  function renderLinks(box) {
    box.innerHTML = '';
    var mail = el('a', 'links__mail mono');
    mail.href = 'mailto:' + SITE.email;
    mail.innerHTML = ICONS.mail;
    mail.appendChild(el('span', null, SITE.email));
    box.appendChild(mail);
    [['github', SITE.github, 'GitHub'], ['linkedin', SITE.linkedin, 'LinkedIn'], ['orcid', SITE.orcid, 'ORCID']].forEach(function (l) {
      if (!l[1]) return;
      var a = el('a', 'links__icon');
      a.href = l[1]; a.target = '_blank'; a.rel = 'noreferrer'; a.title = l[2]; a.setAttribute('aria-label', l[2]);
      a.innerHTML = ICONS[l[0]];
      box.appendChild(a);
    });
  }

  function monthLabel(date) {
    var m = Number(date.slice(5, 7));
    return lang === 'zh' ? m + ' 月' : UI.en.months[m - 1];
  }

  function renderNews() {
    var box = document.getElementById('news-list');
    box.innerHTML = '';
    var groups = [];
    NEWS.forEach(function (n) {
      var y = n.date.slice(0, 4), g = groups[groups.length - 1];
      if (g && g.year === y) g.items.push(n); else groups.push({ year: y, items: [n] });
    });
    var first = true;
    groups.forEach(function (g) {
      var row = el('div', 'news__year');
      row.appendChild(el('p', 'news__y', g.year));
      var list = el('div', 'news__items');
      g.items.forEach(function (n) {
        var item = el('div', 'news__item news__item--' + n.type + (n.highlight ? ' is-hi' : '') + (first ? ' is-latest' : ''));
        first = false;
        item.appendChild(el('span', 'news__node'));
        var card = el('div', 'news__card');
        var meta = el('div', 'news__meta');
        meta.appendChild(el('span', 'mono news__m', monthLabel(n.date)));
        meta.appendChild(el('span', 'tag tag--' + n.type, UI[lang].type[n.type]));
        card.appendChild(meta);
        card.appendChild(el('p', 'news__t', t(n)));
        item.appendChild(card);
        list.appendChild(item);
      });
      row.appendChild(list);
      box.appendChild(row);
    });
  }

  function renderResearch() {
    var box = document.getElementById('research-list');
    box.innerHTML = '';
    RESEARCH.forEach(function (r, i) {
      var entry = el('article', 'entry');
      entry.appendChild(el('span', 'entry__no mono', '[' + String(i + 1).padStart(2, '0') + ']'));
      var body = el('div', 'entry__body');
      var btn = el('button', 'entry__title');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      btn.appendChild(el('h3', null, r.title));
      body.appendChild(btn);
      var meta = el('p', 'entry__meta mono');
      meta.appendChild(el('span', 'entry__kind entry__kind--' + r.kind, t(r.status)));
      meta.appendChild(el('span', null, t(r.venue)));
      meta.appendChild(el('span', 'entry__sep', '·'));
      meta.appendChild(el('span', null, t(r.period)));
      body.appendChild(meta);
      var desc = el('div', 'entry__desc');
      desc.id = 'entry-desc-' + i;
      desc.setAttribute('aria-hidden', 'true');
      desc.inert = true;
      btn.setAttribute('aria-controls', desc.id);
      var inner = el('div', 'entry__inner');
      desc.appendChild(inner);
      if (r.authors) {
        var au = el('p', 'entry__authors');
        r.authors.forEach(function (name, k) {
          if (k) au.appendChild(document.createTextNode(', '));
          au.appendChild(name === r.me ? el('strong', null, name) : document.createTextNode(name));
        });
        inner.appendChild(au);
      }
      inner.appendChild(el('p', null, t(r.desc)));
      if (r.doi) {
        var dp = el('p', 'entry__doi mono');
        var da = el('a', null, 'https://doi.org/' + r.doi);
        da.href = 'https://doi.org/' + r.doi;
        da.target = '_blank';
        da.rel = 'noopener';
        dp.appendChild(document.createTextNode('DOI: '));
        dp.appendChild(da);
        inner.appendChild(dp);
      }
      body.appendChild(desc);
      btn.addEventListener('click', function () {
        var open = entry.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        desc.setAttribute('aria-hidden', String(!open));
        desc.inert = !open;
      });
      entry.appendChild(body);
      box.appendChild(entry);
    });
  }

  function row(date, tag, main, sub) {
    var r = el('div', 'tl__row');
    r.appendChild(el('span', 'tl__node'));
    r.appendChild(el('span', 'tl__date mono', date));
    var b = el('div', 'tl__body');
    if (tag) b.appendChild(el('span', 'tl__tag mono', '[' + tag + ']'));
    var h = el('p', 'tl__main', main);
    b.appendChild(h);
    sub.forEach(function (s) { if (s) b.appendChild(el('p', 'tl__sub', s)); });
    r.appendChild(b);
    return r;
  }

  function renderTimeline() {
    var box = document.getElementById('timeline');
    box.innerHTML = '';
    box.appendChild(el('p', 'tl__group mono', UI[lang]['grp.education']));
    EDUCATION.forEach(function (e) { box.appendChild(row(t(e.period), null, t(e.institution), [t(e.degree), t(e.note)])); });
    box.appendChild(el('p', 'tl__group mono', UI[lang]['grp.experience']));
    EXPERIENCE.forEach(function (e) { box.appendChild(row(t(e.period), e.tag, t(e.institution), [t(e.role)])); });
    box.appendChild(el('p', 'tl__group mono', UI[lang]['grp.honors']));
    AWARDS.forEach(function (a) { box.appendChild(row(t(a.period), null, t(a.title), [a.rate ? t(a.issuer) + ' · ' + t(a.rate) : t(a.issuer)])); });
  }

  function renderSkills() {
    var box = document.getElementById('skills-list');
    box.innerHTML = '';
    SKILLS.forEach(function (g) {
      var grp = el('div', 'skills__group');
      grp.appendChild(el('p', 'skills__label mono', t(g.group)));
      var chips = el('div', 'skills__chips');
      g.items.forEach(function (s) { chips.appendChild(el('span', 'chip', s)); });
      grp.appendChild(chips);
      box.appendChild(grp);
    });
  }

  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = UI[lang][n.getAttribute('data-i18n')]; });
    document.querySelectorAll('[data-site]').forEach(function (n) { n.textContent = t(SITE[n.getAttribute('data-site')]); });
    document.getElementById('lang').textContent = UI[lang].lang;
    renderLinks(document.getElementById('hero-links'));
    renderLinks(document.getElementById('footer-links'));
    renderNews();
    renderResearch();
    renderTimeline();
    renderSkills();
  }

  document.getElementById('lang').addEventListener('click', function () {
    lang = lang === 'en' ? 'zh' : 'en';
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }
    render();
  });

  render();
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Nav background, scroll progress line */
  var nav = document.getElementById('nav');
  var bar = document.querySelector('.progress');
  function onScroll() {
    var d = document.documentElement;
    var p = d.scrollTop / ((d.scrollHeight - d.clientHeight) || 1);
    bar.style.transform = 'scaleX(' + p + ')';
    nav.classList.toggle('is-scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Light on the water: follows the cursor across the whole field */
  var light = document.querySelector('.hero__light');
  document.addEventListener('mousemove', function (e) {
    light.style.setProperty('--x', e.clientX + 'px');
    light.style.setProperty('--y', e.clientY + 'px');
    light.style.opacity = '1';
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { light.style.opacity = '0'; });

  /* Fade sections in as they enter the viewport */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -80px 0px' });
    items.forEach(function (n) { io.observe(n); });
  } else {
    items.forEach(function (n) { n.classList.add('is-in'); });
  }
})();
