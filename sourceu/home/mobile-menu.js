const mobileMenu = document.querySelector('.mobile-header-menu');
const menuToggle = mobileMenu.querySelector('summary');

mobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) mobileMenu.open = false;
});

document.addEventListener('click', (event) => {
  if (!mobileMenu.contains(event.target)) mobileMenu.open = false;
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !mobileMenu.open) return;
  const focusWasInside = mobileMenu.contains(document.activeElement);
  mobileMenu.open = false;
  if (focusWasInside) menuToggle.focus();
});

window.matchMedia('(max-width: 1024px)').addEventListener('change', () => {
  mobileMenu.open = false;
});
