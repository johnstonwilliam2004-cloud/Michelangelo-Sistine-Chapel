/* =========================================================
   Michelangelo portfolio | main.js
   1. Builds the interactive ceiling map (SVG) from ROWS below.
   2. Lights up a scene automatically when a matching
      <article data-scene="..."> exists in index.html.
   3. Highlights the current panel and nav link while scrolling.
   4. Scroll reveal, reading-progress bar, draft-notes toggle.
   ========================================================= */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. DATA: the ceiling, from the altar wall (top) to the
        entrance (bottom). Layout follows Bull's fig. 26.
        type: 'end' | 'small' | 'large'
        left / right: the prophet or sibyl seated beside a scene
        (the *Sibyl flags make the name italic on the map)
     --------------------------------------------------------- */
  var ROWS = [
    { id: 'jonah',     type: 'end',   title: 'Jonah' },
    { id: 'light',     type: 'small', n: 1, title: 'Separation of Light from Darkness', left: 'Libyan',  leftSibyl: true,  right: 'Jeremiah' },
    { id: 'sunmoon',   type: 'large', n: 2, title: 'Creation of the Sun, Moon, and Plants' },
    { id: 'waters',    type: 'small', n: 3, title: 'Separation of Earth and Waters',    left: 'Daniel',  right: 'Persian', rightSibyl: true },
    { id: 'adam',      type: 'large', n: 4, title: 'Creation of Adam' },
    { id: 'eve',       type: 'small', n: 5, title: 'Creation of Eve',                   left: 'Cumaean', leftSibyl: true,  right: 'Ezekiel' },
    { id: 'fall',      type: 'large', n: 6, title: 'Fall and Expulsion' },
    { id: 'sacrifice', type: 'small', n: 7, title: 'Sacrifice of Noah',                 left: 'Isaiah',  right: 'Erythraean', rightSibyl: true },
    { id: 'deluge',    type: 'large', n: 8, title: 'The Deluge' },
    { id: 'drunk',     type: 'small', n: 9, title: 'Drunkenness of Noah',               left: 'Delphic', leftSibyl: true,  right: 'Joel' },
    { id: 'zechariah', type: 'end',   title: 'Zechariah' }
  ];

  var SIZE = { end: 28, small: 42, large: 64 };
  var W = 320, X0 = 100, CW = 120, GAP = 6, TOP = 26;
  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (text != null) node.textContent = text;
    return node;
  }

  function wrap(text, max) {
    var words = text.split(' '), lines = [], cur = '';
    words.forEach(function (w) {
      if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; }
      else { cur = (cur + ' ' + w).trim(); }
    });
    if (cur) lines.push(cur);
    return lines;
  }

  var articleFor = function (id) { return document.querySelector('.panel[data-scene="' + id + '"]'); };

  function buildMap() {
    var svg = document.getElementById('ceiling-map');
    if (!svg) return;

    var total = TOP;
    ROWS.forEach(function (r) { total += SIZE[r.type] + GAP; });
    total += 22;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + total);

    svg.appendChild(el('text', { 'class': 'end-label', x: W / 2, y: 14 }, 'ALTAR WALL'));
    svg.appendChild(el('line', { 'class': 'tick', x1: X0 - 6, y1: TOP, x2: X0 - 6, y2: total - 22 }));
    svg.appendChild(el('line', { 'class': 'tick', x1: X0 + CW + 6, y1: TOP, x2: X0 + CW + 6, y2: total - 22 }));

    var y = TOP;
    ROWS.forEach(function (r) {
      var h = SIZE[r.type];
      var w = r.type === 'end' ? 92 : CW;
      var x = X0 + (CW - w) / 2;
      var active = !!articleFor(r.id);

      var g = el('g', { 'class': 'scene' + (active ? ' is-active' : ''), 'data-id': r.id });
      var label = (r.n ? 'Scene ' + r.n + ': ' : '') + r.title;
      g.appendChild(el('title', {}, active ? label + ' (click to read)' : label + ' (not covered in this portfolio)'));
      g.appendChild(el('rect', { x: x, y: y, width: w, height: h, rx: 3 }));

      if (r.n) g.appendChild(el('text', { 'class': 'num', x: x + 6, y: y + 11 }, String(r.n)));

      var lines = wrap(r.title, r.type === 'end' ? 14 : 21);
      var lh = 12.5;
      var startY = y + h / 2 - ((lines.length - 1) * lh) / 2 + 3.6;
      lines.forEach(function (ln, i) {
        g.appendChild(el('text', { x: X0 + CW / 2, y: startY + i * lh, 'text-anchor': 'middle' }, ln));
      });

      if (active) {
        g.setAttribute('role', 'link');
        g.setAttribute('tabindex', '0');
        g.setAttribute('aria-label', 'Go to ' + label);
        g.addEventListener('click', function () { goTo(r.id); });
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo(r.id); }
        });
      } else {
        g.setAttribute('aria-hidden', 'true');
      }
      svg.appendChild(g);

      if (r.left) {
        svg.appendChild(el('text', { 'class': 'side' + (r.leftSibyl ? ' sibyl' : ''), x: X0 - 12, y: y + h / 2 + 3.6, 'text-anchor': 'end' }, r.left));
      }
      if (r.right) {
        svg.appendChild(el('text', { 'class': 'side' + (r.rightSibyl ? ' sibyl' : ''), x: X0 + CW + 12, y: y + h / 2 + 3.6 }, r.right));
      }
      y += h + GAP;
    });

    svg.appendChild(el('text', { 'class': 'end-label', x: W / 2, y: total - 6 }, 'ENTRANCE'));
  }

  function goTo(id) {
    var target = articleFor(id);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    setCurrent(id);
    if (history.replaceState) history.replaceState(null, '', '#' + target.id);
  }

  function setCurrent(id) {
    document.querySelectorAll('#ceiling-map .scene').forEach(function (g) {
      g.classList.toggle('is-current', g.getAttribute('data-id') === id);
    });
  }

  /* ---------------------------------------------------------
     3. Scroll-spy: current panel on the map, current nav link
     --------------------------------------------------------- */
  function observePanels() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) setCurrent(e.target.getAttribute('data-scene'));
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    document.querySelectorAll('.panel[data-scene]').forEach(function (p) { io.observe(p); });

    var ceiling = document.getElementById('ceiling');
    var clear = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (!e.isIntersecting) setCurrent(null); });
    }, { threshold: 0 });
    if (ceiling) clear.observe(ceiling);
  }

  function observeNav() {
    if (!('IntersectionObserver' in window)) return;
    var links = {};
    document.querySelectorAll('[data-nav]').forEach(function (a) { links[a.getAttribute('data-nav')] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* ---------------------------------------------------------
     4. Reveal, progress bar, draft toggle
     --------------------------------------------------------- */
  function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (i) { i.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (i) { io.observe(i); });
  }

  function progress() {
    var bar = document.querySelector('.progress span');
    if (!bar) return;
    var ticking = false;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function draftToggle() {
    var btn = document.getElementById('toggle-drafts');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var hidden = document.body.classList.toggle('hide-drafts');
      btn.setAttribute('aria-pressed', String(hidden));
      btn.textContent = hidden ? 'Show draft notes' : 'Preview without draft notes';
    });
  }

  buildMap();
  observePanels();
  observeNav();
  reveal();
  progress();
  draftToggle();
})();
