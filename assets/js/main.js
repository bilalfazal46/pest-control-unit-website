/* =============================================================
   Pest Control Unit — site scripts
   Vanilla JS, no dependencies.
   ============================================================= */
(function () {
  'use strict';

  /* ---------- Config ------------------------------------------------- */
  // Set FORM_ENDPOINT to a Formspree / Netlify / Web3Forms / custom URL.
  // While it is empty the forms fall back to opening the visitor's email
  // client pre-filled with the booking details (nothing is ever lost).
  var CFG = window.PCU_CONFIG || {};
  var FORM_ENDPOINT = CFG.formEndpoint || '';
  var BUSINESS_EMAIL = CFG.email || 'info@primepestsolutions.au';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Header: shadow on scroll -------------------------------- */
  var header = $('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation --------------------------------------- */
  var mnav = $('#mobileNav');
  var openNav = function () {
    if (!mnav) return;
    mnav.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  var closeNav = function () {
    if (!mnav) return;
    mnav.classList.remove('open');
    document.body.style.overflow = '';
  };
  $$('[data-nav-open]').forEach(function (b) { b.addEventListener('click', openNav); });
  $$('[data-nav-close]').forEach(function (b) { b.addEventListener('click', closeNav); });
  if (mnav) {
    mnav.addEventListener('click', function (e) { if (e.target === mnav) closeNav(); });
    $$('a', mnav).forEach(function (a) { a.addEventListener('click', closeNav); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });

  /* ---------- Reveal on scroll ---------------------------------------- */
  var revealables = $$('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en, i) {
          if (en.isIntersecting) {
            var el = en.target;
            var delay = parseFloat(el.getAttribute('data-delay') || 0);
            setTimeout(function () { el.classList.add('in'); }, delay * 1000);
            io.unobserve(el);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
      revealables.forEach(function (el) { io.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add('in'); });
    }
  }

  /* ---------- Current year -------------------------------------------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- FAQ: only one open at a time (per group) ---------------- */
  $$('.faq-list').forEach(function (list) {
    $$('.faq', list).forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open) return;
        $$('.faq', list).forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* ---------- Choice tiles (radio / checkbox) ------------------------- */
  function syncChoice(label) {
    var input = $('input', label);
    if (!input) return;
    label.classList.toggle('selected', input.checked);
  }
  $$('.choice').forEach(function (label) {
    var input = $('input', label);
    if (!input) return;
    syncChoice(label);
    input.addEventListener('change', function () {
      if (input.type === 'radio') {
        $$('input[name="' + input.name + '"]').forEach(function (sib) {
          var l = sib.closest('.choice');
          if (l) l.classList.toggle('selected', sib.checked);
        });
      } else {
        syncChoice(label);
      }
      var field = label.closest('.field, .wiz-step');
      if (field) field.classList.remove('has-error');
    });
  });

  /* ---------- Validation helpers -------------------------------------- */
  function fieldWrap(el) { return el.closest('.field') || el.parentElement; }
  function setError(el, on) {
    var w = fieldWrap(el);
    if (w) w.classList.toggle('has-error', !!on);
    el.classList.toggle('invalid', !!on);
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
  function validPhone(v) { return (v.replace(/[^0-9]/g, '').length >= 8); }

  function validateControl(el) {
    var v = (el.value || '').trim();
    var ok = true;
    if (el.hasAttribute('required') && !v) ok = false;
    if (ok && v && el.type === 'email') ok = validEmail(v);
    if (ok && v && el.dataset.type === 'phone') ok = validPhone(v);
    setError(el, !ok);
    return ok;
  }

  function validateScope(scope) {
    var ok = true;
    $$('input[required], select[required], textarea[required]', scope).forEach(function (el) {
      if (el.type === 'radio' || el.type === 'checkbox') return;
      if (!validateControl(el)) ok = false;
    });
    // required groups (radio / checkbox) flagged with data-required-group
    $$('[data-required-group]', scope).forEach(function (group) {
      var checked = $$('input:checked', group).length > 0;
      group.classList.toggle('has-error', !checked);
      var errEl = group.parentElement ? $('.err', group.parentElement) : null;
      if (errEl) errEl.style.display = checked ? 'none' : 'block';
      if (!checked) ok = false;
    });
    return ok;
  }

  $$('input, select, textarea').forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value) validateControl(el); });
    el.addEventListener('input', function () { if (el.classList.contains('invalid')) validateControl(el); });
  });

  /* ---------- Submission --------------------------------------------- */
  function collect(form) {
    var data = {};
    var fd = new FormData(form);
    fd.forEach(function (val, key) {
      if (data[key] !== undefined) {
        if (!Array.isArray(data[key])) data[key] = [data[key]];
        data[key].push(val);
      } else {
        data[key] = val;
      }
    });
    Object.keys(data).forEach(function (k) {
      if (Array.isArray(data[k])) data[k] = data[k].join(', ');
    });
    return data;
  }

  function mailtoFallback(data, subject) {
    var lines = Object.keys(data)
      .filter(function (k) { return k !== '_gotcha' && data[k]; })
      .map(function (k) { return prettyKey(k) + ': ' + data[k]; });
    var href = 'mailto:' + BUSINESS_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\n'));
    window.location.href = href;
  }

  function showFormError(form, message) {
    var box = $('.form-error', form);
    if (!box) {
      box = document.createElement('p');
      box.className = 'form-error';
      box.setAttribute('role', 'alert');
      var actions = $('.wiz-actions', form);
      if (actions) form.insertBefore(box, actions); else form.appendChild(box);
    }
    box.textContent = message;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function prettyKey(k) {
    return k.replace(/[_-]/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function submitForm(form, opts) {
    opts = opts || {};
    var data = collect(form);

    // Choice tiles submit slugs (used for deep links) — send the human
    // label instead so the notification email reads properly.
    var labels = {};
    $$('.choice input:checked', form).forEach(function (input) {
      var b = $('b', input.closest('.choice'));
      if (!b) return;
      (labels[input.name] = labels[input.name] || []).push(b.textContent.trim());
    });
    Object.keys(labels).forEach(function (k) { data[k] = labels[k].join(', '); });

    data.page = window.location.pathname;
    data.source = opts.name || 'website';
    data.submitted_at = new Date().toLocaleString('en-AU');

    var btn = $('[data-submit]', form);
    var original = btn ? btn.innerHTML : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

    var done = function (viaEmailClient) {
      if (btn) { btn.disabled = false; btn.innerHTML = original; }
      try { localStorage.removeItem('pcu-quote-draft'); } catch (e) {}
      var success = opts.success || $('.form-success', form.parentElement);
      if (success) {
        form.style.display = 'none';
        success.classList.add('show');
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (viaEmailClient) mailtoFallback(data, opts.subject || 'Website enquiry');
      if (window.gtag) {
      gtag('event', 'conversion', {
        'send_to': 'AW-18538821428/NbwrCIL31aodELTu_4dF',
        'value': 1.0,
        'currency': 'AUD'
      });
      gtag('event', 'generate_lead', { form: opts.name || 'form' });
    }
    };

    if (!FORM_ENDPOINT) { done(true); return; }

    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (payload) {
        if (r.ok) { done(false); return; }
        // 4xx means the server rejected the content — tell the visitor
        // rather than quietly opening their email client.
        if (r.status >= 400 && r.status < 500) {
          if (btn) { btn.disabled = false; btn.innerHTML = original; }
          showFormError(form, payload.error || 'Something was not quite right. Please check your details and try again.');
          return;
        }
        throw new Error('server error');
      });
    }).catch(function () {
      // Network or server failure — fall back to the email client so
      // the enquiry is never lost.
      done(true);
    });
  }

  /* ---------- Simple forms (contact page, inline quote) --------------- */
  $$('form[data-simple-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateScope(form)) {
        var bad = $('.invalid, .has-error', form);
        if (bad) bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      submitForm(form, {
        name: form.getAttribute('data-simple-form'),
        subject: form.getAttribute('data-subject') || 'Website enquiry — Pest Control Unit'
      });
    });
  });

  /* ---------- Booking survey (multi-step wizard) ---------------------- */
  var wizard = $('#quoteWizard');
  if (wizard) {
    var steps = $$('.wiz-step', wizard);
    var bar = $('.wiz-bar i', wizard);
    var stepNow = $('[data-step-now]', wizard);
    var stepTotal = $('[data-step-total]', wizard);
    var stepLabel = $('[data-step-label]', wizard);
    var btnBack = $('[data-wiz-back]', wizard);
    var btnNext = $('[data-wiz-next]', wizard);
    var btnSubmit = $('[data-submit]', wizard);
    var index = 0;

    if (stepTotal) stepTotal.textContent = steps.length;

    function render() {
      steps.forEach(function (s, i) { s.classList.toggle('active', i === index); });
      if (bar) bar.style.width = ((index + 1) / steps.length * 100) + '%';
      if (stepNow) stepNow.textContent = index + 1;
      if (stepLabel) stepLabel.textContent = steps[index].getAttribute('data-label') || '';
      if (btnBack) btnBack.style.visibility = index === 0 ? 'hidden' : 'visible';
      var last = index === steps.length - 1;
      if (btnNext) btnNext.style.display = last ? 'none' : 'inline-flex';
      if (btnSubmit) btnSubmit.style.display = last ? 'inline-flex' : 'none';
      if (last) buildSummary();
      var box = $('.wizard-card', wizard) || wizard;
      var top = box.getBoundingClientRect().top + window.scrollY - 120;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
    }

    function labelFor(input) {
      var l = input.closest('.choice');
      if (l) { var b = $('b', l); if (b) return b.textContent.trim(); }
      return input.value;
    }

    function buildSummary() {
      var box = $('#quoteSummary', wizard);
      if (!box) return;
      var rows = [];
      var pushRow = function (label, value) {
        if (value) rows.push('<li><span>' + label + '</span><b>' + value + '</b></li>');
      };
      var propertyEl = $('input[name="property_type"]:checked', wizard);
      pushRow('Property type', propertyEl ? labelFor(propertyEl) : '');
      var pests = $$('input[name="pests"]:checked', wizard).map(labelFor);
      pushRow('Pest problem', pests.join(', '));
      var urgencyEl = $('input[name="urgency"]:checked', wizard);
      pushRow('Urgency', urgencyEl ? labelFor(urgencyEl) : '');
      ['property_size', 'preferred_date', 'suburb', 'postcode', 'name', 'phone', 'email'].forEach(function (n) {
        var el = $('[name="' + n + '"]', wizard);
        if (el && el.value.trim()) pushRow(prettyKey(n), el.value.trim());
      });
      box.innerHTML = rows.join('') || '<li><span>No details yet</span></li>';
    }

    function saveDraft() {
      try {
        localStorage.setItem('pcu-quote-draft', JSON.stringify(collect($('form', wizard))));
      } catch (e) {}
    }

    if (btnNext) btnNext.addEventListener('click', function () {
      if (!validateScope(steps[index])) {
        var bad = $('.invalid, .has-error', steps[index]);
        if (bad) bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      saveDraft();
      if (index < steps.length - 1) { index++; render(); }
    });
    if (btnBack) btnBack.addEventListener('click', function () {
      if (index > 0) { index--; render(); }
    });

    // Clicking a choice tile on a single-select step advances automatically
    $$('.wiz-step[data-autoadvance] input[type="radio"]', wizard).forEach(function (input) {
      input.addEventListener('change', function () {
        setTimeout(function () { if (btnNext) btnNext.click(); }, 260);
      });
    });

    // Pre-select a pest if arriving from a service page: quote.html?pest=ants
    var params = new URLSearchParams(window.location.search);
    var preset = params.get('pest') || params.get('service');
    if (preset) {
      var target = $('input[name="pests"][value="' + preset.replace(/"/g, '') + '"]', wizard);
      if (target) {
        target.checked = true;
        var lab = target.closest('.choice');
        if (lab) lab.classList.add('selected');
      }
    }

    var wform = $('form', wizard);
    if (wform) {
      wform.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!validateScope(steps[index])) return;
        submitForm(wform, {
          name: 'booking-survey',
          subject: 'New booking request — Pest Control Unit website',
          success: $('#quoteSuccess')
        });
      });
      $$('input, select, textarea', wform).forEach(function (el) {
        el.addEventListener('change', saveDraft);
      });
    }

    render();
  }

  /* ---------- Suburb search (service areas page) ---------------------- */
  var areaSearch = $('#areaSearch');
  if (areaSearch) {
    var items = $$('[data-suburb]');
    var empty = $('#areaEmpty');
    areaSearch.addEventListener('input', function () {
      var q = areaSearch.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hit = !q || li.getAttribute('data-suburb').toLowerCase().indexOf(q) > -1;
        li.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      $$('.region-card').forEach(function (card) {
        var any = $$('[data-suburb]', card).some(function (li) { return li.style.display !== 'none'; });
        card.style.display = any ? '' : 'none';
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    });
  }

  /* ---------- Phone click tracking ------------------------------------ */
  $$('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.gtag) {
      gtag('event', 'conversion', {
        'send_to': 'AW-18538821428/pgCbCKq64qodELTu_4dF',
        'value': 1.0,
        'currency': 'AUD'
      });
      gtag('event', 'click_to_call');
    }
    });
  });
})();
