/* About / Credentials / Contact interactions */
(function () {
  const init = () => {
    const Site = window.Site || { reduced: false, whileVisible: (el, fn) => fn(true) };
    const EMAIL = 'mohitrajrathor@gmail.com';

    /* --- About: 3D tilt photo --- */
    const photo = document.querySelector('[data-ab-tilt]');
    if (photo && !Site.reduced && window.matchMedia('(hover: hover)').matches) {
      const frame = photo.querySelector('.ab-photo__frame');
      let raf = 0;
      photo.addEventListener('pointermove', (e) => {
        const r = photo.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          photo.classList.add('is-tilting');
          photo.style.setProperty('--rx', ((px - 0.5) * 14).toFixed(2) + 'deg');
          photo.style.setProperty('--ry', ((0.5 - py) * 14).toFixed(2) + 'deg');
          frame.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
          frame.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
        });
      });
      photo.addEventListener('pointerleave', () => {
        cancelAnimationFrame(raf);
        photo.classList.remove('is-tilting');
        photo.style.setProperty('--rx', '0deg'); photo.style.setProperty('--ry', '0deg');
      });
    }

    /* --- Credentials: filters --- */
    const filters = [...document.querySelectorAll('[data-jr-filter]')];
    const certs = [...document.querySelectorAll('.jr-cert')];
    filters.forEach((btn) => btn.addEventListener('click', () => {
      const f = btn.dataset.jrFilter;
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let i = 0;
      certs.forEach((c) => {
        const show = f === 'all' || c.dataset.cat === f;
        c.classList.toggle('is-hidden', !show);
        c.classList.remove('is-entering');
        if (show && !Site.reduced) { c.style.setProperty('--i', i++); void c.offsetWidth; c.classList.add('is-entering'); }
      });
    }));

    /* --- Contact: copy email micro-animation (core.js does the actual copy) --- */
    const emailBtn = document.querySelector('.ct-email');
    if (emailBtn) {
      let t = 0;
      emailBtn.addEventListener('click', () => {
        emailBtn.classList.remove('is-copied'); void emailBtn.offsetWidth; emailBtn.classList.add('is-copied');
        clearTimeout(t); t = setTimeout(() => emailBtn.classList.remove('is-copied'), 2200);
      });
    }

    /* --- Contact: IST clock --- */
    const clock = document.querySelector('[data-ct-clock]');
    if (clock) {
      const text = clock.querySelector('.ct-clock__text');
      let fmt;
      try { fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true }); } catch (e) { fmt = null; }
      const hourFmt = fmt && new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false });
      const mood = (h) => {
        if (h < 5) return 'probably still coding';
        if (h < 9) return 'chai first, then code';
        if (h < 13) return 'probably shipping something';
        if (h < 17) return 'probably deep in a debugger';
        if (h < 21) return 'probably testing something';
        return 'probably still coding';
      };
      let shown = '';
      const tick = () => {
        if (!fmt) return;
        const now = new Date();
        const parts = fmt.formatToParts(now);
        const get = (t) => (parts.find((p) => p.type === t) || {}).value || '';
        const h = parseInt(hourFmt.format(now), 10) % 24;
        const key = get('hour') + get('minute') + get('dayPeriod');
        if (key === shown) return; shown = key;
        clock.classList.toggle('is-night', h >= 19 || h < 6);
        text.innerHTML = `It's <time datetime="${now.toISOString()}">${get('hour')}<span class="ct-colon">:</span>${get('minute')} ${get('dayPeriod')}</time> in Jhalawar - ${mood(h)}`;
        clock.setAttribute('aria-label', `It's ${get('hour')}:${get('minute')} ${get('dayPeriod')} in Jhalawar, India - ${mood(h)}`);
      };
      tick();
      let iv = 0;
      Site.whileVisible(clock, (vis) => { clearInterval(iv); if (vis) { tick(); iv = setInterval(tick, 5000); } });
    }

    /* --- Contact: compose helper -> mailto --- */
    const form = document.querySelector('[data-ct-compose]');
    if (form) {
      const send = form.querySelector('[data-ct-send]');
      const subjOut = form.querySelector('[data-ct-subject]');
      const INTENTS = {
        role: { subject: 'Hiring: AI engineer role', open: 'Hi Mohit,\n\nI\'m hiring for a role and think you could be a fit.' },
        freelance: { subject: 'Freelance project enquiry', open: 'Hi Mohit,\n\nI have a freelance project I\'d like to talk about.' },
        hi: { subject: 'Hello from your portfolio', open: 'Hi Mohit,\n\nJust saying hi!' },
      };
      const build = () => {
        const intent = INTENTS[(form.querySelector('input[name="ct-intent"]:checked') || {}).value] || INTENTS.role;
        const name = form.elements['ct-name'].value.trim();
        const msg = form.elements['ct-msg'].value.trim();
        const subject = intent.subject + (name ? ' - ' + name : '');
        const body = intent.open + (msg ? '\n\n' + msg : '') + '\n\n' + (name ? 'Thanks,\n' + name : 'Thanks!');
        subjOut.textContent = subject;
        const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        send.href = href;
        return href;
      };
      form.addEventListener('input', build);
      form.addEventListener('change', build);
      form.addEventListener('submit', (e) => { e.preventDefault(); window.location.href = build(); });
      send.addEventListener('click', () => { build(); Site.toast && Site.toast('Opening your email app...'); });
      build();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
