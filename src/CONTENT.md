# Content brief - Mohit Raj Rathor portfolio (single source of truth)

Do NOT mention AgriAI anywhere (user is not confident with it).

Use ONLY facts in this file. Never invent metrics, employers, dates, or links.
Do NOT publish: phone number, CGPA, roll number, student email, school marks.

## Identity
- Name: Mohit Raj Rathor ("Mohit")
- Role line: AI Engineer - Voice AI, RAG and Agentic Systems
- Education: BS in Data Science and Applications (BSc Programming and Data Science), IIT Madras, 2022-2026, degree requirements completed (118 credits)
- Location: Jhalawar, Rajasthan, India; works remotely; open to relocating (e.g. Bengaluru)
- Languages: English, Hindi, Hinglish
- Open to: full-time AI/ML and GenAI engineering roles, internships, and freelance projects
- Email: mohitrajrathor@gmail.com
- GitHub: https://github.com/mohitrajrathor
- LinkedIn: https://www.linkedin.com/in/mohitrajrathor/
- X: https://x.com/MohitRajRathor1
- Resume PDF: assets/resume/Mohit-Raj-Rathor-Resume.pdf
- Photo: assets/images/profile_sq.jpg (863x868)
- Personality notes (for tone): curious, night-owl, builds many things in parallel, cares about the "unglamorous details" between demo and dependable: latency budgets, failure paths, evaluation, clean handover. NCC 'A' Certificate holder.

## Experience
### DubCall - Software Engineer, Voice AI (Oct 2026 - Nov 2026, remote internship)
DubCall is a voice AI platform for Indian businesses/NBFCs: loan collections, clinic booking, e-commerce, insurance calls. Multilingual (Hindi, English, Hinglish), phone (PSTN) and web (WebRTC) calls.
Stack: Python 3.12, FastAPI, async SQLAlchemy, PostgreSQL, Redis + ARQ, Pipecat, WebRTC (TURN), PSTN (Vonage, Asterisk ARI), Sarvam AI (STT/TTS), Deepgram, ElevenLabs, OpenAI GPT-4o, Smart Turn v3 (ONNX), WebRTC AEC3 (via LiveKit), Next.js 15, React 19, TypeScript, Tailwind CSS, Docker, GitHub Actions, mypy, Sentry.
Verified achievements:
- Upgraded the vendored Pipecat real-time voice framework v1.2.0 -> v1.15.0 (13 minor versions) using a patch registry; fixed a voicemail-prompt wipe bug, and the same bug in OpenAI/Gemini realtime wrappers.
- Moved Sarvam STT to real-time streaming: 2-3 fragments became 1 final transcript, arriving ~1 s faster than server-side VAD; enabled Hinglish code-mix mode; fixed Hindi misdetection.
- Smart Turn v3 ONNX adaptive end-of-turn detection: ~70 ms p50 inference, tolerates mid-sentence pauses up to 1.2 s; fixed a production silent-hangup bug.
- STT failover chain: jittered reconnects, ~3 s of caller audio buffered and replayed, cold-standby fallback provider, watchdog after 2 no-transcript turns; error classification instead of ending calls.
- Provider concurrency: staggered socket opens, alert at 80% of a 20-connection plan limit, platform-wide circuit breaker per provider/API key that isolates bad-key tenants.
- Barge-in gating: ignores backchannels ("haan", "okay") while the agent speaks, stops on a 0.8 s interruption; VAD presets per transport (phone vs web).
- Agent backchanneling with disk-cached TTS clips (zero added latency); distress policy for collections calls (bereavement -> silence + human review flag).
- LLM latency: removed one LLM round trip per step by embedding the spoken reply in the transition tool call; language-switch hysteresis; empty-reply guard.
- Voice metrics: p50/p95 per-stage latency (STT/LLM/TTS), turn-quality counters, superadmin dashboard, Prometheus-ready facade; chaos relay for STT fault injection.
- mypy ratchet in CI against a 1,754-error baseline across 195 files; PII-scrubbed Sentry reporting; HTTP timeouts across the async audio path.
- Security: closed an SSRF in Asterisk ARI, patched tenant base_url API-key exfiltration, locked unauthenticated telephony webhooks, scoped WebRTC peer connections to the creating socket.
- Benchmarked and rejected RNNoise denoising (+70-140 ms speech-start latency, worse on babble noise, ~6% CPU); integrated WebRTC AEC3 echo cancellation instead.
- Diagnosed and fixed 3 production web-call failures in 2 days: unreachable TURN relay (Docker gateway IP), voicemail prompt wipe, silent mid-call hang-ups.
- Built the marketing landing page: Next.js 15 + Tailwind, cursor-following hero, animated timeline, pricing cards with call-volume toggle, RBI/TRAI compliance section.

