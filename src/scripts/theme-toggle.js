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
      // A hero zsinórjának mozgását a cord.js adja (rugós inga).
      window.__toggleTheme();
    });
  });
  sync();
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
