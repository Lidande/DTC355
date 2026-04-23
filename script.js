
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const notice = document.querySelector('#form-notice');
    if (notice) {
      notice.classList.add('show');
      notice.textContent = 'Demo submitted. In a live version, this form could connect to Formspree, Netlify Forms, or a custom backend.';
    }
    form.reset();
  });
}
