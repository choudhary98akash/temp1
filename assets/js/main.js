/* Neev — interactions. No dependencies, works from file:// or any host. */
(function () {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  ready(function () {
    setupIntro();
    setupPageTransition();
    setupHeader();
    setupNav();
    setupNavPreview();
    setupCursor();
    setupMagnetic();
    setupTilt();
    setupHeroCanvas();
    setupHeroParallax();
    setupNetworkMap();
    setupFounderDoor();
    setupReveal();
    setupCounters();
    setupAccordion();
    setupTabs();
    setupDonation();
    setupForms();
    setupStoryFilter();
    setupStoryDialog();
    setupGallery();
    setupImageFallback();
    setupMisc();
  });

  /* ---------- Intro curtain ---------- */
  function setupIntro() {
    const intro = $('.intro');
    if (!intro) return;
    document.body.classList.add('intro-ready');
    if (reduceMotion) { intro.classList.add('is-done'); return; }

    let done = false;
    function finish() {
      if (done) return;
      done = true;
      requestAnimationFrame(() => intro.classList.add('is-done'));
      setTimeout(() => intro.remove(), 900);
    }
    window.addEventListener('load', () => setTimeout(finish, 220));
    setTimeout(finish, 1600);
  }

  /* ---------- Animated page transition ---------- */
  function setupPageTransition() {
    if (reduceMotion) return;
    const wipe = $('.page-wipe');
    if (!wipe) return;

    document.addEventListener('click', e => {
      const link = e.target.closest('a[href]');
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.target && link.target !== '_self') return;
      if (link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;

      let url;
      try { url = new URL(link.href, window.location.href); } catch (_) { return; }
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && (url.hash || url.search === window.location.search)) return;

      e.preventDefault();
      wipe.classList.add('is-active');
      setTimeout(() => { window.location.assign(url.href); }, 380);
    });

    window.addEventListener('pageshow', () => wipe.classList.remove('is-active'));
  }

  /* ---------- Nav image previews ---------- */
  function setupNavPreview() {
    if (!finePointer || reduceMotion) return;
    const nav = $('.nav');
    if (!nav || nav.querySelectorAll('[data-preview]').length === 0) return;

    const preview = document.createElement('div');
    preview.className = 'nav-preview';
    preview.innerHTML = '<img alt=""><span></span>';
    document.body.appendChild(preview);
    const img = $('img', preview);
    const label = $('span', preview);

    $$('.nav-link[data-preview]', nav).forEach(link => {
      link.addEventListener('pointerenter', () => {
        img.src = link.dataset.preview;
        label.textContent = link.dataset.previewLabel || link.textContent.trim();
        const r = link.getBoundingClientRect();
        preview.style.left = Math.min(Math.max(r.left + r.width / 2, 130), window.innerWidth - 130) + 'px';
        preview.style.top = (r.bottom + 118) + 'px';
        preview.classList.add('show');
      });
      link.addEventListener('pointerleave', () => preview.classList.remove('show'));
    });
    window.addEventListener('scroll', () => preview.classList.remove('show'), { passive: true });
  }

  /* ---------- Custom cursor ---------- */
  function setupCursor() {
    if (!finePointer || reduceMotion) return;
    document.body.classList.add('has-custom-cursor');

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let x = -100, y = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', e => {
      x = e.clientX;
      y = e.clientY;
      document.body.classList.add('cursor-visible');
      document.body.classList.toggle('cursor-active', Boolean(e.target.closest('a,button,[role="button"],.chip,.amount-btn')));
    }, { passive: true });
    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-visible'));

    (function loop() {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.style.setProperty('--x', x + 'px');
      dot.style.setProperty('--y', y + 'px');
      ring.style.setProperty('--x', rx + 'px');
      ring.style.setProperty('--y', ry + 'px');
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic controls ---------- */
  function setupMagnetic() {
    if (!finePointer || reduceMotion) return;
    $$('.btn, .chip, .amount-btn').forEach(el => {
      el.classList.add('magnetic');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.setProperty('--mag-x', (dx * 0.16).toFixed(1) + 'px');
        el.style.setProperty('--mag-y', (dy * 0.22).toFixed(1) + 'px');
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
      });
    });
  }

  /* ---------- 3D tilt + pointer sheen ---------- */
  function setupTilt() {
    if (!finePointer || reduceMotion) return;
    $$('.card, .story-card, .mini-card, .gallery-item, .team-card, .role-card').forEach(el => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--rx', ((0.5 - py) * 8).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((px - 0.5) * 8).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
        el.style.setProperty('--gx', '50%');
        el.style.setProperty('--gy', '50%');
      });
    });
  }

  /* ---------- Hero network canvas ---------- */
  function setupHeroCanvas() {
    const canvas = $('#hero-canvas');
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const hero = canvas.closest('.hero, .page-hero') || canvas;

    let w = 0, h = 0, dpr = 1, points = [], raf = null, visible = true;
    const pointer = { x: -9999, y: -9999 };

    function resize() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(68, Math.max(26, Math.round((w * h) / 17000)));
      points = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.7
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      points.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      });

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 128) {
            ctx.strokeStyle = 'rgba(242,181,68,' + ((1 - dist / 128) * 0.2).toFixed(3) + ')';
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      points.forEach(p => {
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 190) {
          ctx.strokeStyle = 'rgba(255,253,248,' + ((1 - dist / 190) * 0.45).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
        ctx.fillStyle = dist < 190 ? 'rgba(242,181,68,.95)' : 'rgba(255,253,248,.48)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });

      if (raf) raf = requestAnimationFrame(draw);
    }

    function start() {
      if (raf || !visible || document.hidden) return;
      raf = requestAnimationFrame(draw);
    }
    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    }

    resize();
    start();
    window.addEventListener('resize', resize);
    hero.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { pointer.x = -9999; pointer.y = -9999; });
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        visible ? start() : stop();
      }, { threshold: 0 }).observe(hero);
    }
  }

  /* ---------- Hero parallax ---------- */
  function setupHeroParallax() {
    const hero = $('.hero');
    if (!hero || !finePointer || reduceMotion) return;
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      hero.style.setProperty('--img-x', (-nx * 28).toFixed(1) + 'px');
      hero.style.setProperty('--img-y', (-ny * 18).toFixed(1) + 'px');
      hero.style.setProperty('--copy-x', (nx * 12).toFixed(1) + 'px');
      hero.style.setProperty('--copy-y', (ny * 8).toFixed(1) + 'px');
      hero.dataset.hover = 'true';
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      ['--img-x', '--img-y', '--copy-x', '--copy-y'].forEach(v => hero.style.setProperty(v, '0px'));
      delete hero.dataset.hover;
    });
  }

  /* ---------- Interactive LAN network map ---------- */
  function setupNetworkMap() {
    const map = $('[data-network-map]');
    if (!map) return;
    const nodes = $$('.network-node', map);
    const lines = $$('.network-map__lines path', map);
    const label = $('[data-detail-label]');
    const title = $('[data-detail-title]');
    const text = $('[data-detail-text]');

    function activate(node) {
      nodes.forEach(n => n.classList.toggle('active', n === node));
      lines.forEach(line => line.classList.toggle('active', line.dataset.line === node.dataset.node));
      if (label) label.textContent = node.dataset.label || '';
      if (title) title.textContent = node.dataset.title || '';
      if (text) text.textContent = node.dataset.text || '';
    }

    nodes.forEach((node, i) => {
      node.addEventListener('click', () => activate(node));
      node.addEventListener('pointerenter', () => { if (finePointer) activate(node); });
      node.setAttribute('aria-label', node.dataset.title || ('Network node ' + (i + 1)));
    });
    if (nodes.length) activate(nodes[0]);
  }

  /* ---------- Founder door ---------- */
  function setupFounderDoor() {
    const section = $('[data-founder-door]');
    const button = section && $('[data-door-toggle]', section);
    if (!section || !button) return;

    const label = $('[data-door-label]', button);
    const icon = $('.founder-door__hint i', button);

    button.addEventListener('click', () => {
      const open = section.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', (open ? 'Close' : 'Open') + " the door to Sunita Palita's story");
      if (label) label.textContent = open ? 'Close the door' : 'Open the door';
      if (icon) icon.textContent = open ? '↩' : '→';
    });

    button.addEventListener('keydown', e => {
      if (e.key === 'Escape' && section.classList.contains('is-open')) button.click();
    });
  }

  /* ---------- Header, progress bar, back-to-top ---------- */
  function setupHeader() {
    const header = $('.site-header');
    const progress = $('.progress');
    const toTop = $('.to-top');

    function onScroll() {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('scrolled', y > 30);
      if (toTop) toTop.classList.toggle('show', y > 700);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  /* ---------- Mobile navigation ---------- */
  function setupNav() {
    const toggle = $('.nav-toggle');
    const nav = $('.nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('.nav-link, .nav-cta', nav).forEach(link => link.addEventListener('click', close));
    document.addEventListener('click', e => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) close();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

    function close() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    }

    // Mark current page
    const here = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-link', nav).forEach(link => {
      const target = link.getAttribute('href');
      if (target === here) link.classList.add('active');
    });
  }

  /* ---------- Scroll reveal ---------- */
  function setupReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el, i) => {
      if (!el.style.getPropertyValue('--d')) {
        const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
        el.style.setProperty('--d', (Math.min(siblings.indexOf(el), 5) * 0.09) + 's');
      }
      io.observe(el);
    });
  }

  /* ---------- Animated counters + impact bars ---------- */
  function setupCounters() {
    const nums = $$('[data-count]');
    const bars = $$('[data-bar]');
    if (!nums.length && !bars.length) return;

    function animateNum(el) {
      const target = parseFloat(el.dataset.count || '0');
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const decimals = (el.dataset.count || '').split('.')[1]?.length || 0;
      if (reduceMotion) { el.textContent = prefix + format(target, decimals) + suffix; return; }
      const duration = 1600;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + format(target * eased, decimals) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    function format(n, d) {
      return Number(n).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
    }

    if (!('IntersectionObserver' in window)) {
      nums.forEach(animateNum);
      bars.forEach(b => { b.style.width = b.dataset.bar + '%'; });
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.hasAttribute('data-count')) animateNum(el);
        else el.style.width = el.dataset.bar + '%';
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    nums.forEach(el => io.observe(el));
    bars.forEach(el => io.observe(el));
  }

  /* ---------- Accordion ---------- */
  function setupAccordion() {
    $$('.acc-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        const panel = $('.acc-panel', item);
        const isOpen = item.classList.contains('open');
        $$('.acc-item.open').forEach(other => {
          if (other === item) return;
          other.classList.remove('open');
          const p = $('.acc-panel', other);
          if (p) p.style.maxHeight = null;
          const t = $('.acc-trigger', other);
          if (t) t.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
        panel.style.maxHeight = isOpen ? null : panel.scrollHeight + 'px';
      });
    });
    const first = $('.acc-item.open');
    if (first) {
      const p = $('.acc-panel', first);
      if (p) requestAnimationFrame(() => { p.style.maxHeight = p.scrollHeight + 'px'; });
    }
    function refreshOpenPanel() {
      const p = $('.acc-item.open .acc-panel');
      if (p) p.style.maxHeight = p.scrollHeight + 'px';
    }
    window.addEventListener('resize', refreshOpenPanel);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshOpenPanel);
  }

  /* ---------- Tabs ---------- */
  function setupTabs() {
    $$('.tabs').forEach(group => {
      const btns = $$('.tab-btn', group);
      btns.forEach(btn => btn.addEventListener('click', () => {
        const name = btn.dataset.tab;
        const scope = group.parentElement;
        btns.forEach(b => b.classList.toggle('active', b === btn));
        $$('.tab-panel', scope).forEach(panel => { panel.hidden = panel.dataset.panel !== name; });
      }));
    });
  }

  /* ---------- Donation amount picker ---------- */
  function setupDonation() {
    const wrap = $('.amount-grid');
    if (!wrap) return;
    const hidden = $('#donation-amount');
    const custom = $('#custom-amount');
    const preview = $('#impact-preview-text');

    const copy = {
      500: '₹500 can fund a month of notebooks and pencils for one child.',
      1000: '₹1,000 can sponsor a child’s books and uniform for a term.',
      2500: '₹2,500 can train one woman in a livelihood skill for a month.',
      5000: '₹5,000 can equip a home-based micro enterprise with tools.'
    };

    function select(value) {
      $$('.amount-btn', wrap).forEach(b => b.classList.toggle('selected', b.dataset.amount === String(value)));
      if (hidden) hidden.value = value;
      if (preview) preview.textContent = copy[value] || 'Every contribution becomes a resource shared directly in a neighbourhood.';
    }
    $$('.amount-btn', wrap).forEach(btn => btn.addEventListener('click', () => {
      if (custom) custom.value = '';
      select(btn.dataset.amount);
    }));
    if (custom) custom.addEventListener('input', () => {
      $$('.amount-btn', wrap).forEach(b => b.classList.remove('selected'));
      if (hidden) hidden.value = custom.value;
      if (preview) preview.textContent = custom.value
        ? '₹' + Number(custom.value).toLocaleString('en-IN') + ' — every rupee is routed to a live need in the network.'
        : 'Choose an amount to see the difference it makes.';
    });
    select('1000');
  }

  /* ---------- Forms + toast ---------- */
  function setupForms() {
    const toast = $('#toast');
    let timer;
    window.showToast = function (message) {
      if (!toast) return;
      toast.querySelector('.toast__text').textContent = message;
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('show'), 4200);
    };

    $$('form[data-form]').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (!form.checkValidity()) { form.reportValidity(); return; }
        const btn = $('button[type="submit"]', form);
        if (btn) {
          const original = btn.textContent;
          btn.textContent = 'Sending…';
          btn.disabled = true;
          setTimeout(() => {
            btn.textContent = original;
            btn.disabled = false;
            form.reset();
            showToast(form.dataset.success || 'Thank you! We will be in touch soon.');
          }, 650);
        }
      });
    });
  }

  /* ---------- Story filtering ---------- */
  function setupStoryFilter() {
    const chips = $$('.chip[data-filter]');
    if (!chips.length) return;
    chips.forEach(chip => chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      chips.forEach(c => c.classList.toggle('active', c === chip));
      $$('.story-card').forEach(card => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
    }));
  }

  /* ---------- Story detail dialog ---------- */
  function setupStoryDialog() {
    const dialog = $('#story-dialog');
    if (!dialog) return;
    $$('[data-story]').forEach(trigger => trigger.addEventListener('click', e => {
      e.preventDefault();
      $('#story-dialog-title').textContent = trigger.dataset.title || 'Story';
      $('#story-dialog-meta').textContent = trigger.dataset.meta || '';
      $('#story-dialog-body').textContent = trigger.dataset.excerpt || 'Full story coming soon.';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }));
    const close = $('.dialog-close');
    if (close) close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  }

  /* ---------- Image library ---------- */
  function setupGallery() {
    const dialog = $('#gallery-dialog');
    if (!dialog) return;

    $$('[data-image]').forEach(btn => btn.addEventListener('click', () => {
      const img = $('#gallery-dialog-img');
      if (img) {
        img.src = btn.dataset.image;
        img.alt = btn.dataset.title || '';
      }
      $('#gallery-dialog-title').textContent = btn.dataset.title || '';
      $('#gallery-dialog-desc').textContent = btn.dataset.desc || '';
      $('#gallery-dialog-credit').textContent = [btn.dataset.credit, btn.dataset.license].filter(Boolean).join(' · ');
      $('#gallery-dialog-source').href = btn.dataset.source || '#';
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }));

    const close = $('.gallery-dialog__close');
    if (close) close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

    $$('.chip[data-gallery-filter]').forEach(chip => chip.addEventListener('click', () => {
      const filter = chip.dataset.galleryFilter;
      $$('.chip[data-gallery-filter]').forEach(c => c.classList.toggle('active', c === chip));
      $$('.gallery-item').forEach(item => {
        item.hidden = filter !== 'all' && item.dataset.category !== filter;
      });
    }));
  }

  /* ---------- Image fallback (never show a broken image) ---------- */
  function setupImageFallback() {
    $$('img[data-fallback]').forEach(img => {
      const fail = () => {
        const holder = img.closest('.figure, .card__media, .story-card__media, .hero, .hero__founder, .founder__photo');
        if (holder) holder.classList.add('img-fallback');
        img.style.display = 'none';
      };
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener('error', fail, { once: true });
    });
  }

  /* ---------- Misc utilities ---------- */
  function setupMisc() {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
      const target = $(btn.dataset.copy);
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast('Copied to clipboard.');
      } catch (_) {
        showToast('Select and copy: ' + text);
      }
    }));

    // Smooth scroll for in-page anchors, accounting for fixed header.
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2 || a.hasAttribute('data-story')) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }));
  }
})();
