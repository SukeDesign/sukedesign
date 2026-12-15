/* sukeDesign — "Raster". Plain JavaScript, no dependencies.
   1 Year · 2 Grid overlay · 3 Active nav link · 4 Project list · 5 Scroll reveal · 6 Copy email */
(function () {
  'use strict';

  var doc = document;
  var $ = function (selector, scope) { return (scope || doc).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(selector)); };

  // Lets the stylesheet know scripts are running (used by the scroll reveal).
  doc.documentElement.classList.add('js');

  /* 1 Year in the footer ------------------------------------------------- */
  var year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* 2 Grid overlay — shows the page's Bootstrap columns ------------------ */
  var overlay = $('#gridOverlay');
  var gridToggle = $('#gridToggle');
  if (overlay && gridToggle) {
    var overlayRow = $('.row', overlay);
    for (var i = 0; i < 12; i++) {
      var col = doc.createElement('div');
      // 4 columns on small screens, 12 from md
      col.className = i < 4 ? 'col-3 col-md-1' : 'col-md-1 d-none d-md-block';
      col.appendChild(doc.createElement('span'));
      overlayRow.appendChild(col);
    }
    gridToggle.addEventListener('click', function () {
      var show = overlay.hidden;
      overlay.hidden = !show;
      gridToggle.classList.toggle('active', show);
      gridToggle.setAttribute('aria-pressed', String(show));
    });
  }

  /* 3 Active nav link — the section crossing the middle of the viewport -- */
  var navLinks = $$('#mainNav .nav-link[href^="#"]');
  var spied = navLinks.map(function (a) { return $(a.getAttribute('href')); }).filter(Boolean);
  if (spied.length && 'IntersectionObserver' in window) {
    var setCurrent = function (id) {
      navLinks.forEach(function (a) {
        var on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spied.forEach(function (section) { spy.observe(section); });
    var hero = $('#top');
    if (hero) spy.observe(hero); // back at the top: no link is active
  }

  /* 4 Project list — one project open at a time -------------------------- */
  var items = $$('.work-item');
  if (items.length) {
    var wide = window.matchMedia('(min-width: 992px)');
    var canHover = window.matchMedia('(hover: hover)');
    items[0].parentElement.style.setProperty('--work-rows', items.length);

    var activate = function (item) {
      items.forEach(function (other) {
        var on = other === item;
        other.classList.toggle('is-active', on);
        $('.work-btn', other).setAttribute('aria-expanded', String(on));
      });
    };

    items.forEach(function (item) {
      var btn = $('.work-btn', item);
      btn.addEventListener('click', function () {
        activate(item);
        // Accordion layout: keep the tapped row in view when the one above closes.
        if (!wide.matches) btn.scrollIntoView({ block: 'nearest' });
      });
      // Side-by-side layout: preview follows the pointer and keyboard focus.
      btn.addEventListener('mouseenter', function () {
        if (wide.matches && canHover.matches) activate(item);
      });
      btn.addEventListener('focus', function () {
        if (wide.matches) activate(item);
      });
    });
  }

  /* 5 Scroll reveal for [data-reveal] ------------------------------------ */
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          reveal.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { reveal.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* 6 Copy email address -------------------------------------------------- */
  var copyText = function (text) {
    // Fallback for http:// and file:// pages, or when the Clipboard API is refused
    var legacyCopy = function () {
      var field = doc.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      doc.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
      field.remove();
      return ok;
    };
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, legacyCopy);
    }
    return Promise.resolve(legacyCopy());
  };

  $$('[data-copy]').forEach(function (btn) {
    var label = $('span', btn) || btn;
    var initial = label.textContent;
    var timer;
    btn.addEventListener('click', function () {
      copyText(btn.getAttribute('data-copy')).then(function (ok) {
        label.textContent = ok ? 'Copied \u2713' : 'Could not copy';
        clearTimeout(timer);
        timer = setTimeout(function () { label.textContent = initial; }, 1800);
      });
    });
  });
  /* 7 Referenz-Slider — Buttons, Zähler ---------------------------------- */
  $$('[data-slider]').forEach(function (slider) {
    var section = slider.parentElement;
    var track = $('.ref-track', slider);
    var cards = $$('.ref-card', track);
    var prev = $('[data-slider-prev]', section);
    var next = $('[data-slider-next]', section);
    var current = $('[data-slider-current]', section);
    if (!track || !cards.length) return;

    var offset = function (i) { return cards[i].offsetLeft - cards[0].offsetLeft; };
    var index = function () {
      var best = 0, dist = Infinity;
      cards.forEach(function (card, i) {
        var d = Math.abs(offset(i) - track.scrollLeft);
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    };
    var update = function () {
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      var i = atEnd ? cards.length - 1 : index();
      if (current) current.textContent = ('0' + (i + 1)).slice(-2);
      if (prev) prev.disabled = track.scrollLeft <= 2;
      if (next) next.disabled = atEnd;
    };
    var go = function (dir) {
      var i = Math.max(0, Math.min(cards.length - 1, index() + dir));
      track.scrollTo({ left: offset(i), behavior: 'smooth' });
    };
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    window.addEventListener('resize', update);
    update();
  });

  /* 8 work.html#projekt — verlinktes Projekt direkt öffnen -------------- */
  if (items.length && location.hash.length > 1) {
    var target = doc.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains('work-item')) {
      items.forEach(function (other) {
        var on = other === target;
        other.classList.toggle('is-active', on);
        $('.work-btn', other).setAttribute('aria-expanded', String(on));
      });
    }
  }

})();
