# Brief for section builders

You are building ONE section group of Mohit Raj Rathor's new portfolio (static site on GitHub Pages, no build step, no frameworks). Repo root: /home/mohit/workspace/job_apply/portfolio_web

## Goal
A modern, professional, visually striking dark-first portfolio (light theme also supported) for an AI engineer (voice AI, RAG, agents, MLOps). Visitors (recruiters, engineering leads, clients) should *feel* his engineering ability: interactive mini-systems, live-looking telemetry, architecture diagrams that animate, not just text. Add tasteful "cute" micro-animations (bouncy hovers, blinking/waving touches, playful easter eggs), but keep it professional.

## Read first (do not modify these shared files)
- src/CONTENT.md - the ONLY source of facts. Never invent metrics, links, employers or dates. Do not publish phone, CGPA, roll number, school marks.
- assets/css/base.css - design tokens (CSS vars) and shared components: .container, .section, .section--alt, .section-head, .eyebrow, .h-display, .h-section, .h-card, .serif, .grad-text, .lead, .btn(.btn--primary/.btn--ghost/.btn--sm), .chip(.chip--accent), .chips, .card, .spotlight, .window/.window__bar/.window__body, .dot-live, .kbd, .icon-btn, [data-reveal] (values: "", left, right, scale; stagger with style="--d:120"), light theme via [data-theme="light"].
- assets/js/core.js - window.Site: reduced (bool), onVisible(el, fn), whileVisible(el, fn(isVisible)), countUp (auto for any [data-count="70"] element), sleep(ms), toast(msg), copy(text,msg); auto [data-copy] buttons; 'themechange' event on document.
- src/shell.html - head, nav, footer, SVG icon sprite (use <svg><use href="#i-github"/></svg>; ids: i-arrow-ur, i-arrow-r, i-github, i-linkedin, i-x, i-mail, i-download, i-copy, i-check, i-pin, i-sun, i-moon, i-menu, i-terminal, i-cap, i-badge). Nav links point to #experience #work #skills #lab #about #contact. Hero section id must be "top".

## What you own (write ONLY these files)
- src/partials/NAME.html - your <section> elements (no <html>/<head>)
- assets/css/NAME.css - all CSS for your sections; prefix every class with your namespace (given below) to avoid collisions. Use only base.css tokens for colors so light theme works.
- assets/js/NAME.js (optional) - wrap in an IIFE, run on DOMContentLoaded (script is loaded with defer, so DOM is ready; use `document.readyState` guard or just run). No globals except what you explicitly need. No external libraries/CDNs.
The build (python3 tools/build.py) inlines partials into index.html and links NAME.css / NAME.js automatically. Never edit index.html directly.

## Quality bar
- Semantic HTML, headings in order (h2 per section, h3 in cards), alt text, aria-labels on icon buttons, keyboard accessible interactive widgets, visible focus.
- Responsive: looks great at 1440, 1024, 768, 390 and 360 px widths. No horizontal overflow.
- Performance: animate transform/opacity; canvas/rAF loops must pause when offscreen (Site.whileVisible) and respect Site.reduced (show a static, still-informative state).
- Content must be readable without JS (JS enhances).
- All external links: target="_blank" rel="noopener".
- Works in both themes. Check light theme too.
- Use real copy from CONTENT.md. Concise, confident, plain English. No lorem ipsum.

## Verify before finishing
1. python3 tools/build.py
2. Serve: `python3 -m http.server PORT --directory /home/mohit/workspace/job_apply/portfolio_web` in the background (use your assigned PORT), then screenshot your sections:
   `python3 tools/shot.py http://localhost:PORT/ /tmp/NAME-1440.png 1440 '#your-section-id'` and at 390 width, and once with `--light`. Look at the PNGs (Read tool) and fix what looks off. The script prints console errors - there must be none from your code.
   (Other agents are building other partials concurrently; missing/odd neighbours are expected - judge only your sections.)
3. Kill your server when done.
4. Final reply: short summary of what you built, interactions, and any request for changes to shared files (do not make them yourself).
