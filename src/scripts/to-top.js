// A hamutál csak akkor látszik, ha a látogató már elgörgetett az oldal tetejéről.
(function () {
  var a = document.querySelector('[data-top]');
  if (!a) return;
  var queued = false;
  var set = function () {
    queued = false;
    a.classList.toggle('at-top', scrollY < innerHeight * 1.1);
  };
  addEventListener(
    'scroll',
    function () {
      if (!queued) {
        queued = true;
        requestAnimationFrame(set);
      }
    },
    { passive: true },
  );
  set();
})();
