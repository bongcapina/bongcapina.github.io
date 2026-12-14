const form = document.querySelector('#message');
const button = form.querySelector('button[type="submit"]');
const feedback = document.querySelector('#contact-feedback');
const submitError = document.querySelector('#contact-submit-error');
const requiredFields = [...form.querySelectorAll('[required]')];
const messages = {
  name: 'Enter your name.',
  email: 'Enter your email address.',
  message: 'Enter a message.'
};

function validateField(field) {
  const message = !field.value.trim() ? messages[field.name]
    : field.validity.typeMismatch ? 'Enter a valid email address.' : '';
  field.setCustomValidity(message);
  const error = document.getElementById(field.getAttribute('aria-describedby'));
  error.textContent = message || field.validationMessage;
  error.hidden = field.validity.valid;
  if (field.validity.valid) field.removeAttribute('aria-invalid');
  else field.setAttribute('aria-invalid', 'true');
}

requiredFields.forEach(field => field.addEventListener('input', () => {
  if (field.hasAttribute('aria-invalid')) validateField(field);
}));

let pending = false;

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending) return;
  requiredFields.forEach(validateField);
  const firstInvalid = requiredFields.find(field => !field.validity.valid);
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }
  submitError.hidden = true;

  pending = true;
  button.disabled = true;
  form.setAttribute('aria-busy', 'true');
  button.querySelector('.contact-submit-label').textContent = 'Sending…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    const result = await response.json();
    if (!response.ok || result.ok === false || result.errors?.length) {
      throw new Error('Submission rejected');
    }
    form.reset();
    feedback.showModal();
  } catch {
    submitError.textContent = 'Submission could not be confirmed. Your message is still in the form. Please try again or call +61 489 943 328.';
    submitError.hidden = false;
  } finally {
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    button.querySelector('.contact-submit-label').textContent = 'Find Out How';
    button.disabled = false;
    pending = false;
  }

});

feedback.addEventListener('close', () => {
  button.focus();
});

// The enhanced form uses inline validation instead of browser-owned tooltips.
form.noValidate = true;
