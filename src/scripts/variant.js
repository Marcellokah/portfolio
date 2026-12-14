// Két nézet: az alap (v2) és a képregényes (ugyanez az oldal a /comic alatt). A választás megmarad (localStorage);
// ha a látogató a képregényeset választotta, egy alap nézetű link is annak a párjára visz, még a megjelenés előtt.
// JavaScript nélkül a váltó sima link.
(function () {
  var KEY = 'variant';
  var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  var comic = /^\/comic(\/|$)/.test(path);
  var other = function () {
    if (comic) return path.replace(/^\/comic/, '') || '/';
    return path === '/' ? '/comic' : '/comic' + path;
  };
  var v = null;
  try {
    v = localStorage.getItem(KEY);
  } catch (e) {}
  if ((v === 'comic' && !comic) || (v === 'v2' && comic)) {
    location.replace(other() + location.search + location.hash);
    return;
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[data-variant]');
    if (!a || e.defaultPrevented) return;
    try {
      localStorage.setItem(KEY, a.dataset.variant);
    } catch (err) {}
  });
})();
