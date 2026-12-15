const backToTop = document.querySelector('.back-to-top');
function syncBackToTop() {
  backToTop.hidden = window.scrollY < 400;
}
backToTop.addEventListener('click', () => {
  document.querySelector('header .logo').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
window.addEventListener('scroll', syncBackToTop, {passive:true});
syncBackToTop();
