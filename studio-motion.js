(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || preference.matches) return;
  const targets = document.querySelectorAll('.reveal:not(.studio-with-portrait), [data-studio-motion]');
  if (!targets.length) return;
  const pending = new Set();
  const inset = () => Math.min(210, Math.max(50, Math.round(window.innerHeight * .24)));
  let observer;
  let frame = 0;
  function show(target,animate = true) {
    if (animate) target.classList.add('studio-motion-entered');
    target.classList.remove('studio-motion-pending');
    observer?.unobserve(target);
    pending.delete(target);
  }
  function observe() {
    observer?.disconnect();
    if (!pending.size) return;
    observer = new IntersectionObserver(entries => {
      entries.forEach(({isIntersecting,intersectionRatio,target}) => {
        if (isIntersecting && intersectionRatio >= .04) show(target);
      });
    }, {rootMargin:'0px 0px -'+inset()+'px 0px',threshold:.04});
    pending.forEach(target => observer.observe(target));
  }
  targets.forEach(target => {
    if (target.getBoundingClientRect().top < window.innerHeight - inset() || target.contains(document.activeElement)) return;
    pending.add(target);
    target.classList.add('studio-motion-pending');
    target.addEventListener('focusin',() => show(target,false),{once:true});
  });
  observe();
  window.addEventListener('resize',() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(observe);
  },{passive:true});
  preference.addEventListener?.('change',({matches}) => {
    if (matches) Array.from(pending).forEach(target => show(target,false));
  });
})();
