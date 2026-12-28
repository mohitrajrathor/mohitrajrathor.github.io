/* Core runtime shared by all sections. Exposes window.Site helpers. */
(function () {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const Site = (window.Site = {
    reduced,
    /* Run fn once when el scrolls into view. */
    onVisible(el, fn, opts) {
      if (!el) return;
      if (!('IntersectionObserver' in window)) return fn(el);
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } });
      }, Object.assign({ threshold: 0.2 }, opts));
      io.observe(el);
    },
    /* Call fn(true/false) as el enters/leaves the viewport (pause loops offscreen). */
    whileVisible(el, fn) {
      if (!el || !('IntersectionObserver' in window)) return fn && fn(true);
      new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), { threshold: 0.05 }).observe(el);
    },
    /* Animate a number from 0 to target. Supports decimals and a suffix/prefix via data attrs. */
    countUp(el) {
      const target = parseFloat(el.dataset.count);
      const dec = (el.dataset.count.split('.')[1] || '').length;
      const fmt = (v) => Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (reduced) { el.textContent = fmt(target); return; }
      const dur = +el.dataset.dur || 1600; const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(target * e); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    },
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
    toast(msg) {
      let t = document.querySelector('.toast');
      if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 2200);
    },
    copy(text, msg) {
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => Site.toast(msg || 'Copied!'), () => Site.toast(text));
    },
  });

  /* Theme */
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  Site.toggleTheme = () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next; localStorage.setItem('theme', next);
    document.dispatchEvent(new CustomEvent('themechange', { detail: next }));
  };

  document.addEventListener('DOMContentLoaded', () => {
    /* Reveal */
    const revealEls = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) revealEls.forEach((el) => el.classList.add('is-in'));
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach((el) => io.observe(el));
    }
    /* Count-ups */
    document.querySelectorAll('[data-count]').forEach((el) => Site.onVisible(el, Site.countUp, { threshold: 0.6 }));
    /* Spotlight cards */
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest && e.target.closest('.spotlight');
      if (!card) return; const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px');
    }, { passive: true });
    /* Copy buttons: <button data-copy="text" data-copy-msg="..."> */
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) Site.copy(b.dataset.copy, b.dataset.copyMsg); });

    /* Nav: scrolled state, hide on scroll down, active link, progress bar */
    const nav = document.querySelector('.nav'); const bar = document.querySelector('.scroll-progress');
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY; const h = document.documentElement.scrollHeight - innerHeight;
      nav && nav.classList.toggle('is-scrolled', y > 20);
      nav && nav.classList.toggle('is-hidden', y > 400 && y > lastY && !document.querySelector('.mobile-menu.is-open'));
      if (bar) bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    if ('IntersectionObserver' in window) {
      const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { links.forEach((l) => l.classList.remove('is-active')); const a = map.get(e.target.id); a && a.classList.add('is-active'); } }), { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, id) => { const s = document.getElementById(id); s && so.observe(s); });
    }
    /* Mobile menu */
    const burger = document.querySelector('.nav__burger'); const menu = document.querySelector('.mobile-menu');
    if (burger && menu) {
      burger.addEventListener('click', () => { const open = menu.classList.toggle('is-open'); burger.setAttribute('aria-expanded', open); });
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); } });
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', Site.toggleTheme));
    root.classList.add('anim-ready');
  });
})();
