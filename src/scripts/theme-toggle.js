(function () {
  var root = document.documentElement;
  var btns = [].slice.call(document.querySelectorAll('[data-theme-toggle]'));
  if (!btns.length) return;
  var sync = function () {
    var on = root.dataset.theme === 'light' ? 'true' : 'false';
    btns.forEach(function (b) {
      b.setAttribute('aria-pressed', on);
    });
  };
  btns.forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () {
      // A lámpa zsinórja meghúzva lefelé rándul, majd visszaugrik.
      var cord = b.closest('.cord');
      if (cord) {
        cord.classList.remove('tug');
        void cord.offsetWidth;
        cord.classList.add('tug');
      }
      window.__toggleTheme();
    });
  });
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
