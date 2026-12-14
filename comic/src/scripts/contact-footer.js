  (function () {
    // Eső az üvegen: apró, álló cseppek, és lassan, meg-megakadva lecsorgó cseppek, amelyek nyomot húznak.
    // Csak akkor fut, ha az ablak látszik, a háttérmozgás nincs szüneteltetve és nincs csökkentett mozgás kérve;
    // különben egy álló képkocka látszik.
    var cv = document.querySelector('[data-rain]');
    if (cv && cv.getContext) {
      var root = document.documentElement, ctx = cv.getContext('2d');
      var W = 0, H = 0, dpr = 1, beads = [], runs = [], seen = false, rid = 0, last = 0;
      var rnd = function (a, b) {
        return a + Math.random() * (b - a);
      };
      var bead = function () {
        return { x: rnd(0, W), y: rnd(0, H), r: rnd(0.5, 1.7), a: rnd(0.18, 0.5) };
      };
      var spawn = function (anywhere) {
        return { x: rnd(0, W), y: anywhere ? rnd(-H * 0.2, H) : rnd(-60, -10), r: rnd(1.5, 3.1), v: 0, wait: rnd(0, 2.5), trail: [] };
      };
      var size = function () {
        var b = cv.getBoundingClientRect();
        dpr = Math.min(2, devicePixelRatio || 1);
        W = b.width;
        H = b.height;
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        beads = [];
        for (var i = 0, n = Math.round((W * H) / 3200); i < n; i++) beads.push(bead());
        runs = [];
        for (var k = 0, m = Math.max(6, Math.round(W / 62)); k < m; k++) runs.push(spawn(true));
        for (var j = 0; j < 90; j++) tick(0.05);
        paint();
      };
      var tick = function (dt) {
        runs.forEach(function (d, i) {
          if (d.wait > 0) {
            // Megakad; aztán megindul.
            d.wait -= dt;
            d.v *= 0.8;
          } else {
            d.v = Math.min(d.v + rnd(40, 160) * dt, 26 + d.r * 30);
            if (Math.random() < dt * 0.55) d.wait = rnd(0.3, 2.2);
          }
          var step = d.v * dt;
          if (step > 0.01) {
            d.x += rnd(-1, 1) * step * 0.22;
            d.y += step;
            d.trail.push({ x: d.x, y: d.y });
            if (d.trail.length > 110) d.trail.shift();
            // Az útjába eső álló cseppeket magával viszi (és hízik tőlük); máshol új csepp ül ki.
            for (var b = beads.length - 1; b >= 0; b--) {
              var q = beads[b];
              if (Math.abs(q.x - d.x) < d.r + q.r && Math.abs(q.y - d.y) < d.r * 1.6) {
                d.r = Math.min(3.6, d.r + q.r * 0.12);
                beads[b] = bead();
              }
            }
          }
          if (d.y - 120 > H) runs[i] = spawn(false);
        });
      };
      var paint = function () {
        ctx.clearRect(0, 0, W, H);
        beads.forEach(function (b) {
          ctx.fillStyle = 'rgba(242,242,240,' + b.a.toFixed(2) + ')';
          ctx.beginPath();
          ctx.ellipse(b.x, b.y, b.r * 0.8, b.r * 1.15, 0, 0, 6.3);
          ctx.fill();
        });
        ctx.lineCap = 'round';
        runs.forEach(function (d) {
          // A nyom a csepp felé vastagodik és erősödik, felül elvékonyodva eltűnik.
          var t = d.trail, n = t.length;
          for (var i = 1; i < n; i++) {
            var a = i / n;
            ctx.strokeStyle = 'rgba(242,242,240,' + (a * a * 0.42).toFixed(3) + ')';
            ctx.lineWidth = 0.4 + a * d.r * 0.75;
            ctx.beginPath();
            ctx.moveTo(t[i - 1].x, t[i - 1].y);
            ctx.lineTo(t[i].x, t[i].y);
            ctx.stroke();
          }
          // Csepp: felül keskeny, alul gömbölyű; apró fénypont rajta.
          var r = d.r;
          ctx.fillStyle = 'rgba(242,242,240,0.82)';
          ctx.beginPath();
          ctx.moveTo(d.x, d.y - r * 2.1);
          ctx.bezierCurveTo(d.x + r * 0.35, d.y - r * 1.1, d.x + r, d.y - r * 0.5, d.x + r, d.y + r * 0.15);
          ctx.arc(d.x, d.y + r * 0.15, r, 0, Math.PI);
          ctx.bezierCurveTo(d.x - r, d.y - r * 0.5, d.x - r * 0.35, d.y - r * 1.1, d.x, d.y - r * 2.1);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.ellipse(d.x - r * 0.35, d.y - r * 0.1, r * 0.22, r * 0.38, 0, 0, 6.3);
          ctx.fill();
        });
      };
      var frame = function (now) {
        rid = 0;
        var dt = Math.min(0.05, (now - last) / 1000 || 0.016);
        last = now;
        tick(dt);
        paint();
        go();
      };
      var go = function () {
        if (!rid && seen && root.classList.contains('motion') && !root.classList.contains('paused')) {
          rid = requestAnimationFrame(frame);
        }
      };
      size();
      addEventListener('resize', size);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) {
          seen = es[0].isIntersecting;
          last = performance.now();
          go();
        }).observe(cv);
      }
      new MutationObserver(function () {
        last = performance.now();
        go();
      }).observe(root, { attributes: true, attributeFilter: ['class'] });
    }
    var copy = document.querySelector('[data-copy]');
    if (copy && navigator.clipboard) {
      var label = copy.getAttribute('aria-label');
      copy.hidden = false;
      copy.addEventListener('click', function () {
        navigator.clipboard.writeText(copy.dataset.copy).then(function () {
          copy.setAttribute('aria-label', copy.dataset.done);
          copy.classList.add('done');
          setTimeout(function () {
            copy.setAttribute('aria-label', label);
            copy.classList.remove('done');
          }, 2000);
        });
      });
    }
  })();
