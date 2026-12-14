// Apró, progresszív viselkedések. JavaScript nélkül egyik sem kell: a menü a sávban látszik, a tervrajz-gomb rejtve marad.
(function () {
  var root = document.documentElement;

  // 0. A lábléc évszáma: a build az aktuális évet írja be, itt a látogató órája szerint frissül, ha azóta új év jött.
  [].forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // 1. Telefonon a fejléc hamburgere nyitja a menüt. Nyitva a fókusz a menüben marad (Tab körbejár), a lap mögötte
  // nem görgethető és nem érhető el (inert); Esc, a háttér érintése vagy egy pont választása bezárja.
  var header = document.querySelector('.site-header');
  var burger = header && header.querySelector('[data-menu-toggle]');
  var menu = header && header.querySelector('[data-menu]');
  if (burger && menu) {
    var phone = matchMedia('(max-width: 47.99rem)');
    var focusables = function () {
      return [].slice.call(menu.querySelectorAll('a[href], button:not([hidden])')).concat(
        [].slice.call(header.querySelectorAll('.bar > [data-theme-toggle]:not([hidden])')),
        burger,
      );
    };
    var open = function (on, back) {
      header.classList.toggle('open', on);
      burger.setAttribute('aria-expanded', String(on));
      root.classList.toggle('menu-open', on);
      [].forEach.call(document.body.children, function (el) {
        if (el !== header && el.tagName !== 'SCRIPT') el.inert = on;
      });
      if (on) focusables()[0].focus();
      else if (back) burger.focus();
    };
    header.classList.add('has-menu');
    burger.hidden = false;
    burger.addEventListener('click', function () {
      open(burger.getAttribute('aria-expanded') !== 'true');
    });
    header.querySelector('[data-menu-scrim]').addEventListener('click', function () {
      open(false);
    });
    menu.addEventListener('click', function (e) {
      if (phone.matches && e.target.closest('a, [data-xray-toggle]')) open(false);
    });
    header.addEventListener('keydown', function (e) {
      if (!header.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        open(false, true);
      } else if (e.key === 'Tab') {
        var f = focusables();
        var i = f.indexOf(document.activeElement);
        var next = e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : i === f.length - 1 ? 0 : i + 1;
        e.preventDefault();
        f[next].focus();
      }
    });
    phone.addEventListener('change', function () {
      if (!phone.matches && header.classList.contains('open')) open(false);
    });
  }

  // 1b. Telefonos kártyasorok: Tabbal egy félig kilógó kártyára lépve a böngésző nem lapoz oda; itt a sáv a
  // fókuszt kapó kártyát a helyére görgeti. Csak akkor, ha a sáv valóban oldalra görgethető.
  [].forEach.call(document.querySelectorAll('[data-work-list], .career .log'), function (rail) {
    rail.addEventListener('focusin', function (e) {
      if (rail.scrollWidth <= rail.clientWidth + 1) return;
      var card = e.target.closest('[data-work-list] > li, .log > li');
      if (!card) return;
      var to =
        rail.scrollLeft +
        card.getBoundingClientRect().left -
        rail.getBoundingClientRect().left -
        (parseFloat(getComputedStyle(rail).scrollPaddingLeft) || 0);
      rail.scrollTo({ left: to, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });

  // 2. Átvilágítás: a lámpa tervrajzzá „világítja át” az oldalt. Minden komponens keretet és nevet kap, mellette
  // az élőben megszámolt elemszámát; a panel a build valós adatait mutatja. Bekapcsoláskor egy fénysáv söpör végig.
  var btns = [].slice.call(document.querySelectorAll('[data-xray-toggle]'));
  var panel = document.querySelector('[data-xray-panel]');
  if (!btns.length) return;
  var nodes = root.lang === 'en' ? 'nodes' : 'elem';
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  // A címke a komponens nevét, élőben megszámolt elemszámát és bekapcsoláskori méretét (CSS-pixelben) mutatja.
  var tags = [];
  var tag = function () {
    if (!tags.length) {
      [].forEach.call(document.querySelectorAll('[data-c]'), function (el) {
        var t = document.createElement('span');
        t.className = 'xr-tag';
        t.setAttribute('aria-hidden', 'true');
        el.prepend(t);
        tags.push([el, t]);
      });
    }
    tags.forEach(function (p) {
      var r = p[0].getBoundingClientRect();
      p[1].textContent =
        '<' + p[0].tagName.toLowerCase() + '> ' + p[0].getAttribute('data-c') + ' · ' +
        p[0].querySelectorAll('*').length + ' ' + nodes + ' · ' + Math.round(r.width) + '×' + Math.round(r.height);
    });
  };
  var sweep = function () {
    if (still.matches) return;
    var s = document.createElement('div');
    s.className = 'xr-scan';
    s.setAttribute('aria-hidden', 'true');
    document.body.appendChild(s);
    s.addEventListener('animationend', function () {
      s.remove();
    });
  };
  var set = function (on) {
    if (on) {
      tag();
      root.dataset.xray = 'on';
    } else delete root.dataset.xray;
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(on));
    });
    if (panel) panel.hidden = !on;
  };
  btns.forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      var on = root.dataset.xray !== 'on';
      sweep();
      if (document.startViewTransition && !still.matches) {
        document.startViewTransition(function () {
          set(on);
        });
      } else set(on);
    });
  });
})();
