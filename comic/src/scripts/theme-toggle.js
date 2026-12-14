(function () {
  var btn = document.querySelector('[data-theme-toggle]');
  if (!btn) return;
  var root = document.documentElement;
  var sync = function () {
    btn.setAttribute('aria-pressed', root.dataset.theme === 'light' ? 'true' : 'false');
  };
  btn.hidden = false;
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  btn.addEventListener('click', function () {
    window.__toggleTheme();
  });
})();
