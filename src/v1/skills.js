/* Skills constellation + proof mapping, and Lab mini-demos. */
(function () {
  const Site = window.Site || { reduced: false, whileVisible: (el, fn) => fn(true), sleep: (ms) => new Promise((r) => setTimeout(r, ms)) };
  const reduced = Site.reduced;

  /* ================= Proof mapping (derived from CONTENT.md) ================= */
  const GH = 'https://github.com/mohitrajrathor/';
  const P = {
    dubcall: { name: 'DubCall', kind: 'Experience', href: '#experience' },
    datavibe: { name: 'Analytics Agent', kind: 'Project', href: GH + 'datavibe-analytics-agent' },
    kastu: { name: 'kastu', kind: 'Live project', href: 'https://kastu.vercel.app' },
    quickques: { name: 'QuickQ', kind: 'Live project', href: 'https://quickq.vercel.app' },
    vidhi: { name: 'Vidhi AI', kind: 'Project', href: GH + 'vidhi_ai' },
    credit: { name: 'Credit Risk MLOps', kind: 'Project', href: GH + 'credit_risk_mlops_pipeline' },
    autollm: { name: 'AutoLLM-Agent', kind: 'Project', href: GH + 'AutoLLM-Agent' },
    agriai: { name: 'AgriAI', kind: 'Team lead' },
    rossmann: { name: 'Rossmann Retail Analytics', kind: 'Capstone', href: GH + 'rossmann_data_analytics' },
    insurance: { name: 'Insurance Premium Forecasting', kind: 'Project', href: GH + 'insurance_premium_forcasting' },
    parkly: { name: 'Parkly', kind: 'Project', href: GH + 'parking_app_v2' },
    homeease: { name: 'HomeEase', kind: 'Project', href: GH + 'HomeEase' },
    kaggle: { name: 'Kaggle deep learning', kind: 'Kaggle' },
    mlops: { name: 'MLOps coursework', kind: 'IIT Madras' },
    course: { name: 'IIT Madras coursework', kind: 'Coursework' },
    hackerrank: { name: 'HackerRank SQL (Advanced)', kind: 'Certificate', href: 'https://www.hackerrank.com/certificates/dc400b4496e0' },
    srioni: { name: 'Srioni', kind: 'In the lab', href: '#lab' },
    agents: { name: 'Agent skill stack', kind: 'In the lab', href: '#lab' },
    learning: { name: 'Learning now', kind: 'In the lab', href: '#lab' },
  };
  const M = {
    'LangGraph': [['datavibe', '4-node Planner, Coder, Executor, Presenter graph that self-heals on errors'], ['agriai', 'RAG advisor with multilingual voice input']],
    'LangChain': [['vidhi', 'LangChain agents on AWS Bedrock'], ['datavibe', 'Persistent multi-turn memory via langchain_postgres']],
    'RAG': [['quickques', 'Agentic RAG with cited answers: 0.986 faithfulness, 0.938 context recall'], ['vidhi', 'Retrieves statutes and explains them in plain Hindi and English'], ['agriai', 'ChromaDB + bge-base-en-v1.5 crop advisor']],
    'Agents & tool calling': [['datavibe', 'Agents write and run Python in an E2B sandbox'], ['autollm', 'Executes plain-English tasks inside CI pipelines'], ['dubcall', 'Spoken reply embedded in the transition tool call: one fewer LLM round trip']],
    'Guardrails': [['quickques', 'toxic-bert, Llama Prompt Guard 2 and canary-token prompt-leak detection']],
    'RAGAS': [['quickques', 'Replaced a fake word-overlap evaluator with real RAGAS: faithfulness 0.986, context recall 0.938']],
    'HF Transformers': [['quickques', 'Local bge-small embeddings, toxic-bert and Prompt Guard 2, FlashRank reranker'], ['kaggle', 'Whisper-medium multilingual speech recognition']],
    'Pipecat': [['dubcall', 'Upgraded the vendored framework v1.2.0 to v1.15.0 with a patch registry']],
    'Streaming STT/TTS': [['dubcall', 'Sarvam STT moved to real-time streaming, ~1 s faster transcripts'], ['kastu', 'Groq Whisper STT, streamed reply, Orpheus TTS spoken sentence by sentence (-30% latency)']],
    'Turn detection': [['dubcall', 'Smart Turn v3 ONNX: ~70 ms p50, tolerates 1.2 s mid-sentence pauses']],
    'VAD': [['dubcall', 'VAD presets per transport (phone vs web)'], ['kastu', 'In-browser Silero VAD for hands-free turns, mic paused while the agent speaks']],
    'Barge-in': [['dubcall', 'Ignores backchannels like "haan", stops on a 0.8 s interruption'], ['kastu', 'Interrupt the agent while it speaks']],
    'WebRTC': [['dubcall', 'TURN relay fix, AEC3 echo cancellation, socket-scoped peer connections']],
    'Telephony': [['dubcall', 'PSTN via Vonage and Asterisk ARI; closed an ARI SSRF']],
    'Sarvam': [['dubcall', 'Streaming STT with Hinglish code-mix mode']],
    'Deepgram': [['dubcall', 'Part of the production speech provider stack']],
    'ElevenLabs': [['dubcall', 'Part of the production speech provider stack']],
    'Groq': [['kastu', 'Whisper, Qwen3, GPT-OSS-120B and Orpheus behind a rate-limit-aware API key pool'], ['quickques', 'gpt-oss-120b -> gpt-oss-20b fallback with a circuit breaker'], ['agriai', 'RAG advisor LLM'], ['srioni', 'Whisper transcription']],
    'Silero VAD': [['kastu', 'Silero VAD v5 on onnxruntime-web (WebAssembly), self-hosted assets']],
    'Python': [['dubcall', 'Python 3.12 async voice services'], ['datavibe', 'LangGraph agent backend'], ['credit', 'End-to-end ML pipeline']],
    'FastAPI': [['dubcall', 'Voice platform API'], ['datavibe', 'SSE status streaming'], ['kastu', 'WebSocket voice sessions'], ['quickques', 'Multi-tenant API keys'], ['credit', '/predict and /explain endpoints']],
    'WebSockets': [['kastu', 'Custom voice protocol: audio + utterance_end in, transcript, text, audio, corrections and metrics out']],
    'SSE': [['datavibe', 'Live status streaming while the agent works'], ['quickques', 'Streams tokens, sources and agent steps']],
    'SQLAlchemy': [['dubcall', 'Async SQLAlchemy on PostgreSQL'], ['datavibe', 'SQLAlchemy 2.0 async + Alembic']],
    'PostgreSQL': [['dubcall', 'Platform database'], ['datavibe', '8-table schema'], ['quickques', 'pgvector HNSW plus full-text search in one database']],
    'pgvector': [['quickques', 'HNSW cosine index fused with Postgres full-text via RRF']],
    'Redis': [['dubcall', 'Redis + ARQ background jobs'], ['quickques', 'Sliding-window rate limits (30 of 60 burst requests throttled in prod) and Celery ingestion'], ['parkly', 'Celery + Redis']],
    'Celery': [['quickques', 'Async document ingestion'], ['parkly', 'Scheduled email reports']],
    'ARQ': [['dubcall', 'Async job queue on Redis']],
    'Flask': [['parkly', 'REST + Swagger, JWT, live slot booking'], ['homeease', 'Three-role marketplace with Jinja2']],
    'Java': [['course', 'Java course at IIT Madras']],
    'Rust': [['srioni', 'Push-to-talk voice daemon for Linux (Wayland)']],
    'PyTorch': [['kaggle', 'ResNet50 + EfficientNet-B0 ensemble; U-Net depth estimation'], ['learning', 'Going deeper right now']],
    'scikit-learn': [['credit', 'Logistic Regression benchmark with 5-fold CV'], ['agriai', 'Random Forest crop recommendation'], ['rossmann', 'K-Means (K=3) store segmentation']],
    'XGBoost': [['credit', 'Benchmarked against LightGBM and Logistic Regression'], ['agriai', 'Yield prediction'], ['insurance', 'Tuned XGBoost vs linear baseline']],
    'LightGBM': [['credit', '5-fold CV benchmark'], ['agriai', 'Fertilizer suggestion, tuned with Optuna']],
    'SHAP': [['credit', 'Per-feature SHAP explanations on /explain']],
    'Optuna': [['agriai', 'Tuned the LightGBM fertilizer model']],
    'Plotly': [['datavibe', 'Interactive charts generated by the agent']],
    'SQL': [['hackerrank', 'Advanced certification']],
    'PySpark': [['learning', 'Currently exploring']],
    'Bedrock': [['vidhi', 'LangChain agents on Bedrock']],
    'Firestore': [['kastu', 'Daily usage rollups with atomic increments, sized for the free tier']],
    'Vercel': [['kastu', 'SPA hosting with strict CSP and cached model assets'], ['quickques', 'Vue frontend, Lighthouse 99/100/100 desktop']],
    'Cloud Run': [['kastu', 'Live backend, keyless deploys via Workload Identity Federation'], ['quickques', 'Live API with migration jobs; 155.9 req/s, 0 errors under load'], ['datavibe', 'With Cloud SQL, GCS and Cloud Build CI/CD'], ['quickques', 'Dockerized deployment'], ['credit', 'Model API deployment']],
    'Cloud SQL': [['quickques', 'Postgres 16 + pgvector in production'], ['datavibe', 'Managed PostgreSQL']],
    'GCS': [['datavibe', 'Uploaded files'], ['mlops', 'DVC remote for reproducible pipelines']],
    'Vertex AI': [['mlops', 'Feast feature store on Vertex AI']],
    'Pub/Sub': [['mlops', 'GCS to Cloud Functions to Pub/Sub to VM subscribers']],
    'Docker': [['dubcall', 'Containerized voice stack'], ['quickques', 'On GCP Cloud Run'], ['kastu', 'Cloud Run image with a Docker smoke test in CI'], ['credit', 'On GCP Cloud Run'], ['parkly', 'Docker Compose']],
    'Kubernetes': [['mlops', 'IIT Madras MLOps coursework']],
    'GitHub Actions': [['kastu', 'Lint, type-check, 120 tests and Docker smoke test on every PR'], ['quickques', '244 tests with pgvector + Redis service containers, keyless deploys'], ['dubcall', 'mypy ratchet in CI'], ['credit', 'CI/CD to Cloud Run'], ['vidhi', 'CI/CD'], ['mlops', 'Workload Identity Federation']],
    'MLflow': [['credit', 'Best model promoted via MLflow'], ['mlops', 'Model registry']],
    'DVC': [['credit', 'One-command reproduction: ingest, transform, train, evaluate'], ['mlops', 'DVC + GCS pipelines']],
    'Feast': [['mlops', 'Feature store on Vertex AI']],
    'Sentry': [['dubcall', 'PII-scrubbed error reporting']],
    'mypy': [['dubcall', 'Ratchet against a 1,754-error baseline across 195 files'], ['kastu', 'Typed backend']],
    'React': [['kastu', 'React 19 voice session UI, lazy-loaded chunks'], ['vidhi', 'React + TypeScript UI'], ['dubcall', 'React 19 front end'], ['srioni', 'Local dashboard']],
    'Next.js': [['dubcall', 'Marketing landing page with Next.js 15']],
    'Vue 3': [['datavibe', 'Chat and chart UI'], ['quickques', 'Dashboard'], ['parkly', 'Vue.js front end']],
    'TypeScript': [['dubcall', 'Next.js 15 + React 19'], ['kastu', 'Vite 8 + React 19, 47 Vitest tests'], ['vidhi', 'React + TypeScript']],
    'Tailwind CSS': [['dubcall', 'Landing page'], ['kastu', 'Tailwind v4']],
    'TDD': [['agents', 'smart-coder skill: strict TDD, security-first'], ['kastu', '120 tests: 73 pytest + 47 Vitest']],
    'Type-checking ratchets': [['dubcall', 'mypy ratchet against a 1,754-error baseline']],
    'Observability': [['dubcall', 'p50/p95 per-stage latency, turn-quality counters, Prometheus-ready facade'], ['quickques', 'Prometheus metrics, request-ID logs, admin p50/p95 and fallback-rate dashboard']],
    'Fault injection': [['dubcall', 'Chaos relay for STT fault injection']],
    'Security hardening': [['dubcall', 'Closed an SSRF, API-key exfiltration and unauthenticated webhooks; PII-scrubbed Sentry'], ['quickques', 'SSRF-safe ingestion, hashed API keys, audited admin bootstrap; 33 of 47 findings fixed']],
  };
  const QUICK = ['Pipecat', 'pgvector', 'LangGraph', 'MLflow'];

  const section = document.getElementById('skills');
  if (section) initSkills(section);
  const lab = document.getElementById('lab');
  if (lab) initLab(lab);

  function initSkills(sec) {
    const proof = sec.querySelector('.sk-proof');
    const board = sec.querySelector('.sk-board');
    const groups = sec.querySelector('.sk-groups');
    const title = proof.querySelector('.sk-proof__title');
    const body = proof.querySelector('.sk-proof__body');
    const quick = proof.querySelector('.sk-proof__quick');
    const chips = new Map();
    let active = null;

    /* Upgrade mapped chips into toggle buttons */
    sec.querySelectorAll('.sk-chips .chip[data-skill]').forEach((span) => {
      const key = span.dataset.skill;
      if (!M[key]) return;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip sk-chip'; b.dataset.skill = key;
      b.innerHTML = span.innerHTML;
      b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-controls', 'sk-proof');
      b.title = 'Where ' + key + ' was proven';
      span.replaceWith(b); chips.set(key, b);
      b.addEventListener('click', () => select(active === key ? null : key));
    });
    proof.hidden = false;
    QUICK.forEach((k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip chip--accent'; b.textContent = k;
      b.addEventListener('click', () => select(k, true));
      quick.appendChild(b);
    });

    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const mq = window.matchMedia('(max-width: 899px)');

    function place(key) {
      if (mq.matches && key && chips.get(key)) {
        const card = chips.get(key).closest('.sk-group');
        if (card.nextElementSibling !== proof) card.after(proof);
      } else if (proof.parentElement !== board) board.appendChild(proof);
    }
    mq.addEventListener && mq.addEventListener('change', () => place(active));

    function select(key, scroll) {
      chips.forEach((b, k) => b.setAttribute('aria-pressed', String(k === key)));
      active = key;
      const card = key && chips.get(key) ? chips.get(key).closest('.sk-group') : null;
      proof.style.setProperty('--sk-c', card ? getComputedStyle(card).getPropertyValue('--sk-c') : 'var(--accent-2)');
      if (!key) {
        title.textContent = 'Pick a skill';
        body.innerHTML = '<p class="muted">Skills marked with a dot link to real work. Try one of these:</p>';
        quick.hidden = false; place(null); constellation && constellation.setSelected(null); return;
      }
      quick.hidden = true;
      title.textContent = key;
      const rows = M[key].map(([pk, note], i) => {
        const p = P[pk]; const ext = p.href && p.href.startsWith('http');
        const name = p.href
          ? `<a href="${p.href}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(p.name)}${ext ? '<svg aria-hidden="true"><use href="#i-arrow-ur"/></svg><span class="visually-hidden"> (opens in new tab)</span>' : ''}</a>`
          : esc(p.name);
        return `<li class="sk-proof__item" style="--i:${i}"><div class="sk-proof__row"><span class="sk-proof__name">${name}</span><span class="sk-proof__kind">${esc(p.kind)}</span></div><p class="sk-proof__note">${esc(note)}</p></li>`;
      }).join('');
      body.innerHTML = `<p class="muted">Proven in ${M[key].length} place${M[key].length > 1 ? 's' : ''}:</p><ul class="sk-proof__list">${rows}</ul>`;
      place(key);
      constellation && constellation.setSelected(key);
      if (scroll) {
        const r = proof.getBoundingClientRect();
        if (r.top < 70 || r.bottom > innerHeight) proof.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
      }
    }

    /* Constellation (desktop decoration) */
    const wrap = sec.querySelector('.sk-constellation');
    let constellation = null;
    if (wrap && wrap.querySelector('canvas').getContext) constellation = makeConstellation(wrap, sec, (k) => select(k, true));

    /* Hovering a card lights up its hub */
    sec.querySelectorAll('.sk-group').forEach((card) => {
      const g = card.dataset.group;
      const on = () => { card.classList.add('is-hot'); constellation && constellation.setHover(g); };
      const off = () => { card.classList.remove('is-hot'); constellation && constellation.setHover(null); };
      card.addEventListener('pointerenter', on); card.addEventListener('pointerleave', off);
      card.addEventListener('focusin', on); card.addEventListener('focusout', off);
    });
  }

  /* ================= Constellation ================= */
  function makeConstellation(wrap, sec, onPick) {
    const canvas = wrap.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const info = wrap.querySelector('.sk-hubinfo');
    const infoName = info.querySelector('.sk-hubinfo__name');
    const infoCount = info.querySelector('.sk-hubinfo__count');
    const infoList = info.querySelector('.sk-hubinfo__list');
    const LAYOUT = { voice: [0.45, 0.25], backend: [0.68, 0.27], ml: [0.89, 0.34], ai: [0.16, 0.7], practice: [0.35, 0.76], frontend: [0.56, 0.72], cloud: [0.79, 0.74] };
    const COLOR = { ai: '--accent', voice: '--accent-2', backend: '--accent-3', ml: '--accent-4', cloud: '--ok', frontend: '--danger', practice: '--text-2' };
    const LINKS = [['ai', 'voice'], ['voice', 'backend'], ['backend', 'ml'], ['ai', 'practice'], ['practice', 'frontend'], ['frontend', 'cloud'], ['cloud', 'ml'], ['backend', 'cloud'], ['voice', 'frontend'], ['voice', 'practice']];

    const hubs = []; const nodes = [];
    sec.querySelectorAll('.sk-group').forEach((card) => {
      const id = card.dataset.group;
      const hub = { id, name: card.querySelector('.sk-group__title').textContent.trim(), x: 0, y: 0, ax: 0, ay: 0, vx: 0, vy: 0, nodes: [], ph: Math.random() * 6.28 };
      hubs.push(hub);
      const skills = [...card.querySelectorAll('[data-skill]')];
      skills.forEach((el, i) => {
        const n = { hub, label: el.dataset.skill, mapped: !!M[el.dataset.skill], i, count: skills.length, x: 0, y: 0, vx: 0, vy: 0, ang: (i / skills.length) * Math.PI * 2 + Math.random() * 0.3, ring: skills.length > 9 ? i % 2 : 0, ph: Math.random() * 6.28 };
        hub.nodes.push(n); nodes.push(n);
      });
    });
    const byId = Object.fromEntries(hubs.map((h) => [h.id, h]));

    let W = 0, H = 0, dpr = 1, R = 60;
    let colors = {}, textC = '#fff', mutedC = '#888', surfC = '#111';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      for (const k in COLOR) colors[k] = cs.getPropertyValue(COLOR[k]).trim() || '#8b6cff';
      textC = cs.getPropertyValue('--text').trim(); mutedC = cs.getPropertyValue('--muted').trim(); surfC = cs.getPropertyValue('--surface').trim();
    };
    readColors();
    document.addEventListener('themechange', () => { readColors(); if (!running) draw(); });

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      if (!r.width) return;
      const first = !W;
      W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.max(38, Math.min(W / 17, H / 8.5, 64));
      hubs.forEach((h) => {
        h.ax = LAYOUT[h.id][0] * W; h.ay = LAYOUT[h.id][1] * H;
        if (first) { h.x = h.ax; h.y = h.ay; }
      });
      if (first) nodes.forEach((n) => { const t = target(n, 0); n.x = n.hub.x + (t.x - n.hub.x) * 0.2; n.y = n.hub.y + (t.y - n.hub.y) * 0.2; });
      if (!running) draw();
    };
    const target = (n, t) => {
      const rr = R * (n.ring ? 1.48 : 1) + Math.sin(t * 0.0009 + n.ph) * 4;
      const a = n.ang + t * 0.00006 * (n.ring ? -1 : 1);
      return { x: n.hub.x + Math.cos(a) * rr * 1.08, y: n.hub.y + Math.sin(a) * rr * 0.86 };
    };

    const ptr = { x: -9999, y: -9999, in: false };
    let hoverHub = null, extHover = null, hoverNode = null, selected = null, autoHub = null, lastMove = 0, autoIdx = 0, autoT = 0;

    const selHub = () => { const n = selected && nodes.find((x) => x.label === selected); return n ? n.hub.id : null; };
    const focusGroup = () => hoverHub || extHover || selHub() || autoHub;

    let shownInfo = '';
    const updateInfo = () => {
      const g = focusGroup();
      if (g === shownInfo) return; shownInfo = g;
      if (!g) { info.classList.remove('is-on'); infoName.textContent = 'Hover a hub'; infoCount.textContent = hubs.length + ' groups · ' + nodes.length + ' tools'; infoList.innerHTML = ''; info.style.removeProperty('--sk-c'); return; }
      const h = byId[g];
      info.classList.add('is-on'); info.style.setProperty('--sk-c', colors[g]);
      infoName.textContent = h.name; infoCount.textContent = h.nodes.length + ' tools';
      infoList.innerHTML = h.nodes.map((n, i) => `<li style="--i:${i}">${n.label.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</li>`).join('');
    };

    const pick = (x, y) => {
      let best = null, bd = 1e9;
      for (const n of nodes) { const d = Math.hypot(n.x - x, n.y - y); if (d < 14 && d < bd) { bd = d; best = n; } }
      let hub = null;
      for (const h of hubs) if (Math.hypot(h.x - x, h.y - y) < 30) hub = h;
      return { node: best, hub };
    };
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.in = true; lastMove = performance.now(); autoHub = null;
      const p = pick(ptr.x, ptr.y);
      hoverNode = p.node;
      if (p.hub) hoverHub = p.hub.id; else if (p.node) hoverHub = p.node.hub.id;
      else {
        // keep a hub highlighted while the pointer is within its orbit
        let near = null, nd = 1e9;
        for (const h of hubs) { const d = Math.hypot(h.x - ptr.x, h.y - ptr.y); if (d < R * 1.7 && d < nd) { nd = d; near = h; } }
        hoverHub = near ? near.id : null;
      }
      canvas.classList.toggle('is-pointer', !!(p.node && p.node.mapped) || !!p.hub);
      updateInfo(); if (!running) draw();
    });
    canvas.addEventListener('pointerleave', () => { ptr.in = false; ptr.x = ptr.y = -9999; hoverHub = hoverNode = null; canvas.classList.remove('is-pointer'); updateInfo(); if (!running) draw(); });
    canvas.addEventListener('click', (e) => {
      const r = canvas.getBoundingClientRect();
      const p = pick(e.clientX - r.left, e.clientY - r.top);
      if (p.node && p.node.mapped) onPick(p.node.label);
      else if (p.hub) { // little bounce on hub click
        p.hub.vy -= 6;
        p.hub.nodes.forEach((n) => { const a = Math.atan2(n.y - p.hub.y, n.x - p.hub.x); n.vx += Math.cos(a) * 5; n.vy += Math.sin(a) * 5; });
      }
    });

    const step = (t) => {
      // hubs: spring to anchor with a gentle float
      for (const h of hubs) {
        const fx = h.ax + Math.sin(t * 0.0005 + h.ph) * 7, fy = h.ay + Math.cos(t * 0.0004 + h.ph) * 6;
        h.vx += (fx - h.x) * 0.02; h.vy += (fy - h.y) * 0.02;
        const d = Math.hypot(h.x - ptr.x, h.y - ptr.y);
        if (d < 110 && d > 0.1) { const f = (110 - d) / 110 * 0.6; h.vx += (h.x - ptr.x) / d * f; h.vy += (h.y - ptr.y) / d * f; }
        h.vx *= 0.86; h.vy *= 0.86; h.x += h.vx; h.y += h.vy;
      }
      for (const n of nodes) {
        const tg = target(n, t);
        n.vx += (tg.x - n.x) * 0.028; n.vy += (tg.y - n.y) * 0.028;
        const d = Math.hypot(n.x - ptr.x, n.y - ptr.y);
        if (d < 95 && d > 0.1) { const f = Math.pow((95 - d) / 95, 2) * 2.6; n.vx += (n.x - ptr.x) / d * f; n.vy += (n.y - ptr.y) / d * f; }
      }
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j]; const dx = a.x - b.x, dy = a.y - b.y; const d2 = dx * dx + dy * dy;
        if (d2 < 484 && d2 > 0.01) { const d = Math.sqrt(d2); const f = (22 - d) / 22 * 0.35; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; }
      }
      for (const n of nodes) { n.vx *= 0.84; n.vy *= 0.84; n.x += n.vx; n.y += n.vy; }
      // idle tour of hubs
      if (!ptr.in && !extHover && !selected && t - lastMove > 3500) {
        if (t - autoT > 3200) { autoT = t; autoHub = hubs[autoIdx++ % hubs.length].id; updateInfo(); }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const g = focusGroup();
      ctx.lineCap = 'round';
      // hub-hub links
      ctx.lineWidth = 1;
      for (const [a, b] of LINKS) {
        const A = byId[a], B = byId[b]; if (!A || !B) continue;
        const lit = g && (a === g || b === g);
        ctx.globalAlpha = lit ? 0.35 : 0.12; ctx.strokeStyle = lit ? colors[g] : mutedC;
        ctx.setLineDash([3, 6]); ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      }
      ctx.setLineDash([]);
      // spokes
      for (const n of nodes) {
        const on = n.hub.id === g;
        ctx.globalAlpha = g ? (on ? 0.5 : 0.07) : 0.18; ctx.strokeStyle = colors[n.hub.id];
        ctx.beginPath(); ctx.moveTo(n.hub.x, n.hub.y); ctx.lineTo(n.x, n.y); ctx.stroke();
      }
      // nodes
      for (const n of nodes) {
        const on = n.hub.id === g; const c = colors[n.hub.id];
        const isSel = selected === n.label; const isHover = hoverNode === n;
        const r = (isSel || isHover ? 6.5 : n.mapped ? 4.4 : 3.2) * (on ? 1.15 : 1);
        ctx.globalAlpha = g ? (on ? 1 : 0.28) : 0.85;
        if (on || isSel) { ctx.globalAlpha *= 0.25; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(n.x, n.y, r + 5, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
        ctx.fillStyle = n.mapped ? c : surfC; ctx.strokeStyle = c; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 7); ctx.fill(); if (!n.mapped) ctx.stroke();
      }
      // node labels for focused group / hovered / selected
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace'; ctx.textBaseline = 'middle';
      for (const n of nodes) {
        const on = n.hub.id === g; const isSel = selected === n.label; const isHover = hoverNode === n;
        if (!on && !isSel && !isHover) continue;
        const a = Math.atan2(n.y - n.hub.y, n.x - n.hub.x); let right = Math.cos(a) >= 0;
        const lw = ctx.measureText(n.label).width + 14;
        if (!right && n.x - lw < 4) right = true; else if (right && n.x + lw > W - 4) right = false;
        ctx.textAlign = right ? 'left' : 'right';
        ctx.globalAlpha = isHover || isSel ? 1 : 0.85; ctx.fillStyle = isHover || isSel ? textC : mutedC;
        if (isHover || isSel) ctx.font = '600 12px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillText(n.label, n.x + (right ? 9 : -9), n.y);
        ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
      }
      // hubs
      ctx.textAlign = 'center';
      for (const h of hubs) {
        const on = h.id === g; const c = colors[h.id];
        ctx.globalAlpha = g && !on ? 0.45 : 1;
        const rr = on ? 17 : 13;
        ctx.fillStyle = surfC; ctx.strokeStyle = c; ctx.lineWidth = on ? 2.5 : 1.6;
        ctx.beginPath(); ctx.arc(h.x, h.y, rr, 0, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = c; ctx.beginPath(); ctx.arc(h.x, h.y, on ? 6 : 4.5, 0, 7); ctx.fill();
        ctx.font = (on ? '600 14px ' : '600 12.5px ') + '"Inter Tight", system-ui, sans-serif';
        const ly = h.y + rr + 15; const tw = ctx.measureText(h.name).width;
        ctx.globalAlpha *= 0.85; ctx.fillStyle = surfC; ctx.fillRect(h.x - tw / 2 - 5, ly - 9, tw + 10, 18);
        ctx.globalAlpha = g && !on ? 0.45 : 1; ctx.fillStyle = on ? textC : mutedC;
        ctx.fillText(h.name, h.x, ly);
      }
      // cursor halo
      if (ptr.in) { ctx.globalAlpha = 0.18; ctx.strokeStyle = textC; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ptr.x, ptr.y, 26, 0, 7); ctx.stroke(); }
      ctx.globalAlpha = 1;
    };

    let running = false, raf = 0, visible = false;
    const loop = (t) => { step(t); draw(); raf = requestAnimationFrame(loop); };
    const setRun = (on) => {
      if (reduced) on = false;
      if (on && !running) { running = true; raf = requestAnimationFrame(loop); }
      else if (!on && running) { running = false; cancelAnimationFrame(raf); }
    };
    const wide = window.matchMedia('(min-width: 900px)');
    const sync = () => { if (wide.matches) { resize(); setRun(visible); } else setRun(false); };
    Site.whileVisible(wrap, (v) => { visible = v; sync(); });
    wide.addEventListener && wide.addEventListener('change', sync);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (wide.matches) resize(); }, 120); });
    if (reduced) {
      // static, informative state: settle positions once
      resize(); for (let i = 0; i < 160; i++) step(0); draw();
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!running) draw(); });
    updateInfo();

    return {
      setHover(gid) { extHover = gid; updateInfo(); if (!running) draw(); },
      setSelected(k) { selected = k; updateInfo(); if (!running) draw(); },
    };
  }

  /* ================= Lab ================= */
  function initLab(sec) {
    loopWhileVisible(sec.querySelector('.lab-srioni'), srioni);
    loopWhileVisible(sec.querySelector('.lab-loop'), tutor);
    loopWhileVisible(sec.querySelector('.lab-flow'), forge);
  }

  /* Runs an async scenario forever; wait() blocks while the element is offscreen. */
  function loopWhileVisible(el, scenario) {
    if (!el || reduced) return;
    let visible = false, running = false;
    const wait = async (ms) => { await Site.sleep(ms); while (!visible) await Site.sleep(250); };
    const run = async () => {
      if (running) return; running = true;
      for (;;) { await scenario(el, wait); }
    };
    Site.whileVisible(el, (v) => { visible = v; if (v) run(); });
  }

  async function srioni(el, wait) {
    const raw = el.querySelector('.lab-raw__text');
    const full = raw.dataset.full || (raw.dataset.full = raw.textContent);
    el.dataset.step = 'idle'; raw.textContent = '';
    await wait(1100);
    el.dataset.step = 'listening'; raw.classList.add('is-typing');
    const words = full.split(' ');
    for (let i = 1; i <= words.length; i++) { raw.textContent = words.slice(0, i).join(' '); await wait(170 + Math.random() * 140); }
    await wait(350);
    raw.classList.remove('is-typing');
    el.dataset.step = 'formatting';
    await wait(1300);
    el.dataset.step = 'pasted';
    await wait(4200);
  }

  async function tutor(el, wait) {
    const segs = [...el.querySelectorAll('.lab-ring__seg')];
    const steps = [...el.closest('.lab-card').querySelectorAll('.lab-steps li')];
    const n = el.querySelector('.lab-ring__n'); const label = el.querySelector('.lab-ring__label');
    el.classList.add('is-live');
    for (let i = 0; i < segs.length; i++) {
      segs.forEach((s, j) => { s.classList.toggle('is-done', j < i); s.classList.toggle('is-now', j === i); });
      steps.forEach((s, j) => { s.classList.toggle('is-done', j < i); s.classList.toggle('is-now', j === i); });
      n.textContent = 'step ' + (i + 1) + '/' + segs.length; label.textContent = steps[i].textContent;
      await wait(1700);
    }
    segs.forEach((s) => { s.classList.add('is-done'); s.classList.remove('is-now'); });
    steps.forEach((s) => { s.classList.add('is-done'); s.classList.remove('is-now'); });
    n.textContent = '15-20 min'; label.textContent = 'session done';
    await wait(2200);
    steps.forEach((s) => s.classList.remove('is-done'));
  }

  const FORGE_TASKS = [
    ['Add an endpoint, tests first', ['smart-coder']],
    ['Design a RAG service for support docs', ['ai-engineer']],
    ['Explain this unfamiliar repo', ['scout']],
    ['Audit this pipeline, then fix it', ['diagnose']],
    ['Turn the findings into a deck', ['reveal-slides']],
  ];
  let forgeIdx = 3;
  async function forge(el, wait) {
    const task = el.querySelector('.lab-task__t');
    const phases = [...el.querySelectorAll('.lab-forge__phases li')];
    const items = [...el.querySelectorAll('.lab-bus li')];
    const [text, route] = FORGE_TASKS[forgeIdx++ % FORGE_TASKS.length];
    items.forEach((li) => li.classList.remove('is-on'));
    phases.forEach((p) => p.classList.remove('is-on'));
    task.classList.add('is-swap'); await wait(300);
    task.textContent = text; task.classList.remove('is-swap');
    await wait(500);
    for (const p of phases.slice(0, 3)) { phases.forEach((q) => q.classList.remove('is-on')); p.classList.add('is-on'); await wait(520); }
    phases.forEach((q) => q.classList.remove('is-on')); phases[3].classList.add('is-on');
    route.forEach((r) => { const li = items.find((x) => x.dataset.skill === r); li && li.classList.add('is-on'); });
    await wait(2600);
  }
})();