### IIT Madras BS - WebOps Contributor (Sep 2022 - Aug 2023)
WebOps team, Saranda House; certificate of appreciation for technical contributions to the student body. Proof: https://drive.google.com/file/d/1jrSYwvJkx15IPM1s5hoq5jdCqbrHNay4/view


## Featured projects
1. Analytics Agent ("DataVibe") - https://github.com/mohitrajrathor/datavibe-analytics-agent
   Ask a spreadsheet anything; get charts and an executive summary back. Upload CSV/Excel, ask in plain English.
   4-node LangGraph pipeline: Planner -> Coder -> Executor -> Presenter. Executor runs Python in an E2B cloud sandbox; on error routes back to Coder (self-healing, up to 2 retries). Interactive Plotly charts + plain-English summary.
   Llama 3.1 70B via NVIDIA NIM; SSE streaming of live status; token-bucket rate limiting at 40 RPM; persistent multi-turn memory via langchain_postgres; PostgreSQL 8-table schema; SQLAlchemy 2.0 async + Alembic; FastAPI; Vue 3; GCP Cloud Run, Cloud SQL, GCS, Cloud Build CI/CD.
2. kastu - LIVE https://kastu.vercel.app | code https://github.com/mohitrajrathor/kastu | demo video https://github.com/mohitrajrathor/kastu/blob/main/screenshots/demo.mp4
   (Full source of truth: job_apply/kastu_project_context.md. Measured numbers are small samples - call them measured, not benchmarks. No real user base. The old AWS version never worked - never mention Transcribe/Bedrock/Polly/DynamoDB for kastu.)
   Real-time voice agent for practising spoken English: you talk, it replies in about a second, and grammar corrections for what you just said appear on screen while it replies, without interrupting. Solo project, launched Dec 2026, runs entirely on free tiers.
   Pipeline: React <-> WebSocket <-> FastAPI on Cloud Run <-> Groq: Whisper large-v3-turbo STT, streamed Qwen3 reply, GPT-OSS-120B grammar check in parallel (JSON mode), Orpheus TTS spoken sentence by sentence (first sentence alone, rest batched). Firestore storage. Hands-free mode with in-browser Silero VAD (WebAssembly) + push-to-talk + barge-in; admin dashboard with per-model cost, free-tier quota and latency percentiles.
   Groq API key pool: round-robin over 2 free keys, per-(key, model) cooldown on 429 using reset headers, disable on 401, park on model-terms errors.
   Measured: p50 853 ms / p95 1,100 ms end of speech -> first audio (n=7 production turns); parallel grammar check -37% (628 ms saved); sentence-streamed TTS -30% (458 ms saved); key pool 0% -> 100% requests served in a simulated rate-limit storm; $0.0026 per turn at list price, $0 billed.
   Stack: Python 3.13, FastAPI, httpx, uv, ruff, mypy, pytest (73 tests); React 19, TypeScript, Vite 8, Tailwind v4, Vitest (47 tests); Silero VAD on onnxruntime-web; Cloud Run, Firestore, Artifact Registry, Secret Manager; Vercel; GitHub Actions CI (lint, type-check, 120 tests, Docker smoke test) with keyless Workload Identity Federation deploys; Playwright layout-regression across 11 viewports.
