(function () {
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var menuBtn = document.querySelector('.hz-menubtn');
  var overlay = document.querySelector('.hz-overlay');
  var closeBtn = document.querySelector('.hz-overlay__close');
  if (menuBtn && overlay) {
    menuBtn.addEventListener('click', function () { overlay.classList.add('is-open'); });
    if (closeBtn) closeBtn.addEventListener('click', function () { overlay.classList.remove('is-open'); });
    overlay.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { overlay.classList.remove('is-open'); });
    });
  }

  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.hz-navlinks a[href], .hz-overlay__links a[href]').forEach(function (a) {
    var href = a.getAttribute('href').split('/').pop();
    if (href === here || (href === 'index.html' && here === '')) a.setAttribute('aria-current', 'page');
  });

  var revealEls = document.querySelectorAll('.hz-rv');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
      var ro = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
        });
      }, { threshold: 0.08 });
      revealEls.forEach(function (el) { ro.observe(el); });
    }
  }

  document.querySelectorAll('[data-filter-input]').forEach(function (input) {
    var targetSel = input.getAttribute('data-filter-input');
    var items = Array.prototype.slice.call(document.querySelectorAll(targetSel));
    var countEl = document.querySelector(input.getAttribute('data-filter-count') || '');
    function apply() {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var text = (item.getAttribute('data-filter-text') || item.textContent).toLowerCase();
        var match = !q || text.indexOf(q) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      if (countEl) countEl.textContent = shown + (shown === 1 ? ' frame' : ' frames');
    }
    input.addEventListener('input', apply);
    apply();
  });
})();
