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

  /* Custom cursor */
  var cursor = document.querySelector('.hz-cursor');
  var cursorDot = document.querySelector('.hz-cursor-dot');
  if (cursor && cursorDot && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      cursorDot.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      cursor.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    });
    document.querySelectorAll('a, button').forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('hz-cursor-hover'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('hz-cursor-hover'); });
    });
  }

  /* Filter pills (Work page) */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targetSel = group.getAttribute('data-filter-group');
    var items = Array.prototype.slice.call(document.querySelectorAll(targetSel));
    var countEl = document.querySelector(group.getAttribute('data-filter-count') || '');
    var pills = Array.prototype.slice.call(group.querySelectorAll('.hz-filter-pill'));

    function apply(tag) {
      var shown = 0;
      items.forEach(function (item) {
        var tags = (item.getAttribute('data-tags') || '').split(' ');
        var match = tag === 'all' || tags.indexOf(tag) !== -1;
        item.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      if (countEl) countEl.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('is-active'); });
        pill.classList.add('is-active');
        apply(pill.getAttribute('data-filter'));
      });
    });

    var params = new URLSearchParams(location.search);
    var wanted = params.get('f');
    var wantedPill = wanted && pills.filter(function (p) { return p.getAttribute('data-filter') === wanted; })[0];
    var active = wantedPill || group.querySelector('.hz-filter-pill.is-active') || pills[0];
    pills.forEach(function (p) { p.classList.toggle('is-active', p === active); });
    apply(active ? active.getAttribute('data-filter') : 'all');
  });
})();
