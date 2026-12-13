(function () {
  var btn = document.querySelector('[data-copy]');
  if (!btn || !navigator.clipboard) return;
  var label = btn.querySelector('[data-copy-label]');
  var status = document.querySelector('[data-copy-status]');
  var original = label.textContent;
  var timer;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(function () {
      label.textContent = btn.getAttribute('data-done');
      if (status) status.textContent = btn.getAttribute('data-done');
      clearTimeout(timer);
      timer = setTimeout(function () {
        label.textContent = original;
        if (status) status.textContent = '';
      }, 2000);
    });
  });
})();
