const form = document.querySelector('#message');
const submit = form.querySelector('button[type="submit"]');
const status = document.querySelector('#message-status');

form.addEventListener('submit', event => {
  event.preventDefault();
  status.textContent = 'Preview complete. To get in touch, call one of the offices listed below.';
});
submit.disabled = false;
