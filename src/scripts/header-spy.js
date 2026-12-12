// Az a fiók áll nyitva, amelyik szakasznál a látogató éppen jár.
document.addEventListener('DOMContentLoaded', function () {
  var links = [].slice.call(document.querySelectorAll('[data-drawer]'));
  var pairs = links
    .map(function (a) {
      var u = new URL(a.href);
      if (u.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, '')) return null;
      var el = document.getElementById(u.hash.slice(1));
      return el ? { a: a, el: el } : null;
    })
    .filter(Boolean);
  if (!pairs.length) return;
  var queued = false;
  var spy = function () {
    queued = false;
    var line = scrollY + innerHeight * 0.5, current = null;
    pairs.forEach(function (p) {
      if (p.el.getBoundingClientRect().top + scrollY <= line) current = p;
    });
    pairs.forEach(function (p) {
      if (p === current) p.a.setAttribute('aria-current', 'location');
      else p.a.removeAttribute('aria-current');
    });
  };
  addEventListener(
    'scroll',
    function () {
      if (!queued) {
        queued = true;
        requestAnimationFrame(spy);
      }
    },
    { passive: true },
  );
  addEventListener('load', spy);
  spy();
});
