const approach = document.querySelector('[data-step-sequence]');
const steps = [...approach.children];
let timer;

function playSteps() {
  if (timer) return;
  let active = 0;
  approach.classList.add('is-playing');
  steps[active].classList.add('is-active');
  timer = setInterval(() => {
    steps[active].classList.remove('is-active');
    active = (active + 1) % steps.length;
    steps[active].classList.add('is-active');
  }, 2200);
}

function stopSteps() {
  clearInterval(timer);
  timer = undefined;
  approach.classList.remove('is-playing');
  steps.forEach(step => step.classList.remove('is-active'));
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let inView = false;
function syncPlayback() {
  if (inView && !reducedMotion.matches && !document.hidden) playSteps();
  else stopSteps();
}

new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncPlayback();
}, { threshold: .25 }).observe(approach);
reducedMotion.addEventListener('change', syncPlayback);
document.addEventListener('visibilitychange', syncPlayback);