3. QuickQ (formerly QuickQues) - LIVE https://quickq.vercel.app | demo bot https://quickq.vercel.app/chat/9035ce51-73b6-49f1-a57c-dfc7aae632d2 | code https://github.com/mohitrajrathor/QuickQ (MIT)
   (Full source of truth: job_apply/quickq_project_context.md. Use numbers verbatim; small samples. Do NOT claim answer relevancy / context precision yet, Pinecone migration, schema-isolated namespaces, llama-3.3 or LangChain.)
   Multi-tenant agentic RAG SaaS, solo, Jun-Dec 2026 (launched 2026-12-27): upload PDF/DOCX/TXT/Markdown/URLs, get an embeddable chatbot (X-API-Key REST + SSE) that answers with inline citations. Standard mode + agentic mode (bounded ReAct tool loop: plan, search, rewrite, reflect, answer; steps streamed live).
   Hybrid retrieval: pgvector HNSW + Postgres full-text, Reciprocal Rank Fusion, optional FlashRank cross-encoder rerank; local bge-small-en-v1.5 embeddings. 3-tier LLM fallback with circuit breaker: Groq gpt-oss-120b -> gpt-oss-20b -> NVIDIA NIM qwen4-35b. Guardrails: toxic-bert, Llama Prompt Guard 2, canary-token prompt-leak detection; Redis sliding-window rate limits; SSRF-safe URL ingestion; hashed API keys. Admin console with p50/p95, fallback rate, guardrail blocks, token cost, audited settings.
   Measured (re-verified 2026-12-28, see job_apply/quickq_project_context.md): RAGAS faithfulness 0.962 standard, answer relevancy 0.887, context precision 0.876, context recall 0.938 (n=32 prod); 0 errors in 72 prod requests while Groq quota ran out (fallback served 33/36 agentic); p50 2.13 s standard / 6.52 s agentic; 155.9 req/s on /health only (do NOT call it chat throughput); 273 backend tests, 84% coverage (local); 33 of 47 security/QA findings fixed. Agentic not proven better; hybrid+rerank did not beat dense-only on this KB.
   Stack: Python 3.13, FastAPI, SQLModel/SQLAlchemy 2 async, Alembic, Celery + Redis, PostgreSQL 16 + pgvector; Vue 3, PrimeVue 4, Tailwind v4, Chart.js; Cloud Run, Cloud SQL, Compute Engine, Secret Manager; Vercel; GitHub Actions CI/CD with keyless Workload Identity Federation; Prometheus metrics, Playwright, Lighthouse.
4. Vidhi AI - https://github.com/mohitrajrathor/vidhi_ai
   Legal-literacy RAG assistant for Indian law: retrieves statutes/references and explains rights, procedures and next steps in plain Hindi and English, with disclaimers. LangChain agents on AWS Bedrock, FastAPI, React + TypeScript, Docker, GitHub Actions CI/CD.
5. Credit Risk MLOps Pipeline - https://github.com/mohitrajrathor/credit_risk_mlops_pipeline
   Explainable loan-default prediction end to end. Benchmarks Logistic Regression, XGBoost, LightGBM with 5-fold CV; best model promoted via MLflow; DVC one-command reproduction (ingest -> transform -> train -> evaluate); FastAPI /predict and /explain with per-feature SHAP; Docker on GCP Cloud Run; GitHub Actions CI/CD. Indian fintech/NBFC framing (CIBIL bureau data).

### Srioni (feature 03; source of truth: job_apply/srioni_project_context.md)
- Push-to-talk dictation, notes and to-dos for Linux GNOME on Wayland. Rust daemon + GNOME Shell extension + local React web app. Groq Whisper + Qwen / GPT-OSS.
- Repo: https://github.com/mohitrajrathor/srioni (public). No live URL (desktop app, loopback-only web UI).
- Metrics: median 1156 ms key release -> paste (32 real runs); mic start 14-22 ms native PipeWire vs 149-156 ms subprocess (n=5); 301 tests (243 Rust, 58 web), 80.6% Rust line coverage.
- Do NOT claim: users, accuracy %, hand-written code (built with AI coding agents), benchmarks; screenshots use demo data.

