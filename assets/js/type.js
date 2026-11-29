/* type.js — the Fonts menu: Stylish-Calendar's Typography setting, beside ZH/EN
   and Custom. As in the calendar's settings sheet, it lists the plans for the
   language in use (four Latin ones in English, four Chinese ones in 中文), each
   as a card with a specimen in its display face, its name in its body face and
   a note. Choosing one puts it on at once, and each language remembers its own
   choice (see assets/js/fonts.js). */
(function (root) {
  'use strict';
  var doc = root.document, html = doc.documentElement, Fonts = root.Fonts;
  if (!Fonts) return;

  /* Wording as in Stylish-Calendar's i18n.js (set.typography, set.typographyHint). */
  var TEXT = {
    en: { button: 'Fonts', title: 'Typography', hint: 'A face for each written tradition. Remembered per language, so each keeps its own.' },
    zh: { button: '字体', title: '字体', hint: '为每种文字传统各备一套字体，按语言分别记忆。' }
  };

  function $(id) { return doc.getElementById(id); }
  function lang() { return html.lang === 'zh-CN' ? 'zh' : 'en'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var btn = $('type'), sheet = $('typeSheet'), plansBox = $('typePlans');

  function renderChrome() {
    var t = TEXT[lang()];
    btn.textContent = t.button;
    $('typeTitle').textContent = t.title;
    $('typeHint').textContent = t.hint;
  }

  function renderPlans() {
    var l = lang();
    var here = Fonts.plan(l, Fonts.chosen()[l]);
    var spec = Fonts.specimen(l);
    plansBox.innerHTML = Fonts.plansFor(l).map(function (fp) {
      var on = fp.id === here.id;
      return '<button type="button" class="fplan' + (on ? ' is-on' : '') + '"' +
        ' data-font="' + esc(fp.id) + '" aria-pressed="' + on + '">' +
        '<span class="fplan__spec" style="font-family:' + esc(fp.display) + '">' + esc(spec) + '</span>' +
        '<span class="fplan__name" style="font-family:' + esc(fp.body) + '">' + esc(fp.name) + '</span>' +
        '<span class="fplan__note">' + esc(fp.note) + '</span>' +
      '</button>';
    }).join('');
  }

  function isOpen() { return !sheet.hidden; }
  function open() {
    if (html.classList.contains('scheme-open')) $('schemeClose').click();
    Fonts.preloadAll(lang());
    renderChrome();
    renderPlans();
    sheet.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    var on = plansBox.querySelector('.is-on');
    if (on) on.focus();
  }
  function close(refocus) {
    if (!isOpen()) return;
    sheet.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus();
  }

  btn.addEventListener('click', function () { if (isOpen()) close(false); else open(); });
  plansBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-font]');
    if (!b) return;
    var id = b.getAttribute('data-font');
    Fonts.choose(lang(), id);
    renderPlans();
    var again = plansBox.querySelector('[data-font="' + id + '"]');
    if (again) again.focus();
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) close(true); });
  doc.addEventListener('pointerdown', function (e) {
    // the language switch keeps it open and redraws it in the other language
    if (isOpen() && !sheet.contains(e.target) && !btn.contains(e.target) && !$('lang').contains(e.target)) close(false);
  });
  // Custom opens its own view under the nav; this menu steps aside for it
  $('custom').addEventListener('click', function () { close(false); });

  // The language switch (main.js, registered first) has already re-rendered
  // the page and set html.lang: put on that language's plan and follow it.
  $('lang').addEventListener('click', function () {
    Fonts.applyFor(lang());
    renderChrome();
    if (isOpen()) { Fonts.preloadAll(lang()); renderPlans(); }
  });

  Fonts.applyFor(lang());
  renderChrome();
})(window);
