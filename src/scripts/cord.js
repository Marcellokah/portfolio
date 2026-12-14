// A lámpa húzókapcsolójának fizikája: rugós inga. A zsinór teteje a búra peremén rögzített pont, onnan leng
// (szög) és nyúlik (megnyúlás); a fogantyú a zsinór végén marad, így húzáskor sincs hézag. Csak transform.
//  - megfogva húzható és lengethető, elengedve visszaleng és lecsillapodik;
//  - egérrel elsuhanva mellette, és hoverre finoman megmozdul;
//  - kattintásra, billentyűvel (Enter, szóköz) lerándul. A témát a theme-toggle.js váltja (click esemény);
//    ha a látogató csak meglengette, de nem húzta le, a váltás elmarad.
// Csökkentett mozgásnál nem fut: a zsinór áll, a gomb ugyanúgy vált.
(function () {
  var cord = document.querySelector('[data-stage] .cord');
  var bead = cord && cord.querySelector('[data-cord]');
  var string = cord && cord.querySelector('.string');
  if (!bead || !string || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var th = 0, w = 0, e = 0, v = 0; // szög (rad), szögsebesség, megnyúlás (px), nyúlási sebesség
  var raf = 0, last = 0, drag = null, swung = false;
  var K_A = 28, D_A = 2.6, K_E = 240, D_E = 11; // rugóállandók és csillapítás

  var L = function () {
    return string.offsetHeight + 22; // a fogantyú közepéig
  };
  // A rögzítési pont: a doboz bal széle (left: 79%) a -50%-os eltolással épp a zsinór közepe; a szülő doboza a
  // görgetéses mozgással együtt mozog, ezért mindig onnan számoljuk.
  var anchor = function () {
    var p = cord.offsetParent.getBoundingClientRect();
    return { x: p.left + cord.offsetLeft, y: p.top + cord.offsetTop };
  };
  var render = function () {
    var len = string.offsetHeight || 1;
    cord.style.transform = 'rotate(' + th + 'rad)';
    string.style.transform = 'scaleY(' + (len + e) / len + ')';
    bead.style.transform = 'translateY(' + e + 'px)';
  };
  var step = function (t) {
    var dt = Math.min(0.033, (t - (last || t)) / 1000);
    last = t;
    if (!drag) {
      // Két részlépés a stabilitásért.
      for (var i = 0; i < 2; i++) {
        var h = dt / 2;
        w += (-K_A * Math.sin(th) - D_A * w) * h;
        th += w * h;
        v += (-K_E * e - D_E * v) * h;
        e += v * h;
      }
      th = Math.max(-0.7, Math.min(0.7, th));
      e = Math.max(-6, Math.min(90, e));
    }
    render();
    if (drag || Math.abs(th) > 0.0015 || Math.abs(w) > 0.004 || Math.abs(e) > 0.15 || Math.abs(v) > 0.5) {
      raf = requestAnimationFrame(step);
    } else {
      th = w = e = v = 0;
      render();
      raf = 0;
    }
  };
  var wake = function () {
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(step);
    }
  };

  // Betöltéskor egy lágy lökés: jelzi, hogy a zsinór megfogható.
  setTimeout(function () {
    w += 0.9;
    wake();
  }, 1200);

  // Hover: a fogantyú finoman megbillen és megnyúlik, mintha hozzáérnél.
  bead.addEventListener('pointerenter', function () {
    v += 70;
    w -= 0.25;
    wake();
  });
  // Egérközelség: ha a mutató elsuhan mellette, a sebességével arányosan meglöki.
  var px = null;
  addEventListener(
    'pointermove',
    function (ev) {
      if (drag || ev.pointerType !== 'mouse') return;
      var r = bead.getBoundingClientRect();
      var dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2);
      var d = Math.hypot(dx, dy);
      if (px && d < 140) {
        w += (ev.clientX - px) * 0.004 * (1 - d / 140);
        wake();
      }
      px = ev.clientX;
    },
    { passive: true },
  );

  // Megfogás és húzás: a zsinór a mutató felé fordul és megnyúlik; elengedve a rugók visszahúzzák.
  bead.addEventListener('pointerdown', function (ev) {
    var a = anchor();
    drag = { id: ev.pointerId, a: a, l: L(), x: ev.clientX, y: ev.clientY, moved: false, t: performance.now(), th: th, e: e };
    bead.setPointerCapture(ev.pointerId);
    wake();
  });
  bead.addEventListener('pointermove', function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    if (Math.hypot(ev.clientX - drag.x, ev.clientY - drag.y) > 6) drag.moved = true;
    var dx = ev.clientX - drag.a.x, dy = Math.max(8, ev.clientY - drag.a.y);
    var now = performance.now(), dt = Math.max(0.008, (now - drag.t) / 1000);
    var nth = Math.max(-0.7, Math.min(0.7, Math.atan2(dx, dy)));
    var ne = Math.max(-6, Math.min(90, Math.hypot(dx, dy) - drag.l));
    w = (nth - th) / dt;
    v = (ne - e) / dt;
    th = nth;
    e = ne;
    drag.t = now;
  });
  var release = function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    // Ha lengette, de nem húzta le, ne váltson témát (a click ezután érkezik).
    swung = drag.moved && e < 22;
    drag = null;
    w = Math.max(-6, Math.min(6, w));
    v = Math.max(-1500, Math.min(1500, v));
    wake();
  };
  bead.addEventListener('pointerup', release);
  bead.addEventListener('pointercancel', release);

  // A click előbb ide ér (elfogó fázis a szülőn): elengedett lengetésnél elnyeljük, különben lerándul.
  cord.addEventListener(
    'click',
    function (ev) {
      if (swung) {
        swung = false;
        ev.stopPropagation();
        ev.preventDefault();
        return;
      }
      v += 520;
      w += (Math.random() - 0.5) * 0.6;
      wake();
    },
    true,
  );
})();
