  (function () {
    var root = document.documentElement;
    var scenes = [];
    var views = [];
    var stacks = [];
    var queued = false;
    // A lábléc és a munkalista a szkript után jön a dokumentumban, ezért a gyűjtés megvárja a teljes DOM-ot.
    function collect() {
      scenes = [].slice.call(document.querySelectorAll('[data-scene]'));
      views = [].slice.call(document.querySelectorAll('[data-view]'));
      stacks = [].slice.call(document.querySelectorAll('[data-stack] > *'));
      update();
    }
    function clamp(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }
    function update() {
      queued = false;
      if (!root.classList.contains('motion')) return;
      var vh = innerHeight;
      // Előbb minden méretet kiolvas, csak utána ír: így képkockánként egyetlen tördelés van, nem minden elemnél egy.
      var writes = [];
      scenes.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < -vh || r.top > 2 * vh) return;
        var from = Number(s.dataset.from || 0) * vh;
        writes.push([s, '--p', clamp((from - r.top) / (r.height - vh + from)).toFixed(4)]);
      });
      views.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > 2 * vh) return;
        writes.push([el, '--v', clamp((vh - r.top) / (vh * 0.7)).toFixed(4)]);
      });
      // Egymásra csúszó lapok: amelyiket a következő takarja, az hátralép.
      var tops = stacks.map(function (el) {
        return el.getBoundingClientRect();
      });
      stacks.forEach(function (el, i) {
        var next = tops[i + 1];
        writes.push([el, '--c', (next ? clamp(1 - (next.top - tops[i].top) / tops[i].height) : 0).toFixed(4)]);
      });
      writes.forEach(function (w) {
        if (w[0].style.getPropertyValue(w[1]) !== w[2]) w[0].style.setProperty(w[1], w[2]);
      });
    }
    function queue() {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    }
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    new MutationObserver(queue).observe(root, { attributes: true, attributeFilter: ['class'] });
    collect();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', collect);

    // A munkák illusztrációi egy ciklust játszanak le, amikor a lapjuk a nézetbe ér.

    // A lámpa: kapcsolóként a témát váltja (a fejléc kapcsolóján keresztül, hogy egy helyen legyen az állapot),
    // egérrel a fénykúp a mutató felé dől, kattintásra meglendül.
    var hero = document.querySelector('[data-hero]');
    var pull = hero && hero.querySelector('[data-pull]');
    var pullBtn = pull && pull.querySelector('[data-pull-toggle]');
    if (pullBtn) {
      var syncPull = function () {
        pullBtn.setAttribute('aria-pressed', root.dataset.theme === 'light' ? 'true' : 'false');
      };
      pullBtn.hidden = false;
      pull.classList.add('ready');
      syncPull();
      new MutationObserver(syncPull).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

      // A zsinór láncként mozog (Verlet-integrálás): fent a mennyezetnél rögzített, lent a fogantyú húzza.
      // Húzáskor a zsinór a rögzítésen át enged utána (a szakaszok megnyúlnak), a teteje a helyén marad.
      // Erős csillapítás, hogy nyugodt legyen; ha megnyugodott, a számolás leáll.
      var pinEl = hero.querySelector('.pin');
      var ropes = pull.querySelectorAll('[data-rope]');
      var knob = pull.querySelector('[data-knob]');
      var mount = pull.querySelector('[data-mount]');
      // Nyugodt zsinór: fent rögzített, a vége a kezet követi, elengedve túllendülés nélkül (kritikusan
      // csillapítva) tér vissza; a zsinór íve egyetlen, késleltetve követő ponttal hajlik. Nincs lánc, nincs lengés.
      var MAX = 56, L = 200, ex = 0, ey = 0, vx = 0, vy = 0, cx = 0, cy = -100, drag = null, grab = null, peak = 0, raf = 0;
      var bend = function () {
        var dist = Math.sqrt(ex * ex + (ey + L) * (ey + L));
        var slack = dist < L ? Math.sqrt(L * L - dist * dist) * 0.35 : 0;
        return { x: ex / 2, y: (ey - L) / 2 + slack };
      };
      var draw = function () {
        var d = 'M0 ' + (-L).toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);
        for (var k = 0; k < ropes.length; k++) ropes[k].setAttribute('d', d);
        var ang = (Math.atan2(cx - ex, ey - cy) * 180) / Math.PI;
        knob.setAttribute('transform', 'translate(' + ex.toFixed(1) + ' ' + ey.toFixed(1) + ') rotate(' + ang.toFixed(1) + ')');
        mount.setAttribute('cy', (-L).toFixed(1));
      };
      var measure = function () {
        var a = pull.getBoundingClientRect(), b = pinEl.getBoundingClientRect();
        var raw = getComputedStyle(pull).getPropertyValue('--anchor').trim();
        var off = parseFloat(raw) || 0;
        if (/rem$/.test(raw)) off *= parseFloat(getComputedStyle(root).fontSize);
        L = Math.max(40, a.top - b.top - off);
        ex = ey = vx = vy = 0;
        cx = 0;
        cy = -L / 2;
        draw();
      };
      var ropeStep = function () {
        if (drag) {
          ex = drag.x;
          ey = drag.y;
          vx = vy = 0;
        } else {
          vx = (vx - ex * 0.05) * 0.62;
          vy = (vy - ey * 0.05) * 0.62;
          ex += vx;
          ey += vy;
        }
        var t = bend();
        cx += (t.x - cx) * 0.3;
        cy += (t.y - cy) * 0.3;
        if (!drag && Math.abs(ex) + Math.abs(ey) < 0.15 && Math.abs(vx) + Math.abs(vy) < 0.05 && Math.abs(t.x - cx) + Math.abs(t.y - cy) < 0.3) {
          raf = 0;
          measure();
          return;
        }
        draw();
        raf = requestAnimationFrame(ropeStep);
      };
      var wake = function () {
        if (!raf && root.classList.contains('motion')) raf = requestAnimationFrame(ropeStep);
      };
      var pullTo = function (e) {
        var x = grab.ex + e.clientX - grab.px, y = grab.ey + e.clientY - grab.py;
        var dy = y + L, dist = Math.sqrt(x * x + dy * dy) || 1, max = L + MAX;
        if (dist > max) {
          x = (x / dist) * max;
          y = (dy / dist) * max - L;
          dist = max;
        }
        var stretch = Math.max(0, dist - L);
        peak = Math.max(peak, Math.abs(x) + Math.abs(y));
        drag = { x: x, y: y };
        pull.classList.toggle('taut', stretch > 30);
      };
      pullBtn.addEventListener('pointerdown', function (e) {
        if (!root.classList.contains('motion') || e.button > 0) return;
        pullBtn.setPointerCapture(e.pointerId);
        peak = 0;
        grab = { ex: ex, ey: ey, px: e.clientX, py: e.clientY };
        pullTo(e);
        wake();
      });
      pullBtn.addEventListener('pointermove', function (e) {
        if (drag) pullTo(e);
      });
      // Egérrel és ujjal tényleg meg kell húzni: a kapcsoló elengedéskor vált, ha a zsinór akkor feszes.
      pullBtn.addEventListener('pointerup', function () {
        if (!drag) return;
        var pulled = pull.classList.contains('taut');
        drag = null;
        pull.classList.remove('taut');
        wake();
        if (pulled) window.__toggleTheme();
      });
      pullBtn.addEventListener('pointercancel', function () {
        drag = null;
        pull.classList.remove('taut');
        wake();
      });
      var tug = function (power) {
        vy += power;
        wake();
      };
      // Billentyűzetről (Enter, szóköz) és mozgás nélküli nézetben a gomb közvetlenül kapcsol; mutatóval
      // a puszta kattintás csak megrántja kicsit a zsinórt. Húzás nélküli kapcsoló a láblécben van.
      pullBtn.addEventListener('click', function (e) {
        if (!root.classList.contains('motion')) {
          window.__toggleTheme();
        } else if (e.detail === 0) {
          used = true;
          window.__toggleTheme();
          tug(7);
        } else if (peak < 12) {
          tug(5);
        }
      });
      measure();
      addEventListener('resize', measure);
      addEventListener('load', measure);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      // Felirat helyett a zsinór maga jelzi, hogy meghúzható: amíg a látogató nem nyúlt hozzá, időnként
      // kettőt rándul, mintha valaki megrángatná. Szüneteltetett mozgásnál és elgörgetve nem.
      var used = false;
      pullBtn.addEventListener('pointerdown', function () {
        used = true;
      });
      var beckon = function () {
        if (used || drag || raf || root.classList.contains('paused') || scrollY > innerHeight * 0.4) return;
        measure();
        tug(11);
        setTimeout(function () {
          if (!drag) tug(8);
        }, 380);
      };
      setTimeout(beckon, 2200);
      setInterval(beckon, 5200);
    }

    // Billentyűzettel a képen lévő linkre lépve a jelenet a végére görget, hogy a szöveg látsszon.
    // A Rólam-jelenet a munkák után, a szkript után jön a dokumentumban, ezért a teljes DOM-ot várja meg.
    function bindLook() {
      var look = document.querySelector('[data-look]');
      var over = look && look.querySelector('[data-over]');
      if (!over) return;
      over.addEventListener('focusin', function () {
        if (!root.classList.contains('motion')) return;
        var r = look.getBoundingClientRect();
        var from = Number(look.dataset.from || 0) * innerHeight;
        var span = r.height - innerHeight + from;
        var p = (from - r.top) / span;
        if (p >= 0.85 && p <= 1) return;
        scrollTo({ top: scrollY + r.top - from + span * 0.95, behavior: 'instant' });
        update();
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindLook);
    else bindLook();
  })();

