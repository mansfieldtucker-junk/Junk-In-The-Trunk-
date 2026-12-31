/* Truck drives by and hauls off a pile of junk when someone taps a free quote button.
   On the 404 page it hauls off the numbers 4-0-4 once, when the page opens.
   Never blocks the page: the form scrolls or loads underneath while it plays. */
(function () {
  var KEY = 'jitt-truck', busy = false, img = new Image();
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  function load() { if (!img.src) img.src = '/truck-drive.webp'; }

  var S = 'stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  function svg(w, h, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="100%">' + body + '</svg>'; }
  // [width, height, x offset, y offset, art] all in units of a 100-unit truck
  var JUNK = [
    [30, 18, 0, 0, svg(120, 72, '<g ' + S + '><path d="M18 40V16q0-12 12-12h60q12 0 12 12v24" fill="#c8553d"/><path d="M60 5v30" fill="none"/><path d="M4 34q0-9 9-9t9 9v10h76V34q0-9 9-9t9 9v28H4z" fill="#e0714f"/><path d="M14 62v6M106 62v6"/></g>')],
    [16, 14, 29, 0, svg(80, 70, '<g ' + S + '><path d="M6 24h68v42H6z" fill="#c98b4b"/><path d="M6 24L18 6h22l0 18M74 24L62 6H40" fill="#e2ab6c"/><path d="M34 24h12v14H34z" fill="#f2d6a2"/></g>')],
    [15, 15, -13, 0, svg(80, 80, '<g ' + S + '><circle cx="40" cy="40" r="35" fill="#2f3440"/><circle cx="40" cy="40" r="17" fill="#fffaf0"/><path d="M40 6v10M40 64v10M6 40h10M64 40h10M16 16l7 7M57 57l7 7M64 16l-7 7M23 57l-7 7" stroke="#5a6170"/></g>')],
    [15, 17, 7, 15, svg(80, 90, '<g ' + S + '><path d="M40 24C10 30 4 62 10 78q4 8 30 8t30-8c6-16 0-48-30-54z" fill="#3b4252"/><path d="M28 6l12 16L54 6q-4 12-10 20h-8Q32 18 28 6z" fill="#ffda00"/><path d="M24 50q-4 10-2 20" fill="none" stroke="#7b8496"/></g>')],
    [11, 20, 24, 13, svg(60, 110, '<g ' + S + '><path d="M30 46v46" stroke-width="7"/><path d="M14 98q0-8 16-8t16 8v6H14z" fill="#b98b2f"/><path d="M18 6h24l14 40H4z" fill="#f4e3b8"/></g>')]
  ];
  function digit(n, x) { return [19, 25, x, 0, svg(76, 100, '<text x="38" y="92" text-anchor="middle" font-family="Barlow Condensed,Impact,sans-serif" font-weight="900" font-size="122" fill="#ffda00" stroke="#111" stroke-width="9" paint-order="stroke" stroke-linejoin="round">' + n + '</text>')]; }
  var lost = document.body.hasAttribute('data-lost');
  if (lost) JUNK = [digit(4, 26), digit(0, 6), digit(4, -14)];
  var WHEEL = svg(200, 200, '<circle cx="100" cy="100" r="94" fill="#2b2622" stroke="#111" stroke-width="8"/><circle cx="100" cy="100" r="80" fill="none" stroke="#4a4038" stroke-width="7" stroke-dasharray="16 9"/><circle cx="100" cy="100" r="58" fill="#8d9197" stroke="#111" stroke-width="6"/><g stroke="#e4e6e9" stroke-width="13" stroke-linecap="round"><path d="M100 52v96M52 100h96M66 66l68 68M134 66l-68 68"/></g><circle cx="100" cy="100" r="15" fill="#f3f4f6" stroke="#111" stroke-width="4"/>');

  function el(css, html) { var d = document.createElement('div'); d.style.cssText = 'position:absolute;' + css; if (html) d.innerHTML = html; return d; }

  function drive() {
    if (busy || calm.matches || !Element.prototype.animate || !img.naturalWidth) return;
    busy = true;
    var W = document.documentElement.clientWidth, T = Math.max(250, Math.min(460, W * .62)), u = T / 100;
    var road = Math.round(9 * u), ground = Math.round(road * .55), D = Math.round(2100 + Math.min(W, 1600) * .4);
    var lay = el('position:fixed;left:0;right:0;bottom:0;height:' + Math.round(75 * u) + 'px;pointer-events:none;overflow:hidden;z-index:60');
    lay.setAttribute('aria-hidden', 'true'); lay.className = 'quote-truck';
    lay.appendChild(el('left:0;right:0;bottom:0;height:' + road + 'px;background:repeating-linear-gradient(90deg,#ffda00 0 34px,transparent 34px 68px) 0 60%/100% 4px no-repeat,#2c323d;border-top:4px solid #111'));

    var from = W + 4, to = -T * 1.12, speed = (from - to) / D, px = W * .42 - 14 * u;
    var bedX = 72 * u, bedY = 24 * u;
    var truck = el('left:0;bottom:' + ground + 'px;width:' + T + 'px;height:' + 43.1 * u + 'px;z-index:3;will-change:transform');
    var body = el('left:0;top:0;width:100%');
    var pic = img.cloneNode(); pic.alt = ''; pic.style.cssText = 'display:block;width:100%;height:auto'; body.appendChild(pic);
    truck.appendChild(body);
    [35.1, 84.4].forEach(function (cx) {
      var w = el('left:' + (cx - 7.7) * u + 'px;bottom:0;width:' + 15.4 * u + 'px;height:' + 15.4 * u + 'px', WHEEL);
      truck.appendChild(w); w.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-360deg)' }], { duration: 420, iterations: Infinity });
    });
    body.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(' + -.9 * u + 'px)' }, { transform: 'translateY(0)' }], { duration: 240, iterations: Infinity });

    JUNK.forEach(function (j, i) {
      var w = j[0] * u, h = j[1] * u, x = px + j[2] * u, base = ground + j[3] * u;
      var b = el('left:0;bottom:' + base + 'px;width:' + w + 'px;height:' + h + 'px;z-index:' + (4 + i), j[4]);
      // time the front bumper reaches this piece, then it hops over and lands in the bed
      var hit = (from - (x + w * .6)) / speed, hop = 430, land = Math.min(D, hit + hop);
      var lx = from - speed * land + bedX + ((i * 5) % 17) * u - w * .3, up = -(bedY + 5 * u - j[3] * u);
      var mx = (x + lx) / 2, peak = -(50 * u - j[3] * u), end = to + bedX + ((i * 5) % 17) * u - w * .3;
      function t(a, c, r, s) { return 'translate(' + a + 'px,' + c + 'px) rotate(' + r + 'deg) scale(' + s + ')'; }
      b.animate([
        { transform: t(x, -8 * u, -8, 0), offset: 0, easing: 'cubic-bezier(.2,1.6,.4,1)' },
        { transform: t(x, 0, 0, 1), offset: Math.min(.12 + i * .012, hit / D * .7) },
        { transform: t(x, 0, 0, 1), offset: hit / D, easing: 'ease-out' },
        { transform: t(mx, peak, 150, .85), offset: (hit + hop / 2) / D, easing: 'ease-in' },
        { transform: t(lx, up, 340, .62), offset: land / D },
        { transform: t(end, up, 340, .62), offset: 1 }
      ], { duration: D, fill: 'both' });
      lay.appendChild(b);
    });
    lay.appendChild(truck); document.body.appendChild(lay);
    lay.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160 });
    var run = truck.animate([{ transform: 'translateX(' + from + 'px)' }, { transform: 'translateX(' + to + 'px)' }], { duration: D, fill: 'both' });
    function done() { if (!lay.parentNode) return; var f = lay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }); f.onfinish = function () { lay.remove(); busy = false; }; }
    run.onfinish = done; setTimeout(function () { lay.remove(); busy = false; }, D + 1500);
  }
  function play() { load(); if (img.complete) drive(); else img.addEventListener('load', drive, { once: true }); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#quote"]');
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (document.getElementById('quote')) play();
    else { try { sessionStorage.setItem(KEY, '1'); } catch (x) {} }
  });
  try { if (document.getElementById('quote') && sessionStorage.getItem(KEY)) { sessionStorage.removeItem(KEY); play(); } } catch (x) {}
  if (!calm.matches) addEventListener('load', function () { setTimeout(lost ? play : load, lost ? 700 : 1200); });
})();
