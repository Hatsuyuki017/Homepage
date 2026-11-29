/* pool.js — Zima Blue: the whole page seen as a swimming pool from straight above.
   The rim is the edge of the window. The walls (rings and tile joints, as in
   Quizzz's pool drawing) run in to the floor, which is the page itself.
   Looking straight down, the point under your eye is the vanishing point: the
   wall you are over is seen edge-on and thin, the far wall stands tall. As the
   page scrolls you travel down the pool, so the vanishing point moves from the
   near end to the far end and every wall's depth changes with it.
   With reduced motion the view stays over the middle of the pool. */
(function () {
  'use strict';
  var svg = document.getElementById('pool');
  if (!svg) return;
  var html = document.documentElement;
  var NS = 'http://www.w3.org/2000/svg';
  /* Ring spacing from Quizzz's drawing (fractions of the way from rim to floor). */
  var Q = [0, .168, .314, .454, .578, .697, .805, .908, 1];
  var RINGS = [];
  for (var k = 0; k <= 12; k++) {
    var u = 8 * k / 12, i = Math.min(Math.floor(u), 7);
    RINGS.push(Q[i] + (Q[i + 1] - Q[i]) * (u - i));
  }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var a in attrs) n.setAttribute(a, attrs[a]);
    return n;
  }
  var floor = el('rect', { 'class': 'pool__floor' });
  var walls = el('path', { 'stroke-opacity': '.4', 'stroke-width': '1' });
  var rim = el('path', { 'stroke-opacity': '.6', 'stroke-width': '2.5' });
  svg.appendChild(floor); svg.appendChild(walls); svg.appendChild(rim);

  var W = 0, H = 0, shown = 0, target = 0, raf = 0;
  function on() { return html.getAttribute('data-palette') === 'zima-blue'; }
  function progress() {
    if (still && still.matches) return 0.5;
    var max = html.scrollHeight - html.clientHeight;
    return max > 0 ? Math.min(1, Math.max(0, html.scrollTop / max)) : 0.5;
  }
  function r(v) { return Math.round(v * 10) / 10; }

  function draw(p) {
    // floor size: the walls are deeper on a wide screen, shallower on a phone
    var s = W >= 900 ? 0.78 : W >= 600 ? 0.84 : 0.9;
    var vx = W / 2, vy = H * (0.1 + 0.8 * p);
    var x0 = vx * (1 - s), x1 = vx + (W - vx) * s, y0 = vy * (1 - s), y1 = vy + (H - vy) * s;
    var d = '';
    // rings: rim to floor, closer together as they go down
    RINGS.forEach(function (t) {
      if (t === 0) return;
      var a = x0 * t, b = y0 * t, c = W + (x1 - W) * t, e = H + (y1 - H) * t;
      d += 'M' + r(a) + ' ' + r(b) + 'H' + r(c) + 'V' + r(e) + 'H' + r(a) + 'Z';
    });
    // tile joints: from evenly spaced points on the rim to the matching points on the floor
    var nx = Math.max(6, Math.round(W / 56)), ny = Math.max(8, Math.round(H / 56));
    for (var i = 0; i <= nx; i++) {
      var f = i / nx, x = W * f, fx = x0 + (x1 - x0) * f;
      d += 'M' + r(x) + ' 0L' + r(fx) + ' ' + r(y0) + 'M' + r(x) + ' ' + H + 'L' + r(fx) + ' ' + r(y1);
    }
    for (var j = 1; j < ny; j++) {
      var g = j / ny, y = H * g, fy = y0 + (y1 - y0) * g;
      d += 'M0 ' + r(y) + 'L' + r(x0) + ' ' + r(fy) + 'M' + W + ' ' + r(y) + 'L' + r(x1) + ' ' + r(fy);
    }
    walls.setAttribute('d', d);
    floor.setAttribute('x', r(x0)); floor.setAttribute('y', r(y0));
    floor.setAttribute('width', r(x1 - x0)); floor.setAttribute('height', r(y1 - y0));
  }

  function size() {
    W = html.clientWidth; H = window.innerHeight;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    rim.setAttribute('d', 'M1.25 1.25H' + (W - 1.25) + 'V' + (H - 1.25) + 'H1.25Z');
  }
  // ease toward the scroll position, so the view glides rather than jumps
  function tick() {
    raf = 0;
    if (!on()) return;
    shown += (target - shown) * 0.18;
    if (Math.abs(target - shown) < 0.0005) shown = target;
    draw(shown);
    if (shown !== target) raf = requestAnimationFrame(tick);
  }
  function update(jump) {
    if (!on()) return;
    target = progress();
    if (jump || (still && still.matches)) { shown = target; draw(shown); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', function () { update(false); }, { passive: true });
  window.addEventListener('resize', function () { size(); update(true); });
  // the scheme can change at any time (Custom menu); draw when Zima Blue comes on
  new MutationObserver(function () { size(); update(true); }).observe(html, { attributes: true, attributeFilter: ['data-palette'] });
  size(); update(true);
})();
