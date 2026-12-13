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

  // Témaváltás: a régi és az új állapot egy rövid áttűnéssel cserélődik (View Transitions), ahol a böngésző
  // tudja és a látogató nem kért kevesebb mozgást. Csak az átlátszóság változik, a kompozitoron.
  window.__toggleTheme = function () {
    var next = d.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
    var apply = function () {
      d.dataset.theme = next;
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
  };
})();
