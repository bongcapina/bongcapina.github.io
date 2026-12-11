const form = document.querySelector('#message');
const button = form.querySelector('button[type="submit"]');
const feedback = document.querySelector('#contact-feedback');
const title = feedback.querySelector('h2');
const description = feedback.querySelector('p');
const thanks = feedback.querySelector('#formspree-thanks');
const thanksFrame = thanks.querySelector('iframe');
let pending = false;

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (pending) return;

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
    thanksFrame.src = thanksFrame.dataset.src;
    thanks.hidden = false;
    form.reset();
    title.textContent = 'Message submitted';
    description.textContent = 'Thanks for getting in touch. SourceU will follow up by email.';
  } catch {
    thanks.hidden = true;
    title.textContent = 'Submission could not be confirmed';
    description.textContent = 'Your message is still in the form. If the problem continues, call our Sydney office at +61 489 943 328.';
  } finally {
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    button.querySelector('.contact-submit-label').textContent = 'Find Out How';
    button.disabled = false;
    pending = false;
  }

  feedback.showModal();
});

feedback.addEventListener('close', () => {
  thanksFrame.removeAttribute('src');
  thanks.hidden = true;
  button.focus();
});
