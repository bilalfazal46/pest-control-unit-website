/* =============================================================
   Pest Control Unit — enhancement layer
   Custom dropdowns, scroll stagger, counters, progress bar.
   Loads BEFORE main.js so the stagger attributes are in place
   before the reveal observer starts.
   ============================================================= */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Auto-stagger reveal timings ----------------------------- */
  $$('.grid, .steps, .sign-grid, .fact-row, .trust-grid, .bullet-grid, .stats, .choice-grid')
    .forEach(function (row) {
      $$('.reveal', row).forEach(function (el, i) {
        if (!el.hasAttribute('data-delay')) el.setAttribute('data-delay', (Math.min(i, 5) * 0.075).toFixed(3));
      });
    });
  $$('.reveal').forEach(function (el) {
    if (!el.hasAttribute('data-anim')) el.setAttribute('data-anim', 'up');
  });

  /* ---------- Scroll progress bar -------------------------------------- */
  if (!reduceMotion) {
    var bar = document.createElement('div');
    bar.className = 'scroll-progress';
    document.body.appendChild(bar);
    var tick = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    };
    tick();
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
  }

  /* ---------- Number counters ------------------------------------------ */
  var counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        cio.unobserve(el);
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        if (reduceMotion) { el.textContent = target + suffix; return; }
        var start = null;
        var step = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1300, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        // requestAnimationFrame is paused while the tab is hidden, which would
        // leave the number frozen part way. Guarantee the final value.
        setTimeout(function () { el.textContent = target + suffix; }, 2000);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---------- Pause the pest marquee when it is off screen ------------- */
  var band = $('.pest-band');
  if (band && 'IntersectionObserver' in window && !reduceMotion) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { band.classList.toggle('in-view', en.isIntersecting); });
    }, { threshold: 0.05 }).observe(band);
  }

  /* ---------- Custom select -------------------------------------------
     Replaces the browser's native (unstylable, white) dropdown panel
     with an accessible listbox that matches the site — including a
     dark glass variant for panels on the hero.
     ------------------------------------------------------------------ */
  var CHEV = '<svg class="cs-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function enhanceSelect(sel) {
    if (sel.dataset.enhanced) return;
    sel.dataset.enhanced = '1';

    var wrap = document.createElement('div');
    wrap.className = 'cselect' + (sel.hasAttribute('data-dark') ? ' on-dark' : '');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cselect-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');

    var lbl = sel.id ? document.querySelector('label[for="' + sel.id + '"]') : null;
    if (lbl) {
      if (!lbl.id) lbl.id = sel.id + '-label';
      btn.setAttribute('aria-labelledby', lbl.id);
      lbl.addEventListener('click', function (e) { e.preventDefault(); btn.focus(); btn.click(); });
    }

    var val = document.createElement('span');
    val.className = 'cselect-value';
    btn.appendChild(val);
    btn.insertAdjacentHTML('beforeend', CHEV);

    var list = document.createElement('ul');
    list.className = 'cselect-list';
    list.setAttribute('role', 'listbox');

    Array.prototype.slice.call(sel.options).forEach(function (o, i) {
      var li = document.createElement('li');
      li.className = 'cselect-opt';
      li.setAttribute('role', 'option');
      li.setAttribute('data-value', o.value);
      li.setAttribute('aria-selected', o.selected ? 'true' : 'false');
      var dot = document.createElement('span');
      dot.className = 'co-dot';
      var txt = document.createElement('span');
      txt.textContent = o.textContent;
      li.appendChild(dot);
      li.appendChild(txt);
      list.appendChild(li);
    });

    sel.classList.add('is-enhanced');
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    wrap.appendChild(btn);
    wrap.appendChild(list);

    var items = $$('.cselect-opt', list);
    var active = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;

    function paint() {
      var cur = sel.options[sel.selectedIndex];
      val.textContent = cur ? cur.textContent : '';
      items.forEach(function (li, i) {
        li.setAttribute('aria-selected', i === sel.selectedIndex ? 'true' : 'false');
        li.classList.toggle('active', i === active);
      });
    }
    function open() {
      $$('.cselect.open').forEach(function (o) { if (o !== wrap) o.classList.remove('open'); });
      wrap.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      active = sel.selectedIndex < 0 ? 0 : sel.selectedIndex;
      paint();
      if (items[active]) items[active].scrollIntoView({ block: 'nearest' });
    }
    function close() {
      wrap.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
    function choose(i) {
      sel.selectedIndex = i;
      active = i;
      paint();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      close();
      btn.focus();
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (wrap.classList.contains('open')) { close(); } else { open(); }
    });
    items.forEach(function (li, i) {
      li.addEventListener('click', function (e) { e.stopPropagation(); choose(i); });
      li.addEventListener('mouseenter', function () { active = i; paint(); });
    });
    btn.addEventListener('keydown', function (e) {
      var isOpen = wrap.classList.contains('open');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!isOpen) { open(); return; }
        if (e.key === 'Enter' || e.key === ' ') { choose(active); return; }
        active = e.key === 'ArrowDown' ? Math.min(active + 1, items.length - 1) : Math.max(active - 1, 0);
        paint();
        items[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Escape') {
        close();
      } else if (e.key === 'Tab') {
        close();
      } else if (isOpen && (e.key === 'Home' || e.key === 'End')) {
        e.preventDefault();
        active = e.key === 'Home' ? 0 : items.length - 1;
        paint();
        items[active].scrollIntoView({ block: 'nearest' });
      }
    });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    sel.addEventListener('change', paint);
    paint();
  }

  $$('select[data-custom]').forEach(enhanceSelect);
})();
