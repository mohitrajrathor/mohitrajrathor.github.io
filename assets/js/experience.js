/* Experience: in the vertical layout, end the pipeline line exactly on the first and last nodes;
   run the pulse only while the diagram is on screen and the tab is visible. */
(function () {
  const pipe = document.querySelector('.xp-pipe');
  if (!pipe) return;
  const track = pipe.querySelector('.xp-pipe__track');
  const stages = pipe.querySelectorAll('.xp-stage');
  const vertical = matchMedia('(max-width: 1100px)');
  const fit = () => {
    track.style.top = track.style.height = '';
    if (!vertical.matches || stages.length < 2) return;
    const base = pipe.getBoundingClientRect().top;
    const y = (el) => { const s = getComputedStyle(el, '::before'); return el.getBoundingClientRect().top - base + parseFloat(s.top) + parseFloat(s.marginTop) + 3.5; };
    const a = y(stages[0]), b = y(stages[stages.length - 1]);
    track.style.top = a + 'px'; track.style.height = (b - a) + 'px';
  };
  fit();
  addEventListener('resize', fit, { passive: true });
  document.fonts && document.fonts.ready.then(fit);
  if (!window.Site || Site.reduced) return;
  let seen = false;
  const sync = () => pipe.classList.toggle('is-playing', seen && !document.hidden);
  Site.whileVisible(pipe, (on) => { seen = on; sync(); });
  document.addEventListener('visibilitychange', sync);
})();
