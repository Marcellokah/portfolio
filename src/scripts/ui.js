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

  // 2. Tervrajz: az oldal saját váza – minden komponens kerete, neve és a build adatai.
  var btn = document.querySelector('[data-xray-toggle]');
  var panel = document.querySelector('[data-xray-panel]');
  if (!btn) return;
  btn.hidden = false;
  var tagged = false;
  btn.addEventListener('click', function () {
    var on = root.dataset.xray !== 'on';
    if (on && !tagged) {
      tagged = true;
      [].forEach.call(document.querySelectorAll('[data-c]'), function (el) {
        var t = document.createElement('span');
        t.className = 'xr-tag';
        t.setAttribute('aria-hidden', 'true');
        t.textContent = '<' + el.tagName.toLowerCase() + '> ' + el.getAttribute('data-c');
        el.prepend(t);
      });
    }
    if (on) root.dataset.xray = 'on';
    else delete root.dataset.xray;
    btn.setAttribute('aria-pressed', String(on));
    if (panel) panel.hidden = !on;
  });
})();
