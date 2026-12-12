(function () {
  var root = document.documentElement;
  var foot = document.querySelector('[data-foot]');
  // A böngésző alsó sávja mögött (és túlgörgetéskor) a gyökér háttere látszik: amíg a lábléc a képen van, az is sötét.
  if (foot && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      root.classList.toggle('foot-in', es[0].isIntersecting);
    }).observe(foot);
  }
  var copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    var label = copy.getAttribute('aria-label');
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(copy.dataset.copy).then(function () {
        copy.setAttribute('aria-label', copy.dataset.done);
        copy.classList.add('done');
        setTimeout(function () {
          copy.setAttribute('aria-label', label);
          copy.classList.remove('done');
        }, 2000);
      });
    });
  }
})();
