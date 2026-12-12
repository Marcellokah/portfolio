(function () {
  if (!matchMedia('(max-width: 47.99rem)').matches) return;
  document.querySelectorAll('[data-uses]').forEach(function (g) {
    var b = g.querySelector('.why');
    g.classList.add('shut');
    b.hidden = false;
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      g.classList.toggle('shut', !open);
    });
  });
})();
