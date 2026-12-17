# Content brief - Mohit Raj Rathor portfolio (single source of truth)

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

### AgriAI - Team Lead (DSAI Lab, IIT Madras, May 2026 term) - see projects

## Featured projects
1. Analytics Agent ("DataVibe") - https://github.com/mohitrajrathor/datavibe-analytics-agent
   Ask a spreadsheet anything; get charts and an executive summary back. Upload CSV/Excel, ask in plain English.
   4-node LangGraph pipeline: Planner -> Coder -> Executor -> Presenter. Executor runs Python in an E2B cloud sandbox; on error routes back to Coder (self-healing, up to 2 retries). Interactive Plotly charts + plain-English summary.
   Llama 3.1 70B via NVIDIA NIM; SSE streaming of live status; token-bucket rate limiting at 40 RPM; persistent multi-turn memory via langchain_postgres; PostgreSQL 8-table schema; SQLAlchemy 2.0 async + Alembic; FastAPI; Vue 3; GCP Cloud Run, Cloud SQL, GCS, Cloud Build CI/CD.
2. kastu - https://github.com/mohitrajrathor/kastu
   Spoken-English voice partner for Indian learners. Natural voice replies that never interrupt to correct; grammar fixes appear as quiet on-screen cards (corrected form + short explanation).
   React 19, Vite, TypeScript, Tailwind v4; Web Audio API (16 kHz PCM capture, chunked playback), Canvas waveform. FastAPI + WebSockets + LangGraph turn coordinator and session state machine, JWT auth. Amazon Transcribe Streaming (en-IN), Amazon Bedrock Nova Pro with Bedrock Guardrails and structured JSON, Polly Neural (voice Kajal), DynamoDB. uv, Docker, pytest, mypy, vitest.
3. QuickQues - https://github.com/mohitrajrathor/chatbot_saas
   Multi-tenant RAG SaaS: turn documents (PDF, DOCX, TXT, web pages) into embeddable chatbots via API keys or share links.
   LangChain, PostgreSQL + pgvector with schema-isolated namespaces per tenant (migrated from Pinecone), Groq llama-3.3-70b-versatile, BAAI/bge-small-en-v1.5 embeddings, toxicity guardrails (unitary/toxic-bert) on input and output, RAGAS evaluation (faithfulness, relevancy, precision, recall), Celery + Redis async ingestion, FastAPI, Vue 3, Docker on GCP Cloud Run.
4. Vidhi AI - https://github.com/mohitrajrathor/vidhi_ai
   Legal-literacy RAG assistant for Indian law: retrieves statutes/references and explains rights, procedures and next steps in plain Hindi and English, with disclaimers. LangChain agents on AWS Bedrock, FastAPI, React + TypeScript, Docker, GitHub Actions CI/CD.
5. Credit Risk MLOps Pipeline - https://github.com/mohitrajrathor/credit_risk_mlops_pipeline
   Explainable loan-default prediction end to end. Benchmarks Logistic Regression, XGBoost, LightGBM with 5-fold CV; best model promoted via MLflow; DVC one-command reproduction (ingest -> transform -> train -> evaluate); FastAPI /predict and /explain with per-feature SHAP; Docker on GCP Cloud Run; GitHub Actions CI/CD. Indian fintech/NBFC framing (CIBIL bureau data).

## More projects
- AutoLLM-Agent - https://github.com/mohitrajrathor/AutoLLM-Agent - LLM agent that executes plain-English tasks inside CI pipelines with sandboxed file access; Python, FastAPI, Docker.
- AgriAI (Team lead of a 6-person team, Group 12, DSAI Lab IITM) - AI smart-agriculture decision support: Random Forest crop recommendation, LightGBM + Optuna fertilizer suggestion, XGBoost yield prediction, RAG advisor (LangGraph, ChromaDB, Groq, bge-base-en-v1.5) with multilingual voice input (Hindi, Marathi, Gujarati, English). No public link.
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
- Srioni: Rust push-to-talk voice productivity daemon for Linux (Wayland). Hold a hotkey, speak, Groq Whisper transcribes, an LLM formats it as a prompt/message/email and auto-pastes. Spoken "save to memory" notes auto-organized into Markdown topics; to-dos with desktop reminders; React dashboard over a local API.
- Agent skill stack for coding agents: smart-coder (strict TDD, security-first), ai-engineer (agent/RAG system design), forge (orchestrator that maps skills to a task, plans, confirms, executes), scout (codebase understanding reports), diagnose -> remedy (read-only audits with change-impact analysis, then fix plans), reveal-slides (animated Reveal.js decks).
- Communication tutor: extending kastu into a daily 15-20 min practice loop (vocab -> current-affairs article -> comprehension -> handwritten summary OCR -> live voice discussion -> quiz) for Indian exam aspirants; costed at ~$0.38-0.50 per session (STT is the dominant cost, not the LLM).
- Learning now: PyTorch depth, LLM fine-tuning (LoRA/PEFT), Kafka, Airflow, PySpark.

## Skills (grouped)
- AI and LLMs: LangGraph, LangChain, RAG (chunking, hybrid BM25 + vector search, RRF, reranking), agents and tool calling, MCP, prompt engineering, guardrails, RAGAS, Hugging Face Transformers
- Voice AI: Pipecat, streaming STT/TTS, turn detection, VAD, barge-in, WebRTC, telephony (Vonage, Asterisk), Sarvam, Deepgram, ElevenLabs, Amazon Transcribe and Polly
- Backend: Python, FastAPI, WebSockets, SSE, SQLAlchemy, PostgreSQL, pgvector, Redis, Celery, ARQ, Flask, Java (basics), Rust (learning)
- ML and Data: PyTorch, scikit-learn, XGBoost, LightGBM, SHAP, Optuna, Pandas, Plotly, SQL (HackerRank Advanced), Power BI, PySpark
- Cloud and MLOps: AWS (Bedrock, SageMaker, DynamoDB, Transcribe, Polly), GCP (Cloud Run, Cloud SQL, GCS, Vertex AI, Pub/Sub), Docker, Kubernetes, GitHub Actions, MLflow, DVC, Feast, Sentry, mypy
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
~70 ms p50 end-of-turn | ~1 s faster transcripts | 13 framework releases upgraded | 1,754-error mypy baseline ratcheted | 3 prod outages fixed in 2 days | 20 public repos | 13 certifications | 4 SSRF/auth security holes closed
