(function () {
  var d = document.documentElement;
  var t = null;
  try {
    t = localStorage.getItem('theme');
  } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  d.dataset.theme = t;


  // Felkapcsoláskor (világos témára) az oldal úgy gyullad be, mint egy régi fénycső: rövid felvillanás,
  // sötét, hosszabb felvillanás, sötét, aztán égve marad. Lekapcsoláskor egyetlen rövid utóvillanás van.
  // Másodpercenként háromnál kevesebb villanás (WCAG 2.3.1); kevesebb mozgást kérőknek villanás nélkül.
  // A cél mindig a "target": gyors újrakattintás sem ragad be.
  var target = d.dataset.theme === 'light' ? 'light' : 'dark';
  var timers = [];
  // A háttérmozgás (ventilátor, eső) szüneteltethető; a választás megmarad.
  try {
    if (localStorage.getItem('motion') === 'off') d.classList.add('paused');
  } catch (e) {}
  window.__toggleMotion = function () {
    var off = d.classList.toggle('paused');
    try {
      localStorage.setItem('motion', off ? 'off' : 'on');
    } catch (e) {}
  };
  window.__toggleTheme = function () {
    var prev = target;
    target = prev === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', target);
    } catch (e) {}
    timers.forEach(clearTimeout);
    timers = [];
    d.dataset.theme = target;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var next = target;
    var at = function (ms, theme) {
      timers.push(setTimeout(function () { d.dataset.theme = theme; }, ms));
    };
    if (next === 'light') {
      at(60, prev);
      at(420, next);
      at(540, prev);
      at(1150, next);
    } else {
      at(140, prev);
      at(230, next);
    }
  };
})();
