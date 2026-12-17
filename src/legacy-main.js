/* Mohit Raj Rathor — portfolio interactions
   GSAP + ScrollTrigger + SplitText, Lenis smooth scroll. Degrades gracefully without JS libs. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = !!(window.gsap && window.ScrollTrigger);

  /* ---------- Always-on basics ---------- */
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  // Waveform bars
  const buildWave = (el, count) => {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('i');
      const center = 1 - Math.abs(i - count / 2) / (count / 2); // bell-ish envelope
      bar.dataset.env = (0.35 + center * 0.65).toFixed(2);
      bar.style.height = `${18 + center * 40}%`;
      frag.appendChild(bar);
    }
    el.appendChild(frag);
    return $$('i', el);
  };
  const waves = $$('[data-wave]').map((el) => buildWave(el, el.dataset.wave === 'small' ? 34 : 44));

  // Call timer
  const timer = $('[data-timer]');
  if (timer) {
    let s = 0;
    setInterval(() => {
      s = (s + 1) % 3600;
      timer.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    }, 1000);
  }

  // Mobile menu
  const toggle = $('.nav__toggle');
  const menu = $('#mobile-menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
  };
  toggle?.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Contact form -> pre-filled email
  const form = $('#contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const topic = String(data.get('topic') || 'Hello');
    let ok = true;
    [['name', name], ['email', /^\S+@\S+\.\S+$/.test(email) ? email : ''], ['message', message]].forEach(([field, val]) => {
      const input = form.elements[field];
      input.classList.toggle('is-invalid', !val);
      if (!val) ok = false;
    });
    const note = $('#form-note');
    if (!ok) {
      note.textContent = 'Please fill in your name, a valid email and a short message.';
      return;
    }
    const subject = `${topic} — ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:mohitrajrathor@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app… If nothing happens, write to mohitrajrathor@gmail.com.';
  });

  // Nav state without GSAP
  const nav = $('#nav');
  const onScrollBasic = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScrollBasic, { passive: true });
  onScrollBasic();

  if (!hasGSAP || reduceMotion) {
    root.classList.remove('js');
    root.classList.add('anim-ready');
    return;
  }

  /* ---------- Motion ---------- */
  root.classList.add('anim-ready');
  const { gsap, ScrollTrigger } = window;
  const hasSplit = !!window.SplitText;
  gsap.registerPlugin(ScrollTrigger, ...(hasSplit ? [window.SplitText] : []));
  gsap.defaults({ ease: 'power3.out' });

  // Smooth scroll
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : $(id);
      if (!lenis || target === null) return; // native CSS smooth scroll handles it
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === '#top' ? 0 : -90, duration: 1.4 });
    });
  });

  // Nav hide/show + progress
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      nav.classList.toggle('is-scrolled', y > 20);
      const hide = self.direction === 1 && y > 640 && menu.hidden;
      nav.classList.toggle('is-hidden', hide);
    },
  });
  gsap.to('.progress span', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // Active nav link
  const navLinks = $$('.nav__links a');
  ['services', 'work', 'experience', 'about'].forEach((id) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (self) => {
        navLinks.forEach((l) => l.classList.toggle('is-active', self.isActive && l.getAttribute('href') === `#${id}`));
      },
    });
  });

  /* ---------- Text splitting helpers ---------- */
  const splitReveal = (el, opts = {}) => {
    gsap.set(el, { visibility: 'visible' });
    if (!hasSplit) {
      return gsap.from(el, { opacity: 0, y: 30, duration: 1, ...opts.tween });
    }
    window.SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          yPercent: 115,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.035,
          ...opts.tween,
        }),
    });
  };

  /* ---------- Hero intro ---------- */
  const startHero = () => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from('.nav__inner', { y: -24, opacity: 0, duration: 0.9 }, 0);
    const heroTitle = $('[data-hero-title]');
    if (heroTitle) {
      gsap.set(heroTitle, { visibility: 'visible' });
      if (hasSplit) {
        window.SplitText.create(heroTitle, {
          type: 'lines,words',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
          onSplit: (self) => gsap.from(self.words, { yPercent: 115, duration: 1.25, ease: 'expo.out', stagger: 0.05, delay: 0.25 }),
        });
      } else {
        tl.from(heroTitle, { y: 40, opacity: 0, duration: 1 }, 0.2);
      }
    }
    tl.fromTo('[data-hero]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.09 }, 0.35);
    tl.fromTo('[data-hero-visual]', { y: 40, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' }, 0.45);
    tl.from('.float-chip', { scale: 0.6, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(2)' }, 1.0);
    tl.from('.marquee', { opacity: 0, duration: 1 }, 0.9);

    // Gentle floating chips
    $$('.float-chip').forEach((chip, i) => {
      gsap.to(chip, { y: i % 2 ? 8 : -8, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
    });

    // Background parallax
    gsap.to('.blob--a', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.blob--b', { yPercent: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__visual', { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  };

  /* ---------- Live voice visuals ---------- */
  const animateWave = (bars, intensity = 1) =>
    bars.map((bar, i) =>
      gsap.to(bar, {
        height: () => `${Math.max(10, Math.random() * 92 * Number(bar.dataset.env) * intensity)}%`,
        duration: () => 0.18 + Math.random() * 0.22,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        repeatRefresh: true,
        delay: i * 0.012,
      })
    );
  waves.forEach((bars) => animateWave(bars));

  // Hero chat loop
  const chat = $('[data-chat]');
  if (chat) {
    const items = Array.from(chat.children);
    gsap.set(items, { opacity: 0, y: 12 });
    const loop = gsap.timeline({ repeat: -1, repeatDelay: 0.4, delay: 1.6 });
    items.forEach((item, i) => {
      loop.to(item, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, i === 0 ? 0 : `+=${i === 2 ? 0.35 : 1.1}`);
    });
    loop.to(items, { opacity: 0, y: -8, duration: 0.5, stagger: 0.05, ease: 'power2.in' }, '+=3.2');
    loop.set(items, { y: 12 });
  }

  /* ---------- Scroll reveals ---------- */
  gsap.set('[data-reveal]', { y: 34 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      // On jumps (deep links, restored scroll) everything above the viewport appears instantly;
      // only what's actually on screen gets the staggered reveal.
      const above = batch.filter((el) => el.getBoundingClientRect().bottom < 0);
      const visible = batch.filter((el) => !above.includes(el));
      if (above.length) gsap.set(above, { opacity: 1, y: 0, overwrite: true });
      if (visible.length) gsap.to(visible, { opacity: 1, y: 0, duration: 1, stagger: Math.min(0.08, 0.5 / visible.length), overwrite: true });
    },
  });

  $$('[data-split]').forEach((el) =>
    splitReveal(el, { tween: { scrollTrigger: { trigger: el, start: 'top 88%', once: true } } })
  );

  // Counters
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = '0';
    gsap.to(obj, {
      v: target,
      duration: target > 5 ? 1.8 : 1.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v)),
    });
  });

  /* ---------- Case studies ---------- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px) and (min-height: 760px)', () => {
    const cases = $$('.case');
    const wrap = $('.cases');
    wrap.classList.add('is-stacking');
    cases.forEach((c, i) => (c.style.top = `${96 + i * 14}px`));
    cases.slice(0, -1).forEach((c, i) => {
      gsap.to(c, {
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: cases[i + 1], start: 'top bottom', end: 'top 30%', scrub: true },
      });
    });
    return () => {
      wrap.classList.remove('is-stacking');
      cases.forEach((c) => (c.style.top = ''));
    };
  });

  // Parallax inside visuals
  $$('.case__visual > :not(style)').forEach((inner) => {
    gsap.fromTo(inner, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: inner.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // Case bodies fade in
  $$('.case').forEach((c) => {
    gsap.from(c.querySelectorAll('.case__body > *'), {
      opacity: 0, y: 24, duration: 0.9, stagger: 0.07,
      scrollTrigger: { trigger: c, start: 'top 80%', once: true },
    });
  });

  // Pipeline pulse travelling through the agent nodes (with a retry hop)
  const pipeline = $('.pipeline');
  if (pipeline) {
    const pulse = $('.pipeline__pulse', pipeline);
    const nodes = $$('.node', pipeline);
    const build = () => {
      const ys = nodes.map((n) => n.offsetTop + n.offsetHeight / 2 - 6);
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, paused: true });
      tl.set(pulse, { y: ys[0], opacity: 0 })
        .to(pulse, { opacity: 1, duration: 0.3 })
        .to(pulse, { y: ys[1], duration: 0.7, ease: 'power2.inOut' }, '+=0.4')
        .to(pulse, { y: ys[2], duration: 0.7, ease: 'power2.inOut' }, '+=0.4')
        .to(nodes[2], { x: 4, duration: 0.07, repeat: 5, yoyo: true, ease: 'none' })
        .to(pulse, { y: ys[1], duration: 0.6, ease: 'power2.inOut', backgroundColor: '#e0a100' }, '+=0.2')
        .to(pulse, { y: ys[2], duration: 0.6, ease: 'power2.inOut', backgroundColor: '#2847d8' }, '+=0.3')
        .to(pulse, { y: ys[3], duration: 0.7, ease: 'power2.inOut', backgroundColor: '#2f7a5f' }, '+=0.4')
        .to(pulse, { opacity: 0, duration: 0.4 }, '+=0.8')
        .set(pulse, { backgroundColor: '#2847d8' });
      return tl;
    };
    let tl = build();
    const st = ScrollTrigger.create({ trigger: pipeline, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
    ScrollTrigger.addEventListener('refresh', () => {
      tl.kill();
      tl = build();
      if (st.isActive) tl.play();
    });
  }

  // RAG vector cells shimmer
  const cells = $$('.rag__vec i');
  if (cells.length) gsap.to(cells, { opacity: 0.35, duration: 0.8, ease: 'sine.inOut', stagger: { each: 0.12, from: 'random', repeat: -1, yoyo: true } });

  // SHAP bars grow
  const bars = $$('.shap__row i');
  if (bars.length) gsap.from(bars, { scaleX: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.shap', start: 'top 80%', once: true } });

  // Legal steps
  const steps = $$('.legal__step');
  if (steps.length) gsap.from(steps, { x: -16, opacity: 0, duration: 0.7, stagger: 0.15, scrollTrigger: { trigger: '.legal', start: 'top 75%', once: true } });

  /* ---------- Experience timeline ---------- */
  const line = $('.timeline__line span');
  if (line) gsap.to(line, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });

  /* ---------- About photo parallax ---------- */
  const img = $('.photo-frame img');
  if (img) gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.photo-frame', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* ---------- Magnetic buttons ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.magnetic, .btn--light').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.25);
        yTo((e.clientY - r.top - r.height / 2) * 0.35);
      });
      btn.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
  }

  /* ---------- Start ---------- */
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  fontsReady.then(() => {
    startHero();
    ScrollTrigger.refresh();
  });
})();
