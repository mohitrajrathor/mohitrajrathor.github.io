/* Experience section: voice pipeline anatomy (packets, details, failure sim) + timeline progress. */
(function () {
  function init() {
    const section = document.getElementById('experience');
    if (!section) return;
    const Site = window.Site || { reduced: false, whileVisible: (el, fn) => fn(true), onVisible: (el, fn) => fn(el) };
    const reduced = Site.reduced;

    /* ---------------- Detail selection ---------------- */
    const anatomy = section.querySelector('.xp-anatomy');
    const nodes = [...section.querySelectorAll('.xp-node[data-node]')];
    const details = [...section.querySelectorAll('.xp-detail[data-detail]')];
    const segs = [...section.querySelectorAll('.xp-budget__seg[data-seg]')];
    let current = null;
    function select(key) {
      if (!key || key === current) return;
      current = key;
      nodes.forEach((n) => { const on = n.dataset.node === key; n.classList.toggle('is-active', on); n.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      details.forEach((d) => d.classList.toggle('is-active', d.dataset.detail === key));
      segs.forEach((s) => s.classList.toggle('is-active', s.dataset.seg === key));
    }
    nodes.forEach((n) => {
      n.addEventListener('click', () => select(n.dataset.node));
      n.addEventListener('focus', () => select(n.dataset.node));
      n.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') select(n.dataset.node); });
    });
    segs.forEach((s) => s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') select(s.dataset.seg); }));
    select('turn');

    const budget = section.querySelector('.xp-budget');
    if (budget) { if (reduced) budget.classList.add('is-in'); else Site.onVisible(budget, (el) => el.classList.add('is-in'), { threshold: 0.4 }); }

    /* ---------------- Geometry ---------------- */
    const diagram = section.querySelector('[data-xp-diagram]');
    const wires = section.querySelector('[data-xp-wires]');
    const layer = section.querySelector('[data-xp-packets]');
    const pipeNodes = [...section.querySelectorAll('.xp-pipe .xp-node')];
    const stages = [...section.querySelectorAll('.xp-pipe .xp-stage')];
    const sideNode = (k) => section.querySelector('.xp-node[data-node="' + k + '"]');
    const fo = sideNode('fo'), cb = sideNode('cb'), mx = sideNode('mx');
    const pipe = section.querySelector('.xp-pipe');
    const side = section.querySelector('.xp-side');
    let G = null;

    function rel(el) {
      const d = diagram.getBoundingClientRect(), r = el.getBoundingClientRect();
      const o = { l: r.left - d.left, t: r.top - d.top, w: r.width, h: r.height };
      o.r = o.l + o.w; o.b = o.t + o.h; o.cx = o.l + o.w / 2; o.cy = o.t + o.h / 2;
      return o;
    }
    function measure() {
      const d = diagram.getBoundingClientRect();
      const n = pipeNodes.map(rel);
      const vertical = n[1].t > n[0].b - 1;
      const p = rel(pipe), s = rel(side);
      G = { w: d.width, h: d.height, n, vertical, pipe: p, side: s, fo: rel(fo), cb: rel(cb), mx: rel(mx) };
      G.laneY = (p.b + s.t) / 2;
      G.laneX = p.r + (diagram.getBoundingClientRect().right - d.left - p.r) / 2;
      G.laneX = Math.min(G.laneX, d.width - 8);
      drawWires();
    }
    const pts = (arr) => arr.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ');
    function detourPaths() {
      const a = G.n[1], s = G.n[2], t = G.n[3];
      if (G.vertical) {
        return { one: [[a.r, a.cy], [G.laneX, a.cy], [G.laneX, t.cy], [t.r, t.cy]] };
      }
      return {
        in: [[a.cx, a.b], [a.cx, G.laneY], [s.cx, G.laneY], [s.cx, G.fo.t]],
        out: [[s.cx, G.fo.t], [s.cx, G.laneY], [t.cx, G.laneY], [t.cx, t.b]],
      };
    }
    function drawWires() {
      wires.setAttribute('viewBox', '0 0 ' + G.w.toFixed(1) + ' ' + G.h.toFixed(1));
      let html = '';
      const dp = detourPaths();
      if (G.vertical) {
        html += '<polyline class="xp-wire xp-wire--detour" points="' + pts(dp.one) + '"/>';
      } else {
        const a = G.n[1], s = G.n[2], t = G.n[3];
        html += '<polyline class="xp-wire xp-wire--detour" points="' + pts([[a.cx, a.b], [a.cx, G.laneY], [t.cx, G.laneY], [t.cx, t.b]]) + '"/>';
        html += '<polyline class="xp-wire xp-wire--detour" points="' + pts([[s.cx, G.laneY], [s.cx, G.fo.t]]) + '"/>';
        [[4, G.cb], [5, G.cb], [6, G.mx]].forEach(([i, box]) => {
          const nn = G.n[i];
          html += '<polyline class="xp-wire xp-wire--tap" points="' + pts([[nn.cx, nn.b], [nn.cx, box.t]]) + '"/>';
        });
      }
      wires.innerHTML = html;
    }
    measure();
    if ('ResizeObserver' in window) new ResizeObserver(() => measure()).observe(diagram);
    else addEventListener('resize', measure);

    /* ---------------- Failure simulation ---------------- */
    const simBtn = section.querySelector('[data-xp-sim]');
    const simLabel = section.querySelector('[data-xp-sim-label]');
    const log = section.querySelector('[data-xp-log]');
    const foState = section.querySelector('[data-xp-fo-state]');
    const cbState = section.querySelector('[data-xp-cb]');
    const chain = [...section.querySelectorAll('.xp-fo-chain span')];
    let failing = false, timers = [];
    function addLog(k, msg, tone) {
      const p = document.createElement('p');
      p.className = 'xp-log__line' + (tone ? ' xp-log__line--' + tone : '');
      const kk = document.createElement('span'); kk.className = 'xp-log__k'; kk.textContent = k;
      p.appendChild(kk); p.appendChild(document.createTextNode(msg));
      log.appendChild(p);
      while (log.children.length > 7) log.removeChild(log.firstChild);
    }
    const later = (ms, fn) => timers.push(setTimeout(fn, reduced ? 0 : ms));
    function setFailing(on) {
      failing = on;
      timers.forEach(clearTimeout); timers = [];
      simBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      simLabel.textContent = on ? 'Restore primary STT' : 'Simulate STT failure';
      anatomy.classList.toggle('is-failing', on);
      stages[1].classList.toggle('xp-stage--down', on);
      stages[2].classList.toggle('xp-stage--down', on);
      chain.forEach((c) => c.classList.remove('is-on'));
      if (on) {
        select('fo');
        foState.textContent = 'active';
        cbState.textContent = 'open';
        addLog('stt.err', 'primary stream dropped, classified transient, call kept alive', 'bad');
        later(500, () => { chain[0].classList.add('is-on'); addLog('failover', 'buffering last ~3 s of caller audio', 'warn'); });
        later(1300, () => { chain[1].classList.add('is-on'); addLog('failover', 'jittered reconnect to primary...', 'warn'); });
        later(2200, () => { chain[2].classList.add('is-on'); addLog('failover', 'cold-standby provider online', 'warn'); });
        later(3000, () => { chain[3].classList.add('is-on'); addLog('failover', 'replaying buffer, no words lost', 'ok'); });
        later(3800, () => addLog('watchdog', 'armed: escalates after 2 no-transcript turns', ''));
        later(4500, () => addLog('call', 'still live on standby route', 'ok'));
      } else {
        foState.textContent = 'standby';
        cbState.textContent = 'closed';
        addLog('stt.ok', 'primary reconnected, standby released', 'ok');
        addLog('route', 'primary STT, all providers healthy', '');
      }
    }
    if (simBtn) {
      simBtn.hidden = false;
      simBtn.addEventListener('click', () => { setFailing(!failing); if (!failing) select('stt'); });
    }

    /* ---------------- Packets ---------------- */
    if (reduced || !layer) return initTimeline();
    const DWELL = [140, 260, 520, 200, 650, 420, 0];
    const SPEED = 130; // px per second
    const MAX = 14;
    let packets = [], running = false, last = 0, spawnAcc = 600;

    const segType = (i) => (i <= 1 ? 'audio' : i <= 4 ? 'text' : 'synth');
    function plen(path) { let L = 0; for (let i = 1; i < path.length; i++) L += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); return L; }
    function at(path, d) {
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1], b = path[i], s = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (d <= s || i === path.length - 1) { const k = s ? Math.min(1, d / s) : 1; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
        d -= s;
      }
      return path[path.length - 1];
    }
    function bump(el) {
      const ico = el && el.querySelector('.xp-node__ico');
      if (ico && ico.animate) ico.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.16) rotate(-4deg)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    }
    function setType(p, t) { p.el.className = 'xp-pkt xp-pkt--' + t; }
    function place(p, xy) { p.el.style.transform = 'translate(' + xy[0].toFixed(1) + 'px,' + xy[1].toFixed(1) + 'px)'; }
    function startTravel(p, path, type, then) {
      p.mode = 'travel'; p.path = path; p.len = plen(path); p.d = 0; p.then = then;
      p.dur = Math.max(260, (p.len / SPEED) * 1000); p.t = 0;
      setType(p, type); p.el.style.visibility = 'visible';
      void p.el.offsetWidth; p.el.classList.add('is-pop');
      place(p, path[0]);
    }
    function arrive(p, targetEl) {
      const path = p.path, a = path[path.length - 2], b = path[path.length - 1];
      const horiz = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]);
      p.el.style.setProperty('--sx', horiz ? '.5' : '1.5');
      p.el.style.setProperty('--sy', horiz ? '1.5' : '.5');
      p.el.classList.remove('is-pop'); void p.el.offsetWidth; p.el.classList.add('is-squish');
      bump(targetEl);
    }
    function nextFrom(p) {
      const i = p.stage;
      if (i >= G.n.length - 1) { p.dead = true; return; }
      if (failing && i === 1) {
        const dp = detourPaths();
        if (G.vertical) startTravel(p, dp.one, 'buf', () => { arrive(p, pipeNodes[3]); dwell(p, 3); });
        else startTravel(p, dp.in, 'audio', () => {
          arrive(p, fo); p.mode = 'dwell'; p.t = 0; p.dur = 700;
          p.after = () => startTravel(p, detourPaths().out, 'buf', () => { arrive(p, pipeNodes[3]); dwell(p, 3); });
        });
        return;
      }
      const a = G.n[i], b = G.n[i + 1];
      const path = G.vertical ? [[a.cx, a.b], [b.cx, b.t]] : [[a.r, a.cy], [b.l, b.cy]];
      startTravel(p, path, segType(i), () => { arrive(p, pipeNodes[i + 1]); dwell(p, i + 1); });
    }
    function dwell(p, i) { p.stage = i; p.mode = 'dwell'; p.t = 0; p.dur = DWELL[i] + 260; p.after = () => nextFrom(p); }
    function spawn() {
      const el = document.createElement('span'); el.appendChild(document.createElement('i'));
      el.style.visibility = 'hidden'; layer.appendChild(el);
      const p = { el, stage: 0 };
      dwell(p, 0); p.dur = DWELL[0];
      packets.push(p);
    }
    function frame(now) {
      if (!running) return;
      const dt = Math.min(60, now - (last || now)); last = now;
      spawnAcc += dt;
      if (spawnAcc > 720 && packets.length < MAX) { spawnAcc = 0; spawn(); }
      for (const p of packets) {
        p.t += dt;
        if (p.mode === 'travel') {
          const k = Math.min(1, p.t / p.dur);
          place(p, at(p.path, p.len * k));
          if (k >= 1) p.then();
        } else if (p.t >= p.dur) {
          p.el.style.visibility = 'hidden'; p.el.classList.remove('is-squish');
          p.after();
        }
      }
      packets = packets.filter((p) => { if (p.dead) p.el.remove(); return !p.dead; });
      requestAnimationFrame(frame);
    }
    Site.whileVisible(diagram, (v) => {
      if (v && !running) { running = true; last = 0; measure(); requestAnimationFrame(frame); }
      else if (!v) running = false;
    });

    initTimeline();

    /* ---------------- Timeline progress ---------------- */
    function initTimeline() {
      const tl = section.querySelector('[data-xp-tl]');
      if (!tl) return;
      const entries = [...tl.querySelectorAll('.xp-entry')];
      if (reduced) { tl.style.setProperty('--xp-p', 1); entries.forEach((e) => e.classList.add('is-lit')); return; }
      let ticking = false;
      const update = () => {
        ticking = false;
        const r = tl.getBoundingClientRect(), line = innerHeight * 0.62;
        const p = Math.max(0, Math.min(1, (line - r.top) / r.height));
        tl.style.setProperty('--xp-p', p.toFixed(4));
        entries.forEach((e) => { const dot = e.querySelector('.xp-entry__dot'); e.classList.toggle('is-lit', dot.getBoundingClientRect().top < line); });
      };
      addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      addEventListener('resize', update);
      update();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
