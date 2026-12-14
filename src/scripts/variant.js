// Két változat: a mostani (v2) és a képregényes (v1, a /comic alatt). A választás megmarad (localStorage);
// ha a látogató a másikat választotta, a megfelelő oldalára kerül, még a megjelenés előtt. JS nélkül a váltó
// sima link. A fájl a comic/src/scripts alatt is ugyanígy él.
(function () {
  var KEY = 'variant';
  var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/');
  var comic = /^\/comic(\/|$)/.test(path);
  var other = function () {
    if (comic) return path.replace(/^\/comic/, '').replace(/^$/, '/');
    // A változásnaplónak nincs képregényes párja: a nyelv főoldalára visz.
    if (/^\/(valtozasok|en\/changelog)$/.test(path)) return /^\/en/.test(path) ? '/comic/en' : '/comic';
    return path === '/' ? '/comic' : '/comic' + path;
  };
  var v = null;
  try {
    v = localStorage.getItem(KEY);
  } catch (e) {}
  if ((v === 'comic' && !comic) || (v === 'v2' && comic)) {
    location.replace(other() + location.hash);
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
