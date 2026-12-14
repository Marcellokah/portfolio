// Két apró, progresszív viselkedés. JavaScript nélkül egyik sem kell: a menü végig látszik, a tervrajz-gomb rejtve marad.
(function () {
  var root = document.documentElement;

  // 1. Telefonon az alsó menü lefelé görgetéskor félrehúzódik, fölfelé görgetéskor és a lap alján visszajön.
  var narrow = matchMedia('(max-width: 47.99rem) and (min-height: 30rem)');
  var last = scrollY;
  addEventListener(
    'scroll',
    function () {
      var y = scrollY;
      var atEnd = innerHeight + y >= root.scrollHeight - 96;
      if (!narrow.matches || atEnd || y < 160) root.classList.remove('nav-away');
      else if (y > last + 6) root.classList.add('nav-away');
      else if (y < last - 6) root.classList.remove('nav-away');
      last = y;
    },
    { passive: true },
  );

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
  if (!btns.length && !document.querySelector('[data-view-cycle]')) return;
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
  // A fejléc nézetváltója: alap → fejlesztői (tervrajz) → képregényes változat. Gombként viselkedik; a neve az
  // aktuális és a következő nézetet mondja be.
  var cycle = document.querySelector('[data-view-cycle]');
  var name = cycle && cycle.querySelector('[data-view-name]');
  var label = function (on) {
    if (!cycle) return;
    var d = cycle.dataset;
    name.textContent = d.label.replace('{cur}', on ? d.dev : d.base).replace('{next}', on ? d.comic : d.dev);
    cycle.setAttribute('aria-pressed', String(on));
  };
  var set = function (on) {
    if (on) {
      tag();
      root.dataset.xray = 'on';
    } else delete root.dataset.xray;
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(on));
    });
    label(on);
    if (panel) panel.hidden = !on;
  };
  var flip = function (on) {
    sweep();
    if (document.startViewTransition && !still.matches) {
      document.startViewTransition(function () {
        set(on);
      });
    } else set(on);
  };
  // A képregényes nézetben a váltó sima link vissza az alap nézetre.
  if (root.dataset.view === 'comic') cycle = null;
  if (cycle) {
    cycle.setAttribute('role', 'button');
    label(false);
    cycle.addEventListener('click', function (e) {
      // Fejlesztői nézetből a link visz tovább a képregényes változatra (a választást a variant.js jegyzi meg).
      if (root.dataset.xray === 'on') return;
      e.preventDefault();
      flip(true);
    });
    cycle.addEventListener('keydown', function (e) {
      if (e.key === ' ') {
        e.preventDefault();
        cycle.click();
      }
    });
  }
  btns.forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      flip(root.dataset.xray !== 'on');
    });
  });
})();
