# Brief for section builders (v2 - premium redesign)

Repo root: /home/mohit/workspace/job_apply/portfolio_web. Static GitHub Pages site, no build step, no frameworks.

## Why v2 exists
The owner said v1 had **too much text** and **looked AI-generated**. v1's tells, which you must NOT use:
violet/cyan gradients, gradient text, glows, grid or noise backgrounds, monospace "01 / SECTION" eyebrows, italic-serif accent words, chip/pill clouds, fake "window" mock-ups with fake data, emoji, stickers, mascots, bento grids of identical cards, rotating words, typing effects, long paragraphs.

## v2 direction: editorial, restrained, premium
- Warm paper background, near-black ink, ONE accent (`--accent`, signal orange) used tiny and rarely (a dot, a hover fill).
- One typeface (Geist). Hierarchy through size and weight, not colour or boxes. Big numbers carry the story.
- **Hairlines, not cards.** Separate with `border-top: 1px solid var(--line)` and whitespace. Avoid boxed card grids.
- **Real imagery only** (assets/media/*): real screenshots and the real demo video, shown in `.media` / `.media--browser` frames.
- **Text budget:** a section title of at most 8 words; per item at most ONE sentence of description (max ~20 words); details as 2-3 big metrics, not bullets. Stack shown as one muted comma-separated line, never chips. If in doubt, cut.
- Motion: everything settles (`--ease` expo-out). Use only the core hooks listed below, plus at most one bespoke interaction per section. No looping decorative animation except the hero waveform (already built).

## Read first (do not modify)
- src/CONTENT.md - the only source of facts. kastu details: ../kastu_project_context.md (i.e. /home/mohit/workspace/job_apply/kastu_project_context.md); QuickQ: /home/mohit/workspace/job_apply/quickq_project_context.md. Never invent numbers. Do NOT mention AgriAI. Do NOT show phone, CGPA, roll number, school marks. Do not claim answer relevancy/context precision for QuickQ. Do not claim Transcribe/Bedrock/Polly/DynamoDB for kastu.
- assets/css/base.css - tokens and components: .container, .section, .rule, .s-head/.s-label/.s-title (section header: small label left, big title right; `.dim` span inside title for a muted second half), .display, .lead, .muted, .small, .xs, .mono, .tnum, .metric/.metric__n/.metric__l (big number + label; `<small>` inside __n for units), .btn / .btn--line / .btn--sm / .btn__roll (rolling label: two identical spans), .btns, .ulink (underline draws on hover) / .ulink--on, .live (green live dot), .media / .media--browser (frame with 3-dot bar), .kbd, dark theme via [data-theme="dark"].
- assets/js/core.js - header comment lists hooks: data-split (headline line reveal), data-reveal (fade-up, stagger with style="--d:120ms"), data-unmask (on a .media frame: clip reveal + zoom settle), data-parallax="0.06" (on an element inside a positioned/overflow-hidden parent), data-magnetic, data-cursor="View" (round cursor label on hover), data-count="244", video[data-autoplay], data-copy, data-clock. window.Site: reduced, fine, onVisible, whileVisible, toast, copy, lenis.
- src/shell.html - nav, menu, footer, icon sprite: `<svg><use href="#i-arrow"/></svg>` ids: i-arrow (up-right), i-down, i-play, i-github, i-sun, i-moon, i-menu.
- src/partials/hero.html + assets/css/hero.css - finished hero, the reference for tone and density. The hero already shows the kastu demo video full-width, so do not reuse the video elsewhere.

## What you own
- src/partials/NAME.html, assets/css/NAME.css (prefix every class with your namespace), assets/js/NAME.js (optional, IIFE, no globals, no libraries).
- Run `python3 tools/build.py` to assemble index.html. Never edit index.html, base.css, core.js or shell.html. If you need a shared change, say so in your final reply.

## Quality bar
- Semantic HTML, one h2 per section (the .s-title), h3 for items; alt text on every image (describe what the screenshot shows); keyboard-accessible; external links target="_blank" rel="noopener".
- Responsive and beautiful at 1440, 1024, 768, 390, 360. No horizontal overflow. Images `loading="lazy"` with width/height attributes to avoid layout shift.
- Both themes must look right. Reduced motion must show everything statically.
- Restraint over features. A reviewer should feel "expensive and calm", not "busy".

## Verify
1. `python3 tools/build.py`
2. Serve on your PORT: `python3 -m http.server PORT --directory /home/mohit/workspace/job_apply/portfolio_web` (background). Screenshot with Playwright (python, `from playwright.async_api import async_playwright`): load, scroll your section into view slowly (reveals trigger on intersection), wait ~2 s, screenshot your section at 1440 and 390 wide, plus once in dark theme (set localStorage theme='dark' via add_init_script). Hide `.nav` in screenshots via add_style_tag. Read the PNGs and iterate until it looks premium. No console errors from your code.
3. Kill your server. Final reply: what you built, and anything you need changed in shared files.
