/* v2 core runtime. Shared by all sections. Exposes window.Site.
   Hooks (data attributes):
   [data-split]           headline revealed line by line when visible
   [data-reveal]          fade-up when visible (stagger with style="--d:120ms")
   [data-unmask]          media frame clip-reveal + settle zoom
   [data-parallax="0.08"] translateY by scroll * factor (relative to viewport centre)
   [data-magnetic]        element drifts toward the pointer
   [data-cursor="View"]   shows the round cursor label over the element (fine pointers)
   [data-count="853"]     count-up number (keeps decimals of the target)
   [data-autoplay]        <video> plays only while visible
   [data-copy="text"]     click copies text, shows toast
   [data-clock]           live IST time, e.g. "10:42 PM"
   [data-cmd-open]        opens command palette
*/
(function () {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;

  const Site = (window.Site = { reduced, fine });
  Site.onVisible = (el, fn, opts) => {
    if (!('IntersectionObserver' in window)) return fn(el);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); } }), Object.assign({ threshold: 0.15, rootMargin: '0px 0px -8% 0px' }, opts));
    io.observe(el);
  };
  Site.whileVisible = (el, fn) => {
    if (!('IntersectionObserver' in window)) return fn(true);
    new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting)), { threshold: 0.01 }).observe(el);
  };
  Site.toast = (msg) => {
    let t = document.querySelector('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 2000);
  };
  Site.copy = (text, msg) => (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => Site.toast(msg || 'Copied'), () => Site.toast(text));
  Site.toggleTheme = () => { const n = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = n; localStorage.setItem('theme', n); document.dispatchEvent(new CustomEvent('themechange', { detail: n })); };

  /* ---------- Line splitting ---------- */
  function splitLines(el) {
    if (!el._src) el._src = el.innerHTML;
    el.innerHTML = el._src;
    const words = [];
    const walk = (node, wrapper) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { words.push(' '); return; }
            const w = document.createElement('span'); w.className = 'w'; w.style.display = 'inline-block';
            if (wrapper) { const c = wrapper.cloneNode(false); c.textContent = part; w.appendChild(c); } else w.textContent = part;
            words.push(w);
          });
        } else if (n.nodeType === 1) {
          if (n.tagName === 'BR') { words.push('\n'); return; }
          walk(n, n);
        }
      });
    };
    walk(el, null);
    el.innerHTML = '';
    words.forEach((w) => el.append(typeof w === 'string' ? (w === '\n' ? document.createElement('br') : document.createTextNode(w)) : w));
    const lines = []; let top = null;
    [...el.querySelectorAll('.w')].forEach((w) => { const t = w.offsetTop; if (t !== top) { lines.push([]); top = t; } lines[lines.length - 1].push(w); });
    el.innerHTML = '';
    lines.forEach((ws, i) => {
      const ln = document.createElement('span'); ln.className = 'ln';
      const inner = document.createElement('span'); inner.className = 'ln-i'; inner.style.setProperty('--i', i);
      ws.forEach((w, j) => { if (j) inner.append(' '); inner.append(...w.childNodes.length && w.firstChild.nodeType === 1 ? [w.firstChild] : [w.textContent]); });
      ln.appendChild(inner); el.appendChild(ln);
    });
  }

  /* ---------- Count-up ---------- */
  function countUp(el) {
    const raw = el.dataset.count; const target = parseFloat(raw); const dec = (raw.split('.')[1] || '').length;
    const fmt = (v) => v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reduced) { el.textContent = fmt(target); return; }
    const t0 = performance.now(); const dur = 1800;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); el.textContent = fmt(target * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- Command palette ---------- */
  function palette() {
    const items = [
      ['Work', 'Section', () => go('#work')], ['Experience', 'Section', () => go('#experience')], ['Skills', 'Section', () => go('#skills')],
      ['About', 'Section', () => go('#about')], ['Contact', 'Section', () => go('#contact')],
      ['kastu - live demo', 'Open', () => open('https://kastu.vercel.app')], ['QuickQ - live demo', 'Open', () => open('https://quickq.vercel.app')],
      ['Resume (PDF)', 'Open', () => open('assets/resume/Mohit-Raj-Rathor-Resume.pdf')],
      ['GitHub', 'Open', () => open('https://github.com/mohitrajrathor')], ['LinkedIn', 'Open', () => open('https://www.linkedin.com/in/mohitrajrathor/')],
      ['Copy email', 'Action', () => Site.copy('mohitrajrathor@gmail.com', 'Email copied')], ['Toggle theme', 'Action', () => Site.toggleTheme()],
    ];
    const open = (u) => window.open(u, '_blank', 'noopener');
    const go = (h) => { const t = document.querySelector(h); t && (Site.lenis ? Site.lenis.scrollTo(t, { offset: -20 }) : t.scrollIntoView({ behavior: 'smooth' })); };
    const wrap = document.createElement('div'); wrap.className = 'cmdk'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true'); wrap.setAttribute('aria-label', 'Quick navigation');
    wrap.innerHTML = '<div class="cmdk__box"><input class="cmdk__in" placeholder="Jump to..." aria-label="Search" role="combobox" aria-expanded="true" aria-controls="cmdk-list"><div class="cmdk__list" id="cmdk-list" role="listbox"></div></div>';
    document.body.appendChild(wrap);
    const input = wrap.querySelector('input'); const list = wrap.querySelector('.cmdk__list');
    let sel = 0; let shown = items; let last = null;
    const render = () => {
      const q = input.value.toLowerCase().trim(); shown = items.filter((i) => i[0].toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, shown.length - 1));
      list.innerHTML = shown.map((i, k) => `<div class="cmdk__item" role="option" id="cmdk-${k}" aria-selected="${k === sel}"><span>${i[0]}</span><span>${i[1]}</span></div>`).join('') || '<div class="cmdk__item"><span>No results</span><span></span></div>';
      input.setAttribute('aria-activedescendant', 'cmdk-' + sel);
    };
    const show = () => { last = document.activeElement; wrap.classList.add('is-open'); input.value = ''; sel = 0; render(); setTimeout(() => input.focus(), 30); Site.lenis && Site.lenis.stop(); };
    const hide = () => { wrap.classList.remove('is-open'); Site.lenis && Site.lenis.start(); last && last.focus && last.focus(); };
    const run = (i) => { if (!shown[i]) return; hide(); shown[i][2](); };
    input.addEventListener('input', () => { sel = 0; render(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % shown.length; render(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; render(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
      else if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); hide(); }
    });
    list.addEventListener('click', (e) => { const it = e.target.closest('.cmdk__item'); it && run([...list.children].indexOf(it)); });
    wrap.addEventListener('click', (e) => { if (e.target === wrap) hide(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); wrap.classList.contains('is-open') ? hide() : show(); }
    });
    document.addEventListener('click', (e) => { if (e.target.closest('[data-cmd-open]')) show(); });
  }

  function init() {
    /* Smooth scroll (Lenis loaded from CDN; native fallback) */
    if (!reduced && window.Lenis) {
      const lenis = (Site.lenis = new Lenis({ lerp: 0.1, smoothWheel: true }));
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf);
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); if (id.length < 2) return;
        const t = document.querySelector(id); if (!t) return; e.preventDefault(); lenis.scrollTo(t, { offset: id === '#top' ? 0 : -10, duration: 1.4 });
      });
    }

    /* Split headlines (after fonts load so line breaks are right) */
    const splits = [...document.querySelectorAll('[data-split]')];
    const doSplit = () => splits.forEach((el) => { const was = el.classList.contains('is-in'); splitLines(el); if (was) el.classList.add('is-in'); });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      doSplit();
      splits.forEach((el) => (reduced ? el.classList.add('is-in') : Site.onVisible(el, (x) => x.classList.add('is-in'), { threshold: 0.3 })));
    });
    let rw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - rw) < 40) return; rw = innerWidth; clearTimeout(Site._rs); Site._rs = setTimeout(doSplit, 200); });

    footerWave();
    /* Reveal / unmask */
    document.querySelectorAll('[data-reveal]').forEach((el) => (reduced ? el.classList.add('is-in') : Site.onVisible(el, (x) => x.classList.add('is-in'))));
    /* clip-path hides the element from IntersectionObserver, so watch its unclipped parent */
    document.querySelectorAll('[data-unmask]').forEach((el) => (reduced ? el.classList.add('is-in') : Site.onVisible(el.parentElement || el, () => el.classList.add('is-in'))));
    document.querySelectorAll('[data-count]').forEach((el) => Site.onVisible(el, countUp, { threshold: 0.6 }));

    /* Autoplay videos only while visible */
    document.querySelectorAll('video[data-autoplay]').forEach((v) => {
      v.muted = true; v.playsInline = true;
      if (reduced) return;
      Site.whileVisible(v, (on) => { if (on) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
    });

    /* Parallax */
    const px = [...document.querySelectorAll('[data-parallax]')];
    if (px.length && !reduced) {
      const tick = () => {
        const vh = innerHeight;
        px.forEach((el) => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return; const c = r.top + r.height / 2 - vh / 2; el.style.transform = `translate3d(0, ${(-c * parseFloat(el.dataset.parallax)).toFixed(1)}px, 0)`; });
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    /* Magnetic + cursor label (fine pointers only) */
    if (fine && !reduced) {
      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); const x = e.clientX - r.left - r.width / 2; const y = e.clientY - r.top - r.height / 2; el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`; });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
      const cur = document.createElement('div'); cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true'); document.body.appendChild(cur);
      let tx = -200, ty = -200, cx = tx, cy = ty;
      addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; const t = e.target.closest && e.target.closest('[data-cursor]'); cur.classList.toggle('is-on', !!t); if (t) cur.textContent = t.dataset.cursor; }, { passive: true });
      const loop = () => { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cur.style.setProperty('--x', cx + 'px'); cur.style.setProperty('--y', cy + 'px'); requestAnimationFrame(loop); }; loop();
    }

    /* Copy, clock, year, theme */
    document.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) { e.preventDefault(); Site.copy(b.dataset.copy, b.dataset.copyMsg); } });
    const clocks = document.querySelectorAll('[data-clock]');
    const tickClock = () => { const s = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }); clocks.forEach((c) => (c.textContent = s)); };
    if (clocks.length) { tickClock(); setInterval(tickClock, 15000); }
    document.querySelectorAll('[data-year]').forEach((y) => (y.textContent = new Date().getFullYear()));
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', Site.toggleTheme));

    /* Nav: scrolled / hide on scroll down / active link */
    const nav = document.querySelector('.nav'); let lastY = 0;
    const onScroll = () => { const y = scrollY; nav.classList.toggle('is-scrolled', y > 10); nav.classList.toggle('is-hidden', y > 300 && y > lastY + 2 && !document.querySelector('.menu.is-open')); if (y < lastY - 2) nav.classList.remove('is-hidden'); lastY = y; };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
    if (links.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
      links.forEach((l) => { const s = document.querySelector(l.getAttribute('href')); s && io.observe(s); });
    }
    const burger = document.querySelector('.nav__burger'); const menu = document.querySelector('.menu');
    if (burger && menu) {
      const set = (o) => { menu.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); o ? Site.lenis && Site.lenis.stop() : Site.lenis && Site.lenis.start(); };
      burger.addEventListener('click', () => set(!menu.classList.contains('is-open')));
      menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
      addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    }
    palette();
    root.classList.add('ready');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* Footer waveform: audio-level bars that idle like quiet speech and swell under the pointer */
  function footerWave() {
    const cv = document.querySelector('.footer__wave'); if (!cv) return;
    const ctx = cv.getContext('2d'); let w, h, dpr, t = 0, mx = -9999, run = false, raf, ink, acc;
    const colors = () => { const c = getComputedStyle(document.documentElement); ink = c.getPropertyValue('--ink').trim(); acc = c.getPropertyValue('--accent').trim(); };
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const gap = w < 600 ? 6 : 8, bw = 2, n = Math.floor(w / gap), base = h - 1;
      for (let i = 0; i < n; i++) {
        const x = i * gap + (w - n * gap + gap) / 2;
        const a = Math.sin(i * 0.09 + t * 0.8) * 0.5 + 0.5, b = Math.sin(i * 0.23 - t * 1.9) * 0.5 + 0.5, c = Math.sin(i * 0.61 + t * 3.1) * 0.5 + 0.5;
        const near = Math.exp(-Math.pow((x - mx) / 120, 2));
        const lvl = Math.min(1, 0.04 + Math.pow(a * b, 1.5) * (0.55 + 0.45 * c) * 0.75 + near * 0.55 * (0.6 + 0.4 * c));
        const bh = Math.max(2, lvl * (h - 4));
        ctx.globalAlpha = 0.16 + lvl * 0.5 + near * 0.3;
        ctx.fillStyle = near > 0.35 ? acc : ink;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, base - bh, bw, bh, 1) : ctx.rect(x, base - bh, bw, bh); ctx.fill();
      }
      ctx.globalAlpha = 1; t += 0.016;
      if (run) raf = requestAnimationFrame(draw);
    };
    colors(); size(); addEventListener('resize', size); document.addEventListener('themechange', () => setTimeout(() => { colors(); if (!run) draw(); }, 30));
    const foot = cv.parentElement;
    foot.addEventListener('pointermove', (e) => { mx = e.clientX - cv.getBoundingClientRect().left; });
    foot.addEventListener('pointerleave', () => { mx = -9999; });
    if (Site.reduced) { t = 3; draw(); return; }
    Site.whileVisible(cv, (on) => { run = on; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(draw); });
  }
})();
