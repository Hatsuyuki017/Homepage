/* pool.js — Zima Blue: the whole page seen as a swimming pool from straight above.
   The rim is a rectangle set a little in from the window's edges. The walls
   (rings and tile joints, after Quizzz's pool drawing) run in to the floor,
   and the floor is tiled; the page's content lies on that floor.
   Looking straight down, the point under your eye is the vanishing point: the
   wall you are over is seen nearly edge-on, the far wall stands tall. As the
   page scrolls you travel down the pool: the vanishing point moves from the
   near end to the far end, and the floor tiles slide past with the content.
   Every wall joint ends on a floor tile line, so walls and floor read as one
   space. With reduced motion the view stays over the middle of the pool. */
(function () {
  'use strict';
  var svg = document.getElementById('pool');
  if (!svg) return;
  var html = document.documentElement;
  var NS = 'http://www.w3.org/2000/svg';
  /* Ring spacing from Quizzz's drawing (fractions of the way from rim to floor). */
  var Q = [0, .168, .314, .454, .578, .697, .805, .908, 1];
  var RINGS = [];
  for (var k = 1; k < 12; k++) {
    var u = 8 * k / 12, i = Math.min(Math.floor(u), 7);
    RINGS.push(Q[i] + (Q[i + 1] - Q[i]) * (u - i));
  }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var a in attrs) n.setAttribute(a, attrs[a]);
    return n;
  }
  var clip = el('clipPath', { id: 'poolFloor' }), clipRect = el('rect', {});
  clip.appendChild(clipRect);
  var defs = el('defs', {}); defs.appendChild(clip);
  var tiles = el('path', { 'class': 'pool__tiles', 'clip-path': 'url(#poolFloor)' });
  var walls = el('path', { 'class': 'pool__walls' });
  var edge = el('path', { 'class': 'pool__edge' });
  var rim = el('path', { 'class': 'pool__rim' });
  [defs, tiles, walls, edge, rim].forEach(function (n) { svg.appendChild(n); });

  var W = 0, H = 0, L = 0, T = 0, R = 0, B = 0, TILE = 36;
  var shown = 0, target = 0, raf = 0;
  function on() { return html.getAttribute('data-palette') === 'zima-blue'; }
  function progress() {
    if (still && still.matches) return 0.5;
    var max = html.scrollHeight - html.clientHeight;
    return max > 0 ? Math.min(1, Math.max(0, html.scrollTop / max)) : 0.5;
  }
  function r(v) { return Math.round(v * 10) / 10; }
  function mod(a, n) { return ((a % n) + n) % n; }

  function draw(p) {
    // the floor is the rim scaled toward the vanishing point
    var s = W >= 900 ? 0.8 : W >= 600 ? 0.85 : 0.9;
    var vx = (L + R) / 2, vy = T + (B - T) * (0.08 + 0.84 * p);
    var x0 = vx + (L - vx) * s, x1 = vx + (R - vx) * s, y0 = vy + (T - vy) * s, y1 = vy + (B - vy) * s;
    var toRimX = function (fx) { return vx + (fx - vx) / s; }, toRimY = function (fy) { return vy + (fy - vy) / s; };

    // floor tiles: columns centred on the pool, rows sliding with the page
    var t = '', w = '';
    var fx, fy, first = vx - Math.ceil((vx - x0) / TILE) * TILE;
    for (fx = first; fx <= x1 + 0.5; fx += TILE) {
      if (fx < x0 - 0.5) continue;
      t += 'M' + r(fx) + ' ' + r(y0) + 'V' + r(y1);
      // the joint on the near and far walls that meets this column
      w += 'M' + r(toRimX(fx)) + ' ' + T + 'L' + r(fx) + ' ' + r(y0) + 'M' + r(toRimX(fx)) + ' ' + B + 'L' + r(fx) + ' ' + r(y1);
    }
    var off = mod(-(window.scrollY || html.scrollTop), TILE);
    for (fy = y0 + mod(off - y0, TILE); fy <= y1 + 0.5; fy += TILE) {
      t += 'M' + r(x0) + ' ' + r(fy) + 'H' + r(x1);
      // the joint on the side walls that meets this row
      w += 'M' + L + ' ' + r(toRimY(fy)) + 'L' + r(x0) + ' ' + r(fy) + 'M' + R + ' ' + r(toRimY(fy)) + 'L' + r(x1) + ' ' + r(fy);
    }
    // rings: rim to floor, closer together as they go down
    RINGS.forEach(function (k) {
      var a = L + (x0 - L) * k, b = T + (y0 - T) * k, c = R + (x1 - R) * k, e = B + (y1 - B) * k;
      w += 'M' + r(a) + ' ' + r(b) + 'H' + r(c) + 'V' + r(e) + 'H' + r(a) + 'Z';
    });
    // the four corners, where the walls meet
    w += 'M' + L + ' ' + T + 'L' + r(x0) + ' ' + r(y0) + 'M' + R + ' ' + T + 'L' + r(x1) + ' ' + r(y0) +
         'M' + L + ' ' + B + 'L' + r(x0) + ' ' + r(y1) + 'M' + R + ' ' + B + 'L' + r(x1) + ' ' + r(y1);
    tiles.setAttribute('d', t);
    walls.setAttribute('d', w);
    edge.setAttribute('d', 'M' + r(x0) + ' ' + r(y0) + 'H' + r(x1) + 'V' + r(y1) + 'H' + r(x0) + 'Z');
    clipRect.setAttribute('x', r(x0)); clipRect.setAttribute('y', r(y0));
    clipRect.setAttribute('width', r(x1 - x0)); clipRect.setAttribute('height', r(y1 - y0));
  }

  function size() {
    W = html.clientWidth; H = window.innerHeight;
    var gap = W >= 900 ? 28 : 12;
    var nav = parseFloat(getComputedStyle(html).getPropertyValue('--nav-h')) || 60;
    L = gap; R = W - gap; T = nav + gap; B = H - gap;
    TILE = W >= 600 ? 36 : 28;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    rim.setAttribute('d', 'M' + L + ' ' + T + 'H' + R + 'V' + B + 'H' + L + 'Z');
  }
  // the vanishing point eases toward the scroll position; the tiles follow the page exactly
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