## More projects
- AutoLLM-Agent - https://github.com/mohitrajrathor/AutoLLM-Agent - LLM agent that executes plain-English tasks inside CI pipelines with sandboxed file access; Python, FastAPI, Docker.
- Rossmann Retail Analytics (BDM capstone) - https://github.com/mohitrajrathor/rossmann_data_analytics - 1,115 stores, 1M+ daily records; K-Means (K=3) segmentation; found 107 high-footfall underperformers, 121 low-sales low-promo stores; promos lift sales +2,298 EUR/month avg and +38.6% in slow months (Jan, Feb, Sep); peak week 51.
- Insurance Premium Forecasting - https://github.com/mohitrajrathor/insurance_premium_forcasting - healthcare cost prediction, Linear Regression baseline vs tuned XGBoost, EDA + statistical analysis, explainable insights.
- Parkly - https://github.com/mohitrajrathor/parking_app_v2 - parking management: Flask, Vue.js, Celery, Redis, JWT, REST + Swagger, Leaflet maps, live slot booking, payments, scheduled email reports, Docker Compose.
- HomeEase (HouseHold Services) - https://github.com/mohitrajrathor/HomeEase - three-role marketplace (admin, professional, customer) with bookings, approvals and reviews; Flask, Jinja2, SQLite, Bootstrap.
- Kaggle deep learning (PyTorch):
  - Apple leaf disease classification: 4-class, weighted F1; ResNet18 -> EfficientNet-B0 -> ResNet50 -> ResNet50 + EfficientNet-B0 ensemble; transfer learning on Tesla P100.
  - Monocular depth estimation: U-Net with pretrained EfficientNet-B3 encoder; RMSE + gradient loss; AdamW, cosine annealing, 30 epochs.
  - Multilingual speech recognition: Whisper-medium inference pipeline with librosa at 16 kHz.
- MLOps coursework (IITM): DVC + GCS reproducible pipelines, Feast feature store on Vertex AI, MLflow model registry, Workload Identity Federation for GitHub Actions, Kubernetes; event-driven GCP pipeline (GCS -> Cloud Functions -> Pub/Sub -> VM subscribers).

## In the lab (currently building / exploring)
- Agent skill stack for coding agents: smart-coder (strict TDD, security-first), ai-engineer (agent/RAG system design), forge (orchestrator that maps skills to a task, plans, confirms, executes), scout (codebase understanding reports), diagnose -> remedy (read-only audits with change-impact analysis, then fix plans), reveal-slides (animated Reveal.js decks).
- Communication tutor: extending kastu into a daily 15-20 min practice loop (vocab -> current-affairs article -> comprehension -> handwritten summary OCR -> live voice discussion -> quiz) for Indian exam aspirants; costed at ~$0.38-0.50 per session (STT is the dominant cost, not the LLM).
- Learning now: PyTorch depth, LLM fine-tuning (LoRA/PEFT), Kafka, Airflow, PySpark.

## Skills (grouped)
- AI and LLMs: LangGraph, LangChain, RAG (chunking, hybrid BM25 + vector search, RRF, reranking), agents and tool calling, MCP, prompt engineering, guardrails, RAGAS, Hugging Face Transformers
- Voice AI: Pipecat, streaming STT/TTS, turn detection, VAD, barge-in, WebRTC, telephony (Vonage, Asterisk), Sarvam, Deepgram, ElevenLabs, Groq (Whisper, Orpheus TTS), Silero VAD in the browser (WebAssembly)
- Backend: Python, FastAPI, WebSockets, SSE, SQLAlchemy, PostgreSQL, pgvector, Redis, Celery, ARQ, Flask, Java (basics), Rust (learning)
- ML and Data: PyTorch, scikit-learn, XGBoost, LightGBM, SHAP, Optuna, Pandas, Plotly, SQL (HackerRank Advanced), Power BI, PySpark
- Cloud and MLOps: AWS (Bedrock, SageMaker), GCP (Cloud Run, Cloud SQL, GCS, Firestore, Artifact Registry, Secret Manager, Vertex AI, Pub/Sub), Vercel, Docker, Kubernetes, GitHub Actions, MLflow, DVC, Feast, Sentry, mypy
- Frontend: React, Next.js, Vue 3, TypeScript, Tailwind CSS
- Engineering practices: TDD, CI type-checking ratchets, observability (p50/p95), fault injection, security hardening (SSRF, secrets, PII), incremental rollouts behind flags

