/* Work section: filters (FLIP), mini-demos, tilt cards. Namespace: wk- */
(function () {
  function init() {
    const root = document.getElementById('work');
    if (!root) return;
    const Site = window.Site || { reduced: false, whileVisible: (el, fn) => fn(true), onVisible: (el, fn) => fn(el) };
    const reduced = !!Site.reduced;
    root.classList.add('wk-js');

    /* ---------- Generic demo runner: loops fn(wait) while visible, pauses offscreen ---------- */
    const RESTART = {};
    function runner(el, fn) {
      let on = false, started = false, resume = null, gen = 0, cur = null;
      const gate = () => (on ? Promise.resolve() : new Promise((r) => (resume = r)));
      const wait = async (ms) => {
        const g = gen;
        await new Promise((res) => { cur = { res, t: setTimeout(res, ms) }; });
        await gate();
        if (g !== gen) throw RESTART;
      };
      const ctl = {
        restart() { gen++; if (cur) { clearTimeout(cur.t); cur.res(); } },
      };
      if (reduced) return ctl;
      Site.whileVisible(el, (v) => {
        on = v; el.classList.toggle('wk-paused', !v);
        if (v && resume) { const r = resume; resume = null; r(); }
        if (v && !started) {
          started = true;
          (async () => {
            for (;;) {
              try { await fn(wait); }
              catch (e) { if (e !== RESTART) { console.error(e); return; } }
            }
          })();
        }
      });
      return ctl;
    }
    const typeInto = async (el, text, wait, speed) => {
      el.textContent = ''; el.classList.add('wk-caret');
      for (let i = 0; i < text.length; i++) { el.textContent += text[i]; await wait(speed); }
      el.classList.remove('wk-caret');
    };

    /* ---------- Demo 1: analytics agent graph ---------- */
    function agentDemo(win) {
      const body = win.querySelector('.wk-da');
      const g = body.querySelector('.wk-da__graph');
      const nodes = [...g.querySelectorAll('.wk-node')];
      const tok = g.querySelector('.wk-da__token');
      const log = body.querySelector('.wk-log');
      const bars = body.querySelector('.wk-bars');
      const sum = body.querySelector('.wk-da__sum span');
      const fullSum = sum.textContent;
      let runs = 0;
      const c = (n) => ({ x: n.offsetLeft + n.offsetWidth / 2, y: n.offsetTop + n.offsetHeight / 2 });
      const place = (n, dur) => {
        const p = c(n);
        tok.style.transition = dur ? `transform ${dur}ms cubic-bezier(.22,1,.36,1)` : 'none';
        tok.style.transform = `translate(${p.x}px, ${p.y}px)`;
      };
      const addLog = (txt, cls) => {
        const li = document.createElement('li'); li.textContent = txt; li.className = 'is-new' + (cls ? ' is-' + cls : '');
        log.appendChild(li); while (log.children.length > 6) log.firstElementChild.remove();
      };
      const set = (i, st) => { nodes[i].classList.remove('is-active', 'is-done', 'is-err'); if (st) nodes[i].classList.add('is-' + st); };
      const hop = async (i, wait) => { place(nodes[i], 520); await wait(560); set(i, 'active'); };
      const loopBack = (wait) => {
        const a = c(nodes[2]), b = c(nodes[1]); const low = a.y + 46;
        const mid = (a.x + b.x) / 2;
        tok.style.transition = 'none';
        tok.animate([
          { transform: `translate(${a.x}px, ${a.y}px)` },
          { transform: `translate(${a.x - 6}px, ${low - 10}px)`, offset: .3 },
          { transform: `translate(${mid}px, ${low}px)`, offset: .5 },
          { transform: `translate(${b.x + 6}px, ${low - 10}px)`, offset: .7 },
          { transform: `translate(${b.x}px, ${b.y}px)` },
        ], { duration: 900, easing: 'ease-in-out' });
        tok.style.transform = `translate(${b.x}px, ${b.y}px)`;
        return wait(950);
      };
      runner(win, async (wait) => {
        nodes.forEach((_, i) => set(i)); body.classList.remove('is-retry');
        bars.classList.remove('is-grown'); sum.textContent = ''; log.innerHTML = '';
        place(nodes[0], 0);
        addLog('event: open · text/event-stream', 'dim'); await wait(600);
        set(0, 'active'); addLog('planner → 3-step plan'); await wait(1000); set(0, 'done');
        await hop(1, wait); addLog('coder → pandas + plotly code'); await wait(1000); set(1, 'done');
        await hop(2, wait); addLog('executor → E2B sandbox running…'); await wait(1000);
        const fail = runs === 0 || Math.random() < 0.55; runs++;
        if (fail) {
          set(2, 'err'); addLog("executor × KeyError: 'region_name'", 'err'); await wait(900);
          body.classList.add('is-retry'); addLog('route → coder · retry 1/2', 'warn');
          await loopBack(wait); set(2); set(1, 'active');
          addLog('coder → patched column name', 'warn'); await wait(1000); set(1, 'done');
          await hop(2, wait); addLog('executor → E2B sandbox running…'); await wait(900);
        }
        set(2, 'done'); addLog('executor ✓ exit 0 · figure.json', 'ok');
        await hop(3, wait); addLog('presenter → chart + summary');
        bars.classList.add('is-grown'); await wait(700);
        await typeInto(sum, fullSum, wait, 24);
        set(3, 'done'); addLog('event: done', 'ok'); body.classList.remove('is-retry');
        await wait(3600);
      });
      addEventListener('resize', () => { const a = g.querySelector('.wk-node.is-active') || nodes[3]; place(a, 0); }, { passive: true });
    }

    /* ---------- Demo 2: kastu voice partner ---------- */
    function kastuDemo(win) {
      const body = win.querySelector('.wk-ks');
      const chat = body.querySelector('.wk-ks__chat');
      const card = body.querySelector('.wk-ks__card');
      const fix = card.querySelector('.wk-ks__fix');
      const why = card.querySelector('.wk-ks__why');
      const state = body.querySelector('.wk-ks__state');
      body.classList.add('wk-anim');
      const scripts = [
        { u: 'Yesterday I goes to the market with my brother.', bad: 'goes', good: 'went', why: '"Yesterday" sets the past tense, so use the past form.', a: 'Nice! What did you two buy there?' },
        { u: 'We buyed some mangoes and one big watermelon.', bad: 'buyed', good: 'bought', why: '"Buy" is irregular: buy, bought, bought.', a: 'Mango season is the best. Which one was sweeter?' },
        { u: 'My brother don\'t like mangoes, he prefer watermelon.', bad: 'don\'t', good: 'doesn\'t', why: 'He / she / it takes "doesn\'t" and "prefers".', a: 'Fair enough! Watermelon is perfect for summer.' },
      ];
      const mode = (m) => {
        body.classList.toggle('is-listening', m === 'listening'); body.classList.toggle('is-speaking', m === 'speaking');
        state.textContent = m;
      };
      const bubble = (who, cls) => {
        const p = document.createElement('p'); p.className = 'wk-bub is-new wk-bub--' + cls;
        p.innerHTML = `<span class="wk-bub__who">${who}</span><span class="wk-bub__t"></span>`;
        chat.appendChild(p); while (chat.children.length > 4) chat.firstElementChild.remove();
        return p.querySelector('.wk-bub__t');
      };
      let k = 0;
      runner(win, async (wait) => {
        if (k === 0) { chat.innerHTML = ''; }
        const s = scripts[k % scripts.length]; k++;
        card.classList.remove('is-in'); mode('listening'); await wait(500);
        const ut = bubble('You', 'user');
        await typeInto(ut, s.u, wait, 34);
        mode('thinking'); await wait(350);
        const bt = bubble('kastu', 'bot'); bt.innerHTML = '<span class="wk-typing"><i></i><i></i><i></i></span>';
        await wait(1000);
        bt.textContent = s.a; mode('speaking');
        await wait(450);
        ut.innerHTML = ut.textContent.replace(s.bad, '<mark>' + s.bad + '</mark>');
        fix.innerHTML = `<s>${s.bad}</s> <span aria-hidden="true">→</span> <b>${s.good}</b>`; why.textContent = s.why;
        card.classList.add('is-in');
        await wait(2400); mode('idle'); await wait(1600);
        if (k % scripts.length === 0) { await wait(400); }
      });
    }

    /* ---------- Demo 3: QuickQ ingest + retrieve ---------- */
    function ragDemo(win) {
      const body = win.querySelector('.wk-qq');
      const stage = body.querySelector('.wk-qq__stage');
      const docs = [...body.querySelectorAll('.wk-qq__docs li')];
      const store = body.querySelector('.wk-qq__store');
      const slots = [...body.querySelectorAll('.wk-qq__grid i')];
      const qt = body.querySelector('.wk-qq__qt'); const qFull = qt.textContent;
      const at = body.querySelector('.wk-qq__at'); const aFull = at.textContent;
      const cite = body.querySelector('.wk-qq__cite');
      const meter = body.querySelector('.wk-meter i'); const score = body.querySelector('.wk-qq__score');
      const colors = ['var(--accent-3)', 'var(--accent)', 'var(--accent-2)'];
      const rel = (el) => { const a = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { x: a.left - s.left + a.width / 2, y: a.top - s.top + a.height / 2, r: a.right - s.left }; };
      runner(win, async (wait) => {
        body.classList.remove('is-query');
        slots.forEach((s) => (s.className = ''));
        qt.textContent = ''; at.textContent = ''; cite.classList.add('is-off');
        meter.style.setProperty('--v', 0); score.textContent = '0.00';
        const order = slots.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, 18);
        await wait(500);
        for (let d = 0; d < 3; d++) {
          docs[d].classList.add('is-on');
          for (let j = 0; j < 6; j++) {
            const slot = slots[order[d * 6 + j]]; const from = rel(docs[d]); const to = rel(slot);
            const dot = document.createElement('span'); dot.className = 'wk-fly'; dot.style.background = colors[d];
            stage.appendChild(dot);
            const sx = from.r - 8, sy = from.y + (j - 2.5) * 3;
            const an = dot.animate([
              { transform: `translate(${sx}px, ${sy}px) scale(.4)`, opacity: 0 },
              { transform: `translate(${(sx + to.x) / 2}px, ${Math.min(sy, to.y) - 18}px) scale(1)`, opacity: 1, offset: .5 },
              { transform: `translate(${to.x}px, ${to.y}px) scale(.8)`, opacity: 1 },
            ], { duration: 700, easing: 'cubic-bezier(.45,0,.2,1)' });
            an.onfinish = () => { dot.remove(); slot.className = 'is-f c' + d; };
            await wait(120);
          }
          await wait(250); docs[d].classList.remove('is-on');
        }
        await wait(900);
        await typeInto(qt, qFull, wait, 30);
        await wait(250);
        body.classList.add('is-query');
        const sc = document.createElement('span'); sc.className = 'wk-qq__scan'; store.appendChild(sc);
        await wait(1800); sc.remove();
        order.slice(0, 6).sort(() => Math.random() - 0.5).slice(0, 2).concat(order.slice(6, 7))
          .forEach((i, n) => setTimeout(() => slots[i].classList.add('is-hit'), n * 180));
        await wait(800);
        await typeInto(at, aFull, wait, 16);
        cite.classList.remove('is-off'); await wait(400);
        meter.style.setProperty('--v', 0.986);
        const t0 = performance.now();
        await new Promise((res) => { const step = (t) => { const p = Math.min(1, (t - t0) / 1100); score.textContent = (0.986 * (1 - Math.pow(1 - p, 3))).toFixed(3); p < 1 ? requestAnimationFrame(step) : res(); }; requestAnimationFrame(step); });
        await wait(3800);
      });
    }

    /* ---------- Demo 4: Vidhi bilingual step-by-step ---------- */
    function vidhiDemo(win) {
      const body = win.querySelector('.wk-vd');
      const q = body.querySelector('[data-vd="q"]');
      const srch = body.querySelector('[data-vd="srch"]');
      const srcs = [...body.querySelectorAll('[data-vd-src]')];
      const steps = [...body.querySelectorAll('[data-vd-step]')];
      const disc = body.querySelector('.wk-vd__disc');
      const btns = [...win.querySelectorAll('.wk-lang button')];
      const T = {
        en: {
          q: q.textContent, srch: 'retrieved',
          src: srcs.map((s) => s.textContent),
          steps: steps.map((s) => s.lastElementChild.textContent),
        },
        hi: {
          q: 'मकान मालिक मेरा सिक्योरिटी डिपॉज़िट वापस नहीं कर रहा। मैं क्या करूँ?', srch: 'स्रोत',
          src: ['रेंट एग्रीमेंट की शर्तें', 'मॉडल किरायेदारी अधिनियम, 2021', 'राज्य का किराया क़ानून'],
          steps: [
            'अपना रेंट एग्रीमेंट देखें: डिपॉज़िट की रकम, नोटिस अवधि और किन कटौतियों की अनुमति है।',
            'तय तारीख़ तक रिफ़ंड माँगते हुए लिखित अनुरोध (ईमेल या पत्र) भेजें, और उसका सबूत रखें।',
            'फिर भी रिफ़ंड न मिले? लीगल नोटिस भेजें, फिर अपने राज्य की रेंट अथॉरिटी या सिविल कोर्ट जाएँ।',
          ],
        },
      };
      let lang = 'en', auto = true;
      const fill = (l) => {
        const d = T[l]; body.setAttribute('lang', l === 'hi' ? 'hi' : 'en');
        q.textContent = d.q; srch.textContent = d.srch;
        srcs.forEach((s, i) => (s.textContent = d.src[i]));
        steps.forEach((s, i) => (s.lastElementChild.textContent = d.steps[i]));
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
      };
      const show = (els, onOff) => els.forEach((e) => e.classList.toggle('wk-off', !onOff));
      const ctl = runner(win, async (wait) => {
        fill(lang);
        show(srcs, false); show(steps, false); show([disc, srch], false);
        steps.forEach((s) => s.classList.remove('is-cur'));
        await typeInto(q, T[lang].q, wait, lang === 'hi' ? 34 : 26);
        await wait(300); show([srch], true);
        for (const s of srcs) { await wait(320); s.classList.remove('wk-off'); }
        await wait(500);
        for (const s of steps) { steps.forEach((x) => x.classList.remove('is-cur')); s.classList.add('is-cur'); s.classList.remove('wk-off'); await wait(1100); }
        steps.forEach((x) => x.classList.remove('is-cur'));
        disc.classList.remove('wk-off');
        await wait(4200);
        if (auto) lang = lang === 'en' ? 'hi' : 'en';
      });
      btns.forEach((b) => b.addEventListener('click', () => {
        lang = b.dataset.lang; auto = false;
        if (reduced) fill(lang); else { fill(lang); ctl.restart(); }
      }));
    }

    /* ---------- Demo 5: Credit risk pipeline + SHAP + gauge ---------- */
    function creditDemo(win) {
      const body = win.querySelector('.wk-cr');
      const stages = [...body.querySelectorAll('.wk-cr__pipe li')];
      const status = body.querySelector('.wk-cr__status');
      const rows = [...body.querySelectorAll('.wk-shap li')];
      const gauge = body.querySelector('.wk-cr__gauge');
      const riskEl = body.querySelector('[data-cr-risk]'); const bandEl = body.querySelector('[data-cr-band]');
      const ltiEl = body.querySelector('[data-cr-lti]'); const input = body.querySelector('[data-cr-input]');
      const MAX = 1.45, BASE = -0.8;
      const drawRow = (li, v) => {
        const w = Math.min(50, (Math.abs(v) / MAX) * 50); const pos = v >= 0;
        const bar = li.querySelector('.wk-shap__bar'); const val = li.querySelector('.wk-shap__v');
        bar.className = 'wk-shap__bar ' + (pos ? 'is-pos' : 'is-neg');
        bar.style.left = (pos ? 50 : 50 - w) + '%'; bar.style.width = w + '%';
        val.className = 'wk-shap__v ' + (pos ? 'is-pos' : 'is-neg');
        val.textContent = (pos ? '+' : '−') + Math.abs(v).toFixed(2);
      };
      const update = () => {
        const lti = parseFloat(input.value); ltiEl.textContent = lti.toFixed(2);
        const vLti = (lti - 0.4) * 1.8;
        let s = BASE;
        rows.forEach((li) => { const v = li.dataset.f === 'loan_to_income' ? vLti : parseFloat(li.dataset.v); s += v; if (li.dataset.f === 'loan_to_income') drawRow(li, v); });
        const r = Math.round(100 / (1 + Math.exp(-s)));
        const band = r < 25 ? 'low' : r < 45 ? 'medium' : 'high';
        gauge.style.setProperty('--r', r); gauge.dataset.band = band;
        riskEl.textContent = r + '%'; bandEl.textContent = band;
      };
      input.addEventListener('input', update); update();
      // grow SHAP bars on first view
      if (!reduced) {
        const bars = rows.map((li) => li.querySelector('.wk-shap__bar'));
        const saved = bars.map((b) => [b.style.left, b.style.width]);
        bars.forEach((b) => { b.style.transition = 'none'; b.style.width = '0%'; b.style.left = '50%'; });
        Site.onVisible(win, () => {
          bars.forEach((b, i) => { b.style.transition = ''; setTimeout(() => { b.style.left = saved[i][0]; b.style.width = saved[i][1]; }, 200 + i * 110); });
          setTimeout(update, 900);
        });
      }
      const msgs = ['loading CIBIL-style bureau data', 'encoding + feature engineering', 'LogReg · XGBoost · LightGBM', '5-fold CV · comparing models', 'registering best model'];
      runner(win, async (wait) => {
        stages.forEach((s) => s.classList.remove('is-run', 'is-done'));
        status.className = 'wk-cr__status'; status.textContent = 'checking stage hashes…';
        await wait(900);
        for (let i = 0; i < stages.length; i++) {
          stages[i].classList.add('is-run'); status.textContent = `[${i + 1}/5] ${msgs[i]}`;
          await wait(i === 2 || i === 3 ? 1300 : 900);
          stages[i].classList.remove('is-run'); stages[i].classList.add('is-done');
        }
        status.className = 'wk-cr__status is-ok'; status.textContent = '✓ best model promoted to registry';
        await wait(4200);
      });
    }

    const demos = { agent: agentDemo, kastu: kastuDemo, rag: ragDemo, vidhi: vidhiDemo, credit: creditDemo };
    root.querySelectorAll('[data-demo]').forEach((w) => { const f = demos[w.dataset.demo]; if (f) try { f(w); } catch (e) { console.error(e); } });

    /* ---------- Filters with FLIP ---------- */
    const items = [...root.querySelectorAll('[data-tags]')];
    const buttons = [...root.querySelectorAll('.wk-filter')];
    const countEl = root.querySelector('[data-wk-count]');
    const countLabel = root.querySelector('[data-wk-count-label]');
    const moreHead = root.querySelector('[data-wk-more]');
    const has = (el, f) => f === 'all' || el.dataset.tags.split(/\s+/).includes(f);
    buttons.forEach((b) => { const n = b.querySelector('.wk-filter__n'); if (n) n.textContent = items.filter((el) => has(el, b.dataset.filter)).length; });
    let current = 'all', job = 0;

    async function apply(f) {
      const my = ++job;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
      const match = items.filter((el) => has(el, f));
      countEl.textContent = match.length;
      countLabel.textContent = `of ${items.length} projects` + (f === 'all' ? '' : ` · ${buttons.find((b) => b.dataset.filter === f).firstChild.textContent.trim()}`);
      if (!reduced) { countEl.classList.remove('is-bump'); void countEl.offsetWidth; countEl.classList.add('is-bump'); }
      items.forEach((el) => { el.getAnimations().forEach((a) => a.cancel()); el.classList.add('is-in'); });
      const visibleNow = items.filter((el) => !el.classList.contains('wk-is-hidden'));
      const leaving = visibleNow.filter((el) => !match.includes(el));
      const entering = match.filter((el) => el.classList.contains('wk-is-hidden'));
      const staying = visibleNow.filter((el) => match.includes(el));
      const finish = () => {
        items.forEach((el) => el.classList.toggle('wk-is-hidden', !match.includes(el)));
        const anyMini = match.some((el) => el.classList.contains('wk-mini'));
        moreHead.classList.toggle('wk-is-hidden', !anyMini);
      };
      if (reduced || !Element.prototype.animate) { finish(); return; }
      if (leaving.length) {
        await Promise.all(leaving.map((el) => el.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {})));
        if (my !== job) return;
      }
      const first = new Map(staying.map((el) => [el, el.getBoundingClientRect()]));
      finish();
      leaving.forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
      staying.forEach((el) => {
        const a = first.get(el), b = el.getBoundingClientRect();
        const dx = a.left - b.left, dy = a.top - b.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' });
      });
      entering.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(16px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 80 + i * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    }
    buttons.forEach((b) => b.addEventListener('click', () => { if (b.dataset.filter !== current) { current = b.dataset.filter; apply(current); const bar = b.parentElement; if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: b.offsetLeft - bar.clientWidth / 2 + b.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' }); } }));

    /* ---------- Tilt on compact cards ---------- */
    if (!reduced && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      root.querySelectorAll('.wk-mini').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          card.classList.add('is-tilt');
          card.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg'); card.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg');
        });
        card.addEventListener('pointerleave', () => { card.classList.remove('is-tilt'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
