(function () {
  var root = document.documentElement;
  var foot = document.querySelector('[data-foot]');
  // A böngésző alsó sávja mögött (és túlgörgetéskor) a gyökér háttere látszik: amíg a lábléc a képen van, az is sötét.
  if (foot && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      root.classList.toggle('foot-in', es[0].isIntersecting);
    }).observe(foot);
  }
  // Írógép: a lap szövege betűnként jelenik meg, ahogy a gép a képbe gördül, és minden új betűnél leüt egy billentyű.
  // A felolvasó az eredeti szöveget kapja (rejtett másolat), a betűk aria-hidden; mozgás nélkül minden azonnal ott van.
  var tw = document.querySelector('[data-typewriter]');
  if (tw) {
    var chars = [];
    [].forEach.call(tw.querySelectorAll('[data-type]'), function (el) {
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      var sr = document.createElement('span');
      sr.className = 'visually-hidden';
      sr.textContent = text;
      var vis = document.createElement('span');
      vis.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < text.length; i++) {
        var c = document.createElement('span');
        c.setAttribute('data-ch', '');
        c.textContent = text[i];
        vis.appendChild(c);
        chars.push(c);
      }
      el.textContent = '';
      el.appendChild(sr);
      el.appendChild(vis);
    });
    var keys = tw.querySelectorAll('[data-key]');
    var machine = tw.querySelector('.machine');
    var shown = 0;
    var raf = 0;
    var show = function (n, strike) {
      n = Math.min(chars.length, n);
      for (var k = shown; k < n; k++) {
        chars[k].classList.add('on');
        // Gyors görgetésnél képkockánként legfeljebb három leütés, különben villódzás lenne.
        if (strike && k >= n - 3 && keys.length && chars[k].textContent !== ' ') {
          var key = keys[(chars[k].textContent.charCodeAt(0) * 7 + k) % keys.length];
          key.classList.add('down');
          setTimeout(key.classList.remove.bind(key.classList, 'down'), 90);
        }
      }
      shown = Math.max(shown, n);
      if (shown === chars.length) tw.classList.add('typed');
    };
    var step = function () {
      raf = 0;
      if (!root.classList.contains('motion')) return show(chars.length, false);
      var r = tw.getBoundingClientRect();
      var m = machine.getBoundingClientRect();
      var h = innerHeight;
      // Akkor indul, amikor a gép a kép aljára ér (hogy a leütések látsszanak), és kész, mire a gép alja is látszik.
      var t = (h * 0.95 - m.top) / Math.max(200, r.bottom - m.top - h * 0.05);
      show(Math.ceil(Math.max(0, Math.min(1, t)) * chars.length), true);
    };
    var ask = function () {
      if (!raf && shown < chars.length) raf = requestAnimationFrame(step);
    };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    new MutationObserver(ask).observe(root, { attributes: true, attributeFilter: ['class'] });
    step();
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