## Certifications (link the name)
- AWS Academy - Generative AI Foundations (Dec 2025) https://www.credly.com/badges/cd183e5e-172d-4fd0-b793-823ee9b1df37/public_url
- AWS Academy - Cloud Foundations (Jan 2026) https://www.credly.com/badges/70b4a952-12b9-47bf-aec2-4e01389247ce/public_url
- AWS Academy - Machine Learning Foundations (Jun 2026) https://www.credly.com/badges/e0a333c5-badf-491c-b221-c224875cfbb4/public_url
- HackerRank - SQL (Advanced) (Oct 2025) https://www.hackerrank.com/certificates/dc400b4496e0
- Simplilearn - Machine Learning using Python (Jan 2026) https://simpli-web.app.link/e/fAyCTAbQ75b
- Simplilearn - Introduction to Software Architecture (Jan 2026) https://simpli-web.app.link/e/xDzix88P75b
- Simplilearn - Introduction to Cloud Computing https://simpli-web.app.link/e/c80FwT6P75b
- Kaggle x Google - 5-Day AI Agents Intensive (Dec 2025) (no link)
- NPTEL Elite - Business Development: From Start to Scale, IIT Madras, 82% (Jan-Apr 2026) https://drive.google.com/file/d/1KnweVkBV9YkCEBIVZHnQZO29Br0DV6Gb/view
- NPTEL Elite - Consumer Behaviour, IIT Kharagpur, 76% (Jan-Mar 2026) https://drive.google.com/file/d/1Gvq5LQWilmnrruVhPC2RchSi-3rlIYI4/view
- NPTEL Elite - Data Mining, IIT Kharagpur (Jan-Mar 2025) https://drive.google.com/file/d/1Fv6qIewEHFSpJwBwEErXJepqKaiL8itN/view
- NPTEL - Distributed Systems, IIT Kanpur (Jul-Sep 2025) https://drive.google.com/file/d/1rEXrh2fkdHnm9gQuZfLAkHTaUz8hw7QW/view
- NPTEL - Advanced Financial Analytics, IIT Kanpur (Jan-Apr 2025) (no link)
Workshops: IIT Madras - Mathematical Foundations of ML (May 2026); IIT Madras - GCP for Fast ML Deployment (Jan 2026, certificate of appreciation); Qmet Tech Foundation / IIT Bombay - Quantum Sensing Workshop (Jul 2026, National Quantum Mission).
Awards: IIT Madras BS WebOps Contribution Recognition (2022-2023, link above); NCC 'A' Certificate.

## Key coursework (IIT Madras)
Machine Learning Foundations / Techniques / Practice, Deep Learning + Deep Learning Practice, AI: Search Methods, MLOps, Big Data, Programming Data Structures and Algorithms (Python), Java, DBMS, Software Engineering, Software Testing, System Commands (Linux), Tools in Data Science, Modern Application Development I and II, Business Data Management, Business Analytics, Distributed Systems (NPTEL).

## Headline numbers (verified, safe to animate)
~70 ms p50 end-of-turn | ~1 s faster transcripts | 13 framework releases upgraded | 1,754-error mypy baseline ratcheted | 3 prod outages fixed in 2 days | 20 public repos | 13 certifications | 4 SSRF/auth security holes closed | kastu: 853 ms p50 voice reply, 120 tests, $0 billed | QuickQ: 0.962 RAGAS faithfulness (n=32 prod), 0 errors in 72 prod requests, 273 tests
