/* Hero: word rotator, aurora parallax, simulated voice console, mascot, command palette, confetti. */
(function () {
  const S = window.Site || { reduced: false, sleep: (ms) => new Promise((r) => setTimeout(r, ms)), whileVisible: (e, f) => f(true), toast() {}, copy() {} };
  const R = S.reduced;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => [...(c || document).querySelectorAll(s)];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const EMAIL = 'mohitrajrathor@gmail.com';
  const RESUME = 'assets/resume/Mohit-Raj-Rathor-Resume.pdf';
  const LINKS = { github: 'https://github.com/mohitrajrathor', linkedin: 'https://www.linkedin.com/in/mohitrajrathor/', x: 'https://x.com/MohitRajRathor1' };
  const hero = $('#top.hero');

  /* Visibility gate: async loops await this so they pause offscreen */
  let heroVis = true, visWaiters = [];
  const whenVisible = () => (heroVis ? Promise.resolve() : new Promise((r) => visWaiters.push(r)));
  if (hero) S.whileVisible(hero, (v) => {
    heroVis = v; hero.classList.toggle('is-off', !v);
    if (v) { visWaiters.forEach((r) => r()); visWaiters = []; }
  });
  const nap = async (ms) => { await S.sleep(ms); await whenVisible(); };

  /* ---------- Word rotator ---------- */
  const rot = $('.hero-rot');
  if (rot && !R) {
    const words = rot.dataset.words.split(',');
    rot.textContent = '';
    const els = words.map((w, i) => { const s = document.createElement('span'); s.className = 'hero-rot__word' + (i ? '' : ' is-on'); s.textContent = w; rot.appendChild(s); return s; });
    const fit = () => { rot.style.width = els[cur].getBoundingClientRect().width + 'px'; };
    let cur = 0;
    addEventListener('resize', fit, { passive: true });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
    (async () => {
      for (;;) {
        await nap(2400);
        const prev = els[cur]; cur = (cur + 1) % els.length; const next = els[cur];
        prev.classList.remove('is-on'); prev.classList.add('is-out');
        next.classList.remove('is-out'); next.classList.add('is-on'); fit();
        setTimeout(() => prev.classList.remove('is-out'), 650);
      }
    })();
  }

  /* ---------- Aurora parallax ---------- */
  const layer = $('.hero-aurora__layer');
  if (layer && !R && matchMedia('(pointer:fine)').matches) {
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      layer.style.setProperty('--px', x.toFixed(1) + 'px'); layer.style.setProperty('--py', y.toFixed(1) + 'px');
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    addEventListener('pointermove', (e) => {
      if (!heroVis) return;
      tx = (e.clientX / innerWidth - 0.5) * -50; ty = (e.clientY / innerHeight - 0.5) * -36;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
  }

  /* ---------- Simulated voice console ---------- */
  const cv = $('.hero-wave__cv');
  if (cv) {
    const ctx = cv.getContext('2d');
    let W = 0, H = 0, colors = {}, mode = 'idle', amp = 0.08, t = 0, running = false;
    const readColors = () => { const cs = getComputedStyle(document.documentElement); colors = { user: cs.getPropertyValue('--accent-2').trim(), agent: cs.getPropertyValue('--accent').trim(), idle: cs.getPropertyValue('--muted').trim() }; };
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); draw(); };
    const draw = () => {
      if (!W) return;
      ctx.clearRect(0, 0, W, H);
      const target = mode === 'user' ? 1 : mode === 'agent' ? 0.8 : 0.07;
      amp += (target - amp) * 0.08;
      const col = colors[mode === 'idle' ? (amp > 0.3 ? 'agent' : 'idle') : mode] || '#8b6cff';
      const mid = H / 2, speech = 0.55 + 0.45 * Math.abs(Math.sin(t * 2.3) * Math.sin(t * 0.9 + 1));
      for (let l = 0; l < 3; l++) {
        ctx.beginPath();
        for (let px = 0; px <= W; px += 3) {
          const u = px / W, env = Math.pow(Math.sin(Math.PI * u), 1.6);
          const yv = Math.sin(u * (9 + l * 4) + t * (3 + l)) * 0.6 + Math.sin(u * (23 - l * 5) - t * (5 - l)) * 0.4;
          const yy = mid + yv * env * amp * speech * (H * 0.4) * (1 - l * 0.28);
          px ? ctx.lineTo(px, yy) : ctx.moveTo(px, yy);
        }
        ctx.strokeStyle = col; ctx.globalAlpha = l ? 0.35 / l : 0.95; ctx.lineWidth = l ? 1.2 : 2; ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    const loop = () => { if (!running) return; t += 0.016; draw(); requestAnimationFrame(loop); };
    readColors();
    document.addEventListener('themechange', () => { readColors(); draw(); });
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(cv); else size();

    const state = $('[data-hero-state]');
    const stages = Object.fromEntries($$('.hero-pipe li').map((li) => [li.dataset.stage, li]));
    const lines = $$('.hero-tx__line'), tag = $('.hero-tag'), spans = $$('[data-tx]');
    const texts = spans.map((s) => s.textContent);
    const tele = $$('[data-tele]');
    const setStage = (k, st) => { const li = stages[k]; if (!li) return; li.classList.toggle('is-on', st === 'on'); li.classList.toggle('is-done', st === 'done'); };
    const say = (s) => { if (state) state.textContent = s; };

    if (R) { mode = 'agent'; amp = 0.8; t = 1.2; size(); say('turn complete'); Object.keys(stages).forEach((k) => setStage(k, 'done')); }
    else {
      S.whileVisible(cv, (v) => { if (v && !running) { running = true; loop(); } else if (!v) running = false; });
      /* telemetry jitter: random walk inside plausible ranges */
      const vals = tele.map((el) => +el.textContent);
      (async () => { for (;;) { await nap(rnd(700, 1300)); tele.forEach((el, i) => { const a = +el.dataset.min, b = +el.dataset.max; vals[i] = Math.max(a, Math.min(b, vals[i] + rnd(-0.12, 0.12) * (b - a))); el.textContent = Math.round(vals[i]); }); } })();
      const box = $('.hero-tx'); box.classList.add('is-anim');
      const type = async (i, cps) => {
        const sp = spans[i]; lines[i].classList.remove('is-pending'); sp.classList.add('hero-caret');
        for (let n = 1; n <= texts[i].length; n++) { sp.textContent = texts[i].slice(0, n); await nap(cps + (texts[i][n - 1] === ' ' ? 30 : 0)); }
        sp.classList.remove('hero-caret');
      };
      (async () => {
        await S.sleep(900);
        for (;;) {
          lines.forEach((l) => l.classList.add('is-pending')); tag.classList.add('is-pending'); spans.forEach((s) => (s.textContent = ''));
          Object.keys(stages).forEach((k) => setStage(k, ''));
          await nap(500);
          say('caller speaking'); mode = 'user'; setStage('stt', 'on');
          await type(0, 34);
          mode = 'idle'; setStage('stt', 'done'); setStage('eot', 'on'); say('end-of-turn detected');
          await nap(520); setStage('eot', 'done'); setStage('llm', 'on'); say('LLM generating reply');
          await nap(800); setStage('llm', 'done'); setStage('tts', 'on'); say('agent speaking'); mode = 'agent';
          await type(1, 30);
          say('caller backchannel'); mode = 'user';
          await type(2, 45); tag.classList.remove('is-pending');
          mode = 'agent'; say('agent keeps talking, barge-in gated');
          await nap(1600); mode = 'idle'; setStage('tts', 'done'); say('turn complete');
          await nap(2600);
        }
      })();
    }
  }

  /* ---------- Confetti (self-cleaning canvas) ---------- */
  function confetti() {
    if (R) { S.toast('Hired! (confetti skipped: reduced motion)'); return; }
    const c = document.createElement('canvas'); c.className = 'hero-confetti'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight; c.width = w * d; c.height = h * d;
    const g = c.getContext('2d'); g.scale(d, d);
    const cs = getComputedStyle(document.documentElement);
    const pal = ['--accent', '--accent-2', '--accent-3', '--accent-4', '--ok'].map((v) => cs.getPropertyValue(v).trim());
    const P = Array.from({ length: 160 }, (_, i) => {
      const side = i % 2, a = side ? rnd(-2.4, -1.6) : rnd(-1.5, -0.7);
      const sp = rnd(9, 17);
      return { x: side ? w + 10 : -10, y: h * 0.75, vx: Math.cos(a) * sp * (side ? 1 : 1), vy: Math.sin(a) * sp, r: rnd(0, 6.3), vr: rnd(-0.3, 0.3), s: rnd(5, 10), c: pal[i % pal.length] };
    });
    P.forEach((p, i) => { if (i % 2) p.vx = -Math.abs(p.vx); else p.vx = Math.abs(p.vx); });
    const t0 = performance.now();
    (function f(now) {
      const el = now - t0; g.clearRect(0, 0, w, h);
      P.forEach((p) => {
        p.vy += 0.32; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - el / 3200);
        g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * (0.4 + Math.abs(Math.sin(p.r * 2)))); g.restore();
      });
      if (el < 3200) requestAnimationFrame(f); else c.remove();
    })(t0);
  }

  /* ---------- Command palette ---------- */
  const root = $('#cmdk');
  const input = root && $('.cmdk__input', root), list = root && $('.cmdk__list', root), term = root && $('.cmdk__term', root), panel = root && $('.cmdk__panel', root);
  let lastFocus = null, items = [], active = 0, hist = [], hIdx = 0;

  const go = (sel) => {
    const el = document.querySelector(sel);
    if (!el) { S.toast('That section is on its way'); return; }
    el.scrollIntoView({ behavior: R ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', sel);
  };
  const ext = (u) => window.open(u, '_blank', 'noopener');
  const CMDS = [
    ['Jump to', 'Top', 'i-arrow-r', 'home hero start', () => go('#top')],
    ['Jump to', 'Experience', 'i-arrow-r', 'dubcall work history jobs', () => go('#experience')],
    ['Jump to', 'Work', 'i-arrow-r', 'projects portfolio case studies', () => go('#work')],
    ['Jump to', 'Skills', 'i-arrow-r', 'stack tech tools', () => go('#skills')],
    ['Jump to', 'Lab', 'i-arrow-r', 'building experiments now', () => go('#lab')],
    ['Jump to', 'About', 'i-arrow-r', 'bio education iit madras', () => go('#about')],
    ['Jump to', 'Contact', 'i-arrow-r', 'hire email reach', () => go('#contact')],
    ['Links', 'GitHub', 'i-github', 'code repos source', () => ext(LINKS.github)],
    ['Links', 'LinkedIn', 'i-linkedin', 'profile network', () => ext(LINKS.linkedin)],
    ['Links', 'X (Twitter)', 'i-x', 'twitter social', () => ext(LINKS.x)],
    ['Actions', 'Download resume (PDF)', 'i-download', 'cv pdf', () => ext(RESUME)],
    ['Actions', 'Copy email address', 'i-copy', 'mail contact', () => S.copy(EMAIL, 'Email copied: ' + EMAIL)],
    ['Actions', 'Toggle light / dark theme', 'i-sun', 'mode appearance', () => S.toggleTheme && S.toggleTheme()],
    ['Actions', 'Open terminal', 'i-terminal', 'shell console cli fun', () => termMode(true), true],
  ].map(([g, label, icon, kw, run, keep]) => ({ g, label, icon, kw, run, keep }));

  const match = (it, q) => { const hay = (it.label + ' ' + it.kw + ' ' + it.g).toLowerCase(); return q.split(/\s+/).every((w) => hay.includes(w)); };
  function render() {
    const q = input.value.trim().toLowerCase();
    items = CMDS.filter((it) => !q || match(it, q));
    active = Math.min(active, Math.max(0, items.length - 1));
    list.textContent = '';
    if (!items.length) { const li = document.createElement('li'); li.className = 'cmdk__empty'; li.setAttribute('role', 'presentation'); li.textContent = 'No matches. Tip: type > to open the terminal.'; list.appendChild(li); input.removeAttribute('aria-activedescendant'); return; }
    let g = '';
    items.forEach((it, i) => {
      if (it.g !== g) { g = it.g; const h = document.createElement('li'); h.className = 'cmdk__group'; h.setAttribute('role', 'presentation'); h.textContent = g; list.appendChild(h); }
      const li = document.createElement('li');
      li.className = 'cmdk__opt'; li.id = 'cmdk-opt-' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i === active);
      li.innerHTML = '<svg aria-hidden="true"><use href="#' + it.icon + '"/></svg><span></span>' + (it.g === 'Jump to' ? '<span class="cmdk__hint">section</span>' : it.g === 'Links' ? '<span class="cmdk__hint">new tab</span>' : '');
      li.children[1].textContent = it.label;
      li.addEventListener('click', () => pick(i));
      li.addEventListener('pointermove', () => { if (active !== i) { active = i; mark(); } });
      list.appendChild(li);
    });
    mark();
  }
  function mark() {
    $$('.cmdk__opt', list).forEach((li, i) => li.setAttribute('aria-selected', i === active));
    const el = $('#cmdk-opt-' + active);
    if (el) { input.setAttribute('aria-activedescendant', el.id); el.scrollIntoView({ block: 'nearest' }); }
  }
  function pick(i) {
    const it = items[i]; if (!it) return;
    if (!it.keep) close();
    it.run();
  }

  /* Terminal mode */
  const out = (txt, cls) => { const p = document.createElement('div'); if (cls) p.className = cls; p.textContent = txt; term.appendChild(p); term.scrollTop = term.scrollHeight; return p; };
  const outLink = (label, url) => { const p = document.createElement('div'); p.textContent = '  ' + label.padEnd(10); const a = document.createElement('a'); a.href = url; a.textContent = url.replace(/^mailto:/, ''); if (!url.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; } p.appendChild(a); term.appendChild(p); term.scrollTop = term.scrollHeight; };
  const HELP = 'commands:\n  whoami      who is this guy\n  skills      what I work with\n  projects    featured builds\n  contact     ways to reach me\n  ls / cd     list / jump to sections\n  resume      open resume PDF\n  theme       toggle light/dark\n  sudo hire-mohit\n  clear, exit';
  const RUN = {
    help: () => out(HELP),
    whoami: () => out('Mohit Raj Rathor - AI Engineer (Voice AI, RAG and agentic systems).\nIIT Madras, BS Data Science. Remote from India (IST). Night owl.\nCares about the unglamorous details between demo and dependable:\nlatency budgets, failure paths, evaluation, clean handover.'),
    skills: () => out('ai      LangGraph, LangChain, RAG (hybrid BM25 + vector, RRF, rerank), agents, MCP, RAGAS\nvoice   Pipecat, streaming STT/TTS, turn detection, VAD, barge-in, WebRTC, telephony\nbackend Python, FastAPI, WebSockets, SSE, PostgreSQL + pgvector, Redis, Celery\nml      PyTorch, scikit-learn, XGBoost, LightGBM, SHAP, Optuna\nmlops   Docker, Kubernetes, GitHub Actions, MLflow, DVC, AWS, GCP'),
    projects: () => { out('featured:'); [['DataVibe', 'https://github.com/mohitrajrathor/datavibe-analytics-agent'], ['kastu', 'https://github.com/mohitrajrathor/kastu'], ['QuickQues', 'https://github.com/mohitrajrathor/chatbot_saas'], ['Vidhi AI', 'https://github.com/mohitrajrathor/vidhi_ai'], ['CreditRisk', 'https://github.com/mohitrajrathor/credit_risk_mlops_pipeline']].forEach(([l, u]) => outLink(l, u)); },
    contact: () => { outLink('email', 'mailto:' + EMAIL); outLink('github', LINKS.github); outLink('linkedin', LINKS.linkedin); outLink('x', LINKS.x); },
    ls: () => out('top/  experience/  work/  skills/  lab/  about/  contact/'),
    resume: () => { out('opening resume...', 'cmdk__ok'); ext(RESUME); },
    theme: () => { S.toggleTheme && S.toggleTheme(); out('theme -> ' + (document.documentElement.dataset.theme || 'dark'), 'cmdk__ok'); },
    clear: () => { term.textContent = ''; },
    exit: () => termMode(false),
  };
  function runCmd(raw) {
    const cmd = raw.trim().replace(/\s+/g, ' ');
    out('> ' + cmd, 'cmdk__cmd');
    if (!cmd) return;
    hist.push(cmd); hIdx = hist.length;
    const [c, ...args] = cmd.toLowerCase().split(' ');
    if (c === 'sudo') {
      if (args.join(' ') === 'hire-mohit' || args.join(' ') === 'hire mohit') {
        out('[sudo] password for recruiter: ********\nPermission granted.\n\n   \\o/   offer.letter accepted\n    |    shipping to: your team\n   / \\   ETA: as soon as you reply\n', 'cmdk__ok');
        outLink('next', 'mailto:' + EMAIL);
        confetti();
      } else out('recruiter is not in the sudoers file. This incident will be reported... to Mohit, who will be flattered.\nTry: sudo hire-mohit');
      return;
    }
    if (c === 'cd') { const s = (args[0] || '').replace(/[^a-z]/g, ''); if (['top', 'experience', 'work', 'skills', 'lab', 'about', 'contact'].includes(s)) { close(); go('#' + s); } else out('cd: no such section: ' + (args[0] || '')); return; }
    if (c === 'hire' || c === 'hire-mohit') { out('almost! try: sudo hire-mohit'); return; }
    (RUN[c] || (() => out('command not found: ' + c + '. Type help.')))();
  }
  function termMode(on, keep) {
    term.hidden = !on; list.hidden = on;
    input.setAttribute('aria-expanded', !on);
    if (on) {
      input.removeAttribute('aria-activedescendant');
      if (!input.value.startsWith('>')) input.value = '> ';
      if (!term.childElementCount) { out('mohit@portfolio:~$ welcome. Type help to begin.', 'cmdk__ok'); out(HELP); }
      input.placeholder = 'type a command, e.g. whoami';
    } else { if (!keep) input.value = ''; input.placeholder = 'Search, or type > for terminal'; render(); }
    input.focus();
  }

  function open() {
    if (!root || !root.hidden) return;
    lastFocus = document.activeElement;
    root.hidden = false; document.documentElement.classList.add('cmdk-open');
    active = 0; input.value = ''; termMode(false);
  }
  function close() {
    if (!root || root.hidden) return;
    root.hidden = true; document.documentElement.classList.remove('cmdk-open');
    if (lastFocus && lastFocus !== document.body && lastFocus.isConnected && lastFocus.focus) lastFocus.focus({ preventScroll: true }); else input.blur();
  }
  if (root) {
    S.openPalette = open;
    input.addEventListener('input', () => {
      const t = input.value.startsWith('>');
      if (t !== list.hidden) { if (t) termMode(true); else { active = 0; termMode(false, true); } }
      else if (!t) { active = 0; render(); }
    });
    input.addEventListener('keydown', (e) => {
      const tm = !term.hidden;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const d = e.key === 'ArrowDown' ? 1 : -1;
        if (tm) { if (!hist.length) return; hIdx = Math.max(0, Math.min(hist.length, hIdx - d)); input.value = '> ' + (hist[hIdx] || ''); return; }
        if (items.length) { active = (active + d + items.length) % items.length; mark(); }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (tm) { runCmd(input.value.replace(/^>\s*/, '')); if (!root.hidden && !term.hidden) input.value = '> '; } else pick(active);
      } else if (e.key === 'Home' && !tm && items.length) { e.preventDefault(); active = 0; mark(); }
      else if (e.key === 'End' && !tm && items.length) { e.preventDefault(); active = items.length - 1; mark(); }
    });
    root.addEventListener('click', (e) => { if (e.target.closest('[data-cmd-close]')) close(); });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key !== 'Tab') return;
      const f = $$('input, button, a[href]', panel).filter((el) => el.offsetParent !== null);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-cmd-open]'); if (b) { e.preventDefault(); open(); } });

  /* Global keys + Konami */
  const KON = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let kp = 0;
  document.addEventListener('keydown', (e) => {
    const k = e.key && e.key.length === 1 ? e.key.toLowerCase() : e.key;
    kp = k === KON[kp] ? kp + 1 : k === KON[0] ? 1 : 0;
    if (kp === KON.length) { kp = 0; confetti(); S.toast('Konami! Mohit approves.'); }
    if (!root) return;
    if ((e.ctrlKey || e.metaKey) && k === 'k') { e.preventDefault(); root.hidden ? open() : close(); return; }
    const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (e.key === '/' && !typing && root.hidden) { e.preventDefault(); open(); }
  });

  /* ---------- Mascot ---------- */
  const bot = $('.bot');
  if (bot) {
    const eyes = $$('.bot__eye', bot);
    if (!R) {
      let raf = 0, ex = 0, ey = 0;
      addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = bot.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.45);
          const m = Math.hypot(dx, dy) || 1, k = Math.min(1, m / 200);
          ex = (dx / m) * 3 * k; ey = (dy / m) * 2.6 * k;
          eyes.forEach((g) => g.setAttribute('transform', 'translate(' + ex.toFixed(2) + ' ' + ey.toFixed(2) + ')'));
        });
      }, { passive: true });
      const blink = () => { bot.classList.add('is-blink'); setTimeout(() => bot.classList.remove('is-blink'), 140); setTimeout(blink, rnd(2500, 6000)); };
      setTimeout(blink, 2000);
      setTimeout(() => { bot.classList.add('is-hello'); setTimeout(() => bot.classList.remove('is-hello'), 3200); }, 3500);
    }
  }
})();
