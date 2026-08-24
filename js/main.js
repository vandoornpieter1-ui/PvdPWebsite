/* =========================================================
   Pieter van Doorn — site-interactie
   Vanilla JS, geen dependencies.
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobiele navigatie ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');

  if (navToggle && nav) {
    var closeNav = function () {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeNav(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) { closeNav(); }
    });
  }

  /* ---------- Header-schaduw bij scrollen ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealables.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Werk-filter ---------- */
  var filterBar = document.querySelector('[data-filters]');
  if (filterBar) {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-category]'));
    var counter = document.querySelector('[data-filter-count]');

    var applyFilter = function (value) {
      var shown = 0;
      items.forEach(function (item) {
        var match = value === 'alles' || item.dataset.category === value;
        item.classList.toggle('is-hidden', !match);
        if (match) { shown++; }
      });
      if (counter) {
        counter.textContent = shown + (shown === 1 ? ' project' : ' projecten');
      }
    };

    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn) { return; }
      filterBar.querySelectorAll('.filter').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      applyFilter(btn.dataset.filter);
    });

    applyFilter('alles');
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  if (lightbox) {
    var lbImg = lightbox.querySelector('img');
    var lbTitle = lightbox.querySelector('[data-lb-title]');
    var lbMeta = lightbox.querySelector('[data-lb-meta]');
    var lastFocus = null;
    var tiles = [];
    var index = 0;

    var collectTiles = function () {
      tiles = Array.prototype.slice.call(document.querySelectorAll('.tile[data-full]'))
        .filter(function (t) {
          var wrap = t.closest('[data-category]');
          return !wrap || !wrap.classList.contains('is-hidden');
        });
    };

    var render = function () {
      var tile = tiles[index];
      if (!tile) { return; }
      lbImg.src = tile.dataset.full;
      lbImg.alt = tile.dataset.alt || '';
      lbTitle.textContent = tile.dataset.title || '';
      lbMeta.textContent = tile.dataset.meta || '';
    };

    var open = function (tile) {
      collectTiles();
      index = Math.max(0, tiles.indexOf(tile));
      lastFocus = document.activeElement;
      render();
      lightbox.classList.add('is-open');
      lightbox.removeAttribute('aria-hidden');
      document.body.style.overflow = 'hidden';
      lightbox.querySelector('.lb-close').focus();
    };

    var close = function () {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus) { lastFocus.focus(); }
    };

    var step = function (dir) {
      if (!tiles.length) { return; }
      index = (index + dir + tiles.length) % tiles.length;
      render();
    };

    document.addEventListener('click', function (e) {
      var tile = e.target.closest('.tile[data-full]');
      if (tile) { e.preventDefault(); open(tile); }
    });

    lightbox.addEventListener('click', function (e) {
      if (e.target.closest('.lb-close') || e.target === lightbox) { close(); }
      if (e.target.closest('.lb-next')) { step(1); }
      if (e.target.closest('.lb-prev')) { step(-1); }
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { close(); }
      if (e.key === 'ArrowRight') { step(1); }
      if (e.key === 'ArrowLeft') { step(-1); }
      if (e.key === 'Tab') {
        var focusables = lightbox.querySelectorAll('button');
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Tabs (tarieven) ---------- */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    var selectTab = function (tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) { panel.hidden = !selected; }
      });
      if (focus) { tab.focus(); }
    };

    tablist.addEventListener('click', function (e) {
      var tab = e.target.closest('[role="tab"]');
      if (tab) { selectTab(tab, false); }
    });

    // Open het juiste paneel bij een directe link (bv. tarieven.html#video)
    if (window.location.hash) {
      var target = tabs.filter(function (t) {
        return '#' + t.getAttribute('aria-controls') === window.location.hash;
      })[0];
      if (target) { selectTab(target, false); }
    }

    tablist.addEventListener('keydown', function (e) {
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) { return; }
      var next = null;
      if (e.key === 'ArrowRight') { next = tabs[(current + 1) % tabs.length]; }
      if (e.key === 'ArrowLeft') { next = tabs[(current - 1 + tabs.length) % tabs.length]; }
      if (e.key === 'Home') { next = tabs[0]; }
      if (e.key === 'End') { next = tabs[tabs.length - 1]; }
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  }

  /* ---------- Accordeon (FAQ) ---------- */
  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.accordion-item');
      var open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      item.classList.toggle('is-open', !open);
    });
  });

  /* ---------- Contactformulier (client-side validatie) ---------- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var status = form.querySelector('.form-status');

    var showError = function (field, message) {
      var input = field.querySelector('input, textarea, select');
      var slot = field.querySelector('.error');
      if (slot) { slot.textContent = message || ''; }
      if (input) { input.setAttribute('aria-invalid', message ? 'true' : 'false'); }
      return !message;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var firstInvalid = null;

      form.querySelectorAll('.field').forEach(function (field) {
        var input = field.querySelector('input[required], textarea[required], select[required]');
        if (!input) { return; }
        var message = '';
        if (!input.value.trim()) {
          message = 'Dit veld is verplicht.';
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
          message = 'Vul een geldig e-mailadres in.';
        }
        if (!showError(field, message)) {
          ok = false;
          if (!firstInvalid) { firstInvalid = input; }
        }
      });

      if (!ok) {
        if (status) { status.hidden = true; }
        if (firstInvalid) { firstInvalid.focus(); }
        return;
      }

      if (status) {
        status.hidden = false;
        status.textContent = 'Bedankt! Je bericht is klaar om verstuurd te worden. ' +
          'Koppel dit formulier nog aan een mailservice (zie README) — of mail direct naar hallo@pietervandoorn.nl.';
        status.focus();
      }
    });
  }

  /* ---------- Jaartal in footer ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
