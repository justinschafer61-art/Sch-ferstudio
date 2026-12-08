(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const hero = document.querySelector('[data-scroll-hero]');
  const process = document.querySelector('[data-scroll-process]');
  if (!hero && !process) return;
  const clamp = x => Math.max(0, Math.min(1, x));
  let frame = 0;
  let previousHero, previousProcess;
  function paint() {
    frame = 0;
    if (preference.matches) return;
    const viewport = window.innerHeight;
    if (hero) {
      const r = hero.getBoundingClientRect();
      const p = clamp((viewport * .92 - r.top) / (viewport * .92 + r.height));
      const distance = Math.min(23, r.height * .058);
      const value = ((p * 2 - 1) * distance).toFixed(2) + 'px';
      if (value !== previousHero) hero.style.setProperty('--hero-offset', value);
      previousHero = value;
    }
    if (process) {
      const r = process.getBoundingClientRect();
      const stack = window.innerWidth <= 580;
      const length = stack ? Math.max(viewport * .38, r.height * .9) : viewport * .51;
      const value = clamp((viewport * .76 - r.top) / length).toFixed(3);
      if (value !== previousProcess) process.style.setProperty('--process-progress', value);
      previousProcess = value;
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(paint); }
  document.documentElement.classList.add('studio-site-motion');
  paint();
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', queue, {passive:true});
})();