// A hero adatsora kódként gépelődik be, közben kétszer-háromszor visszatöröl és javít; egyszer fut, aztán áll.
(function () {
  var root = document.documentElement;
  var p = document.querySelector('[data-tagline]');
  if (!p || !root.classList.contains('motion') || root.classList.contains('paused')) return;
  var steps = JSON.parse(p.dataset.steps);
  var fx = p.querySelector('.tl-fx');
  var timers = [];
  var stopped = false;
  var mo;
  var wait = function (ms) {
    return new Promise(function (r) {
      timers.push(setTimeout(r, ms));
    });
  };
  var finish = function () {
    if (stopped) return;
    stopped = true;
    if (mo) mo.disconnect();
    timers.forEach(clearTimeout);
    root.classList.remove('tl-run');
    fx.textContent = '';
  };
  mo = new MutationObserver(function () {
    if (root.classList.contains('paused')) finish();
  });
  mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  addEventListener(
    'scroll',
    function () {
      if (scrollY > innerHeight * 0.4) finish();
    },
    { passive: true },
  );
  var hl = function (code) {
    return code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/'[^'\n]*'?/g, function (m) {
        return '<b>' + m + '</b>';
      });
  };
  var cur = '';
  var show = function () {
    fx.innerHTML = hl(cur) + '<span class="caret"></span>';
  };
  async function run() {
    for (var i = 0; i < steps.length && !stopped; i++) {
      var st = steps[i];
      if (typeof st === 'number') {
        await wait(480);
        for (var d = 0; d < -st && !stopped; d++) {
          cur = cur.slice(0, -1);
          show();
          await wait(40);
        }
        await wait(200);
        continue;
      }
      for (var j = 0; j < st.length && !stopped; j++) {
        cur += st[j];
        show();
        await wait(st[j] === '\n' ? 160 : st[j] === ' ' ? 30 : 24 + Math.random() * 36);
      }
    }
    if (stopped) return;
    await wait(1100);
    finish();
  }
  root.classList.add('tl-run');
  show();
  setTimeout(run, 900);
})();
