/* HoWz Studios. Vanilla, no dependencies. */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  root.classList.remove('no-js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* Nav */
  var nav = $('.nav'), burger = $('.burger'), links = $('.links');
  function stuck() { nav.classList.toggle('is-stuck', window.scrollY > 8); }
  stuck(); window.addEventListener('scroll', stuck, { passive: true });
  if (burger) {
    burger.addEventListener('click', function () {
      var o = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', o);
      burger.textContent = o ? 'Close' : 'Menu';
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) { burger.click(); burger.focus(); }
    });
  }

  /* Reveal */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target; n.classList.add('is-in'); io.unobserve(n);
        n.addEventListener('transitionend', function f(ev) {
          if (ev.target !== n || ev.propertyName !== 'transform') return;
          n.classList.remove('rv', 'is-in'); n.style.removeProperty('--d'); n.removeEventListener('transitionend', f);
        });
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (n, i) { n.style.setProperty('--d', (i % 4) * 0.06 + 's'); io.observe(n); });
  } else rv.forEach(function (n) { n.classList.add('is-in'); });

  /* Hero stage: crossfading showcase */
  var stage = $('.stage');
  if (stage) {
    var slides = $$('.slide', stage), tabs = $$('.tab', stage), cap = $('.stage__cap', stage), pauseBtn = $('.stage__pause', stage);
    slides.forEach(function (sl) { var im = sl.querySelector('img'); if (im) sl.style.setProperty('--bg-img', 'url("' + im.src + '")'); });
    var cur = 0, timer = null, DUR = 5200, hover = false, manual = false, onscreen = true;
    stage.style.setProperty('--dur', DUR + 'ms');
    var running = function () { return !reduce && !manual && !hover && onscreen && !doc.hidden; };
    var show = function (i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); });
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-pressed', k === cur); t.setAttribute('aria-current', k === cur);
        if (k === cur) { t.classList.remove('is-fill'); void t.offsetWidth; t.classList.add('is-fill'); }
        else t.classList.remove('is-fill');
      });
      cap.querySelector('b').textContent = slides[cur].dataset.title;
      cap.querySelector('span').textContent = slides[cur].dataset.kind;
      var strip = tabs[0].parentNode;
      if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: tabs[cur].offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
    };
    var sync = function () {
      clearTimeout(timer);
      stage.classList.toggle('is-paused', !running());
      cap.setAttribute('aria-live', running() ? 'off' : 'polite');
      if (running()) timer = setTimeout(function () { show(cur + 1); sync(); }, DUR);
    };
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { show(i); sync(); }); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      manual = !manual; pauseBtn.setAttribute('aria-pressed', manual); pauseBtn.textContent = manual ? 'Play' : 'Pause';
      show(cur); sync();
    });
    stage.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; sync(); } });
    stage.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; show(cur); sync(); } });
    stage.addEventListener('focusin', function () { hover = true; sync(); });
    stage.addEventListener('focusout', function () { hover = false; show(cur); sync(); });
    doc.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; sync(); }).observe(stage);
    show(0); sync();
  }

  /* Disciplines preview */
  var rows = $$('.disc__row');
  if (rows.length) {
    var imgs = $$('.disc__view img');
    var pick = function (i) {
      rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); });
      imgs.forEach(function (m, k) { m.classList.toggle('is-on', k === i); });
    };
    rows.forEach(function (r, i) {
      r.addEventListener('mouseenter', function () { pick(i); });
      r.addEventListener('focus', function () { pick(i); });
    });
    pick(0);
  }

  /* Product walkthrough */
  var steps = $$('.step'), shots = $$('.device__screens img');
  if (steps.length && 'IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = steps.indexOf(e.target);
        steps.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
        shots.forEach(function (m, k) { m.classList.toggle('is-on', k === i); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { so.observe(s); });
    steps[0].classList.add('is-on'); if (shots[0]) shots[0].classList.add('is-on');
  }

  /* Pointer tilt */
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    $$('.tile').forEach(function (t) {
      t.addEventListener('pointermove', function (e) {
        var b = t.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        t.classList.add('is-tilting');
        t.style.setProperty('--ry', ((x - .5) * 7).toFixed(2) + 'deg');
        t.style.setProperty('--rx', ((.5 - y) * 7).toFixed(2) + 'deg');
        t.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        t.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
      t.addEventListener('pointerleave', function () {
        t.classList.remove('is-tilting'); t.style.setProperty('--rx', 0); t.style.setProperty('--ry', 0);
      });
    });
  }

  /* Filters (work page) */
  var fbar = $('.filters');
  if (fbar) {
    var pills = $$('.pill', fbar), tiles = $$('.wgrid .tile');
    var apply = function (f, push) {
      pills.forEach(function (p) { p.setAttribute('aria-pressed', p.dataset.f === f); });
      tiles.forEach(function (t) {
        var on = f === 'all' || t.dataset.cat === f;
        t.hidden = !on;
        if (on) { t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop'); }
      });
      if (push) history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f);
    };
    pills.forEach(function (p) { p.addEventListener('click', function () { apply(p.dataset.f, true); }); });
    var h = location.hash.slice(1);
    apply(pills.some(function (p) { return p.dataset.f === h; }) ? h : 'all', false);
  }

  /* Lightbox */
  var dlg = $('dialog.lb');
  if (dlg && dlg.showModal) {
    var lbImg = $('img', dlg), lbT = $('.lb__t', dlg), lbK = $('.lb__k', dlg), list = [], idx = 0, opener = null;
    var vis = function () { return $$('[data-lb]').filter(function (t) { return !t.hidden && t.offsetParent !== null; }); };
    var paint = function () {
      var t = list[idx], im = $('img', t);
      lbImg.src = im.currentSrc || im.src; lbImg.alt = t.dataset.alt || im.alt;
      lbT.textContent = t.dataset.title || im.alt; lbK.textContent = (idx + 1) + ' / ' + list.length + (t.dataset.kind ? '  ·  ' + t.dataset.kind : '');
    };
    var step = function (d) { idx = (idx + d + list.length) % list.length; paint(); };
    doc.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lb]');
      if (!t) return;
      opener = t; list = vis(); idx = Math.max(0, list.indexOf(t)); paint(); dlg.showModal();
    });
    $('.lb__x', dlg).addEventListener('click', function () { dlg.close(); });
    $('.lb__p', dlg).addEventListener('click', function () { step(-1); });
    $('.lb__n', dlg).addEventListener('click', function () { step(1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lb__in') || e.target.classList.contains('lb__img')) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
    var sx = null, sbox = $('.lb__img', dlg);
    sbox.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    sbox.addEventListener('pointerup', function (e) { if (sx !== null && Math.abs(e.clientX - sx) > 50) step(e.clientX < sx ? 1 : -1); sx = null; });
    dlg.addEventListener('close', function () { if (opener) opener.focus(); });
  }
  /* Device mockups */
  var mstage = $('.mock__stage');
  if (mstage) {
    var msets = $$('.mset', mstage), mtabs = $$('.mtab'), mdesc = $('#mdesc');
    var measure = function () {
      $$('.scr', mstage).forEach(function (sc) {
        var im = $('img', sc); if (!im) return;
        var d = Math.max(0, im.offsetHeight - sc.clientHeight), tt = Math.min(30, Math.max(7, d / 55)).toFixed(1) + 's';
        im.style.setProperty('--pan', d); im.style.setProperty('--mt', tt);
      });
    };
    $$('.scr img', mstage).forEach(function (im) { if (im.complete) measure(); else im.addEventListener('load', measure); });
    window.addEventListener('resize', measure);
    mtabs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        mtabs.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); });
        msets.forEach(function (s, k) { s.classList.toggle('is-on', k === i); });
        mdesc.textContent = b.dataset.desc;
        $$('.scr img', msets[i]).forEach(function (im) { im.style.animation = 'none'; void im.offsetWidth; im.style.animation = ''; });
        measure();
      });
    });
    if (!reduce && window.matchMedia('(hover: hover)').matches) {
      mstage.addEventListener('pointermove', function (e) {
        var b = mstage.getBoundingClientRect();
        mstage.style.setProperty('--px', (((e.clientX - b.left) / b.width) - .5).toFixed(3));
        mstage.style.setProperty('--py', (((e.clientY - b.top) / b.height) - .5).toFixed(3));
      });
      mstage.addEventListener('pointerleave', function () { mstage.style.setProperty('--px', 0); mstage.style.setProperty('--py', 0); });
    }
  }

  /* Copy address */
  var cp = $('#copy');
  if (cp) cp.addEventListener('click', function () {
    var out = $('#copied');
    var done = function (m) { out.textContent = m; setTimeout(function () { out.textContent = ''; }, 2500); };
    if (navigator.clipboard) navigator.clipboard.writeText('howzstd@gmail.com').then(function () { done('Copied'); }, function () { done('Copy failed'); });
    else done('Copy not supported');
  });
})();
