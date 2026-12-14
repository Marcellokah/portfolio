// A háttérmozgás (ventilátor, eső) szüneteltetése: a gomb több helyen is szerepelhet, az állapot közös.
(function () {
  if (window.__motionButtons) return;
  window.__motionButtons = true;
  var root = document.documentElement;
  var init = function () {
    var btns = document.querySelectorAll('[data-motion-toggle]');
    var sync = function () {
      btns.forEach(function (b) {
        b.setAttribute('aria-pressed', root.classList.contains('paused') ? 'true' : 'false');
      });
    };
    btns.forEach(function (b) {
      b.hidden = false;
      b.addEventListener('click', function () {
        window.__toggleMotion();
        sync();
      });
    });
    sync();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
