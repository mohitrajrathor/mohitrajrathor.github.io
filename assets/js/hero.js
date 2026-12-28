/* Hero: live voice waveform + showreel that grows as you scroll. */
(function () {
  const S = window.Site || {};
  const cv = document.querySelector('.hero__wave');
  if (cv) {
    const ctx = cv.getContext('2d'); let w, h, dpr, t = 0, energy = 0.5, target = 0.5, mx = -1, run = true, raf;
    const css = () => getComputedStyle(document.documentElement);
    let ink, acc;
    const colors = () => { ink = css().getPropertyValue('--ink').trim(); acc = css().getPropertyValue('--accent').trim(); };
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    /* Speech-like envelope: syllable bursts that come and go */
    const env = (x, tt) => { const a = Math.sin(x * 0.011 + tt * 0.9) * 0.5 + 0.5; const b = Math.sin(x * 0.027 - tt * 1.7) * 0.5 + 0.5; return Math.pow(a * b, 1.6); };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      energy += (target - energy) * 0.04;
      const mid = h / 2, amp = h * 0.46;
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const near = mx < 0 ? 0 : Math.exp(-Math.pow((x - mx) / 140, 2));
          const e = env(x, t + layer * 0.6) * (energy + near * 0.8);
          const y = mid + Math.sin(x * 0.045 + t * 6 + layer * 1.3) * amp * e * (1 - layer * 0.28);
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = layer === 0 ? ink : layer === 1 ? acc : ink;
        ctx.globalAlpha = layer === 0 ? 0.9 : layer === 1 ? 0.85 : 0.18;
        ctx.lineWidth = layer === 0 ? 1.4 : 1.1; ctx.stroke();
      }
      ctx.globalAlpha = 1;
      t += 0.012;
      if (run) raf = requestAnimationFrame(draw);
    };
    colors(); size(); addEventListener('resize', size); document.addEventListener('themechange', () => setTimeout(colors, 30));
    cv.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; target = 0.6; });
    cv.parentElement.addEventListener('pointerleave', () => { mx = -1; target = 0.5; });
    if (S.reduced) { t = 2; run = false; draw(); }
    else if (S.whileVisible) S.whileVisible(cv, (on) => { run = on; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(draw); });
    else draw();
  }

  /* Showreel: scale from 0.86 to 1 and round corners shrink as it scrolls into view */
  const reel = document.querySelector('.hero__reel');
  if (reel && !S.reduced) {
    const tick = () => {
      const r = reel.parentElement.getBoundingClientRect(); const vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      const e = 1 - Math.pow(1 - p, 3);
      reel.style.transform = `scale(${0.86 + 0.14 * e})`;
      reel.style.borderRadius = `${28 - 14 * e}px`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
})();
