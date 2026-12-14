// A lámpa húzókapcsolója: hajló kötél, verlet-integrált pontlánc távolság-kényszerrel. A lánc első pontja a búra
// peremén rögzített, az utolsón lóg a fogantyú. A kötél SVG-görbe; a fogantyú a lánc végét követi (csak transform).
//  - megfogva húzható és lengethető: a vége a mutatót követi, a kötél utána hajlik; elengedve hullámozva lecsillapodik;
//  - lehúzva megnyúlik, elengedve visszarugózik;
//  - hoverre és elsuhanó egérre finoman megmozdul;
//  - kattintásra, billentyűvel (Enter, szóköz) lerándul. A témát a theme-toggle.js váltja (click esemény);
//    ha a látogató csak meglengette, de nem húzta le, a váltás elmarad.
// JS nélkül és csökkentett mozgásnál a statikus, egyenes zsinór látszik, a gomb ugyanúgy vált.
(function () {
  var cord = document.querySelector('[data-stage] .cord');
  var bead = cord && cord.querySelector('[data-cord]');
  var string = cord && cord.querySelector('.string');
  if (!bead || !string || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  var path = document.createElementNS(NS, 'path');
  svg.setAttribute('class', 'rope');
  svg.setAttribute('aria-hidden', 'true');
  svg.appendChild(path);
  cord.insertBefore(svg, string);
  cord.classList.add('live');

  var N = 12; // szegmensek száma
  var G = 2600; // gravitáció, px/s²
  var STEP = 1 / 120;
  var Ls = 0, l = 0, lCur = 0; // teljes hossz, szegmenshossz nyugalomban és most
  var x = [], y = [], px = [], py = [];
  var raf = 0, last = 0, acc = 0, drag = null, swung = false, idle = 0;

  var reset = function () {
    Ls = string.offsetHeight || 20;
    l = lCur = Ls / N;
    for (var i = 0; i <= N; i++) {
      x[i] = px[i] = 0;
      y[i] = py[i] = i * l;
    }
  };
  // A rögzítési pont a képernyőn: a .cord doboz felső közepe (a görgetéses emelés is benne van).
  var anchor = function () {
    var r = cord.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top };
  };

  var sim = function () {
    var i;
    for (i = 1; i <= N; i++) {
      var vx = (x[i] - px[i]) * 0.992, vy = (y[i] - py[i]) * 0.992;
      px[i] = x[i];
      py[i] = y[i];
      x[i] += vx;
      y[i] += vy + G * STEP * STEP;
    }
    if (drag) {
      x[N] = px[N] = drag.tx;
      y[N] = py[N] = drag.ty;
    }
    // Távolság-kényszer: a rögzített első pont felől, többször átjárva. A rögzített pont (és húzáskor a
    // megfogott vég) nem mozdul, a többi pont fele-fele arányban.
    for (var k = 0; k < 14; k++) {
      for (i = 0; i < N; i++) {
        var dx = x[i + 1] - x[i], dy = y[i + 1] - y[i];
        var d = Math.hypot(dx, dy) || 0.0001;
        var f = (d - lCur) / d;
        var wa = i === 0 ? 0 : 1, wb = drag && i + 1 === N ? 0 : 1;
        var s = wa + wb;
        if (!s) continue;
        x[i] += dx * f * (wa / s);
        y[i] += dy * f * (wa / s);
        x[i + 1] -= dx * f * (wb / s);
        y[i + 1] -= dy * f * (wb / s);
      }
    }
    // A búra tömör: a kötél nem lendülhet a pereme fölé.
    for (i = 1; i <= N; i++) if (y[i] < 1) y[i] = 1;
    // A megnyúlás rugóként, fokozatosan tér vissza.
    if (!drag) lCur = l + (lCur - l) * 0.96;
  };

  var render = function () {
    var d = 'M0 0';
    for (var i = 1; i < N; i++) d += 'Q' + x[i].toFixed(1) + ' ' + y[i].toFixed(1) + ' ' + ((x[i] + x[i + 1]) / 2).toFixed(1) + ' ' + ((y[i] + y[i + 1]) / 2).toFixed(1);
    d += 'L' + x[N].toFixed(1) + ' ' + y[N].toFixed(1);
    path.setAttribute('d', d);
    // A fogantyú a lánc végén, az utolsó szegmensek irányában lóg (balra kilengve az alja balra mutat).
    // A gomb (és a felirata) csak eltolódik; a fém fogantyút a --tilt forgatja.
    var a = Math.atan2(-(x[N] - x[N - 2]), y[N] - y[N - 2]);
    bead.style.transform = 'translate(' + x[N].toFixed(2) + 'px,' + (y[N] - Ls).toFixed(2) + 'px)';
    bead.style.setProperty('--tilt', a.toFixed(4) + 'rad');
  };

  var energy = function () {
    var e = Math.abs(lCur - l) * 4;
    for (var i = 1; i <= N; i++) e += Math.abs(x[i] - px[i]) + Math.abs(y[i] - py[i]) + Math.abs(x[i]) * 0.02;
    return e;
  };

  var frame = function (t) {
    var dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    acc += dt;
    while (acc >= STEP) {
      sim();
      acc -= STEP;
    }
    render();
    idle = energy() < 0.08 && !drag ? idle + 1 : 0;
    if (idle > 20) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(frame);
  };
  var wake = function () {
    idle = 0;
    if (!raf) {
      last = 0;
      acc = 0;
      raf = requestAnimationFrame(frame);
    }
  };
  // Lökés a lánc alsó részére (a sebesség a verletben az előző pozícióban él), lefelé erősödve.
  var kick = function (vx, vy) {
    for (var i = 1; i <= N; i++) {
      var w = i / N;
      px[i] -= vx * w * STEP;
      py[i] -= vy * w * STEP;
    }
    wake();
  };

  reset();
  render();
  addEventListener('resize', function () {
    if (Math.abs((string.offsetHeight || 20) - Ls) > 0.5) {
      reset();
      render();
    }
  });

  // Betöltéskor egy lágy lengés: jelzi, hogy a zsinór megfogható.
  setTimeout(function () {
    kick(-260, 0);
  }, 1200);

  // Hover: a fogantyú finoman meglendül, mintha hozzáérnél.
  bead.addEventListener('pointerenter', function (ev) {
    if (!drag && ev.pointerType === 'mouse') kick(ev.movementX > 0 ? 120 : -120, 40);
  });
  // Egérközelség: az elsuhanó mutató a sebességével arányosan, távolsággal gyengülve meglöki a kötelet.
  var lx = null, ly = null;
  addEventListener(
    'pointermove',
    function (ev) {
      if (drag || ev.pointerType !== 'mouse') return;
      if (lx !== null) {
        var a = anchor(), mx = ev.clientX - a.x, my = ev.clientY - a.y, hit = false;
        if (my > -20 && my < Ls + 60 && Math.abs(mx) < 120) {
          for (var i = 2; i <= N; i++) {
            var d = Math.hypot(mx - x[i], my - y[i]);
            if (d < 70) {
              var w = (1 - d / 70) * 0.35;
              px[i] -= (ev.clientX - lx) * w;
              py[i] -= (ev.clientY - ly) * w * 0.4;
              hit = true;
            }
          }
          if (hit) wake();
        }
      }
      lx = ev.clientX;
      ly = ev.clientY;
    },
    { passive: true },
  );

  // Megfogás: a lánc vége a mutatót követi (ugyanabba az irányba). Lefelé legfeljebb ~80 px-re nyúlik, oldalra
  // alig: oldalt a kötél kileng, nem tágul.
  var follow = function (ev) {
    var a = anchor();
    var tx = ev.clientX - a.x - drag.ox, ty = Math.max(4, ev.clientY - a.y - drag.oy);
    var d = Math.hypot(tx, ty), c = ty / (d || 1), max = Ls + 80 * c * c;
    if (d > max) {
      tx *= max / d;
      ty *= max / d;
      d = max;
    }
    drag.tx = tx;
    drag.ty = ty;
    lCur = Math.max(l, d / N);
    // Lehúzásnak csak a nyugalmi hossz alá érő függőleges húzás számít.
    drag.stretch = Math.max(drag.stretch, ty - Ls);
  };
  bead.addEventListener('pointerdown', function (ev) {
    var a = anchor();
    drag = { id: ev.pointerId, sx: ev.clientX, sy: ev.clientY, ox: ev.clientX - a.x - x[N], oy: ev.clientY - a.y - y[N], moved: false, stretch: 0 };
    follow(ev);
    bead.setPointerCapture(ev.pointerId);
    wake();
  });
  bead.addEventListener('pointermove', function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    if (Math.hypot(ev.clientX - drag.sx, ev.clientY - drag.sy) > 6) drag.moved = true;
    follow(ev);
  });
  var release = function (ev) {
    if (!drag || ev.pointerId !== drag.id) return;
    // Ha lengette, de nem húzta le, ne váltson témát (a click ezután érkezik).
    swung = drag.moved && drag.stretch < 22;
    drag = null;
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
      if (lCur < l * 1.2) lCur = l * 1.45;
      kick((Math.random() - 0.5) * 160, 900);
    },
    true,
  );
})();
