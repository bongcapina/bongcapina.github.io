const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

for (const sequence of document.querySelectorAll('[data-step-sequence]')) {
  const steps = [...sequence.children];
  const buttons = steps.map(step => step.querySelector('button.how-number'));
  const hasControls = buttons.some(Boolean);
  let timer;
  let active = 0;
  let inView = false;

  function selectStep(index) {
    active = index;
    steps.forEach((step, position) => {
      const selected = position === active;
      step.classList.toggle('is-active', selected);
      buttons[position]?.setAttribute('aria-pressed', String(selected));
    });
  }

  function syncPlayback() {
    clearInterval(timer);
    const autoplay = inView && !reducedMotion.matches && !document.hidden;
    sequence.classList.toggle('is-playing', autoplay);
    if (autoplay) {
      selectStep(active);
      timer = setInterval(() => selectStep((active + 1) % steps.length), 2200);
    } else if (!hasControls) {
      active = 0;
      steps.forEach(step => step.classList.remove('is-active'));
    }
  }

  buttons.forEach((button, index) => button?.addEventListener('click', () => {
    selectStep(index);
    syncPlayback();
  }));

  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }, { threshold: .25 }).observe(sequence);
  reducedMotion.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
}
