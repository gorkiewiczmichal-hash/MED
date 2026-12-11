const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Otwórz menu' : 'Zamknij menu');
  primaryNav.classList.toggle('is-open', !isExpanded);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    primaryNav.classList.remove('is-open');
  }
});

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const fields = [
  {
    input: document.querySelector('#name'),
    error: document.querySelector('#name-error'),
    message: 'Podaj imię (co najmniej 2 znaki).',
    isValid: (value) => value.trim().length >= 2
  },
  {
    input: document.querySelector('#email'),
    error: document.querySelector('#email-error'),
    message: 'Wpisz poprawny adres e-mail.',
    isValid: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  },
  {
    input: document.querySelector('#message'),
    error: document.querySelector('#message-error'),
    message: 'Wiadomość powinna mieć co najmniej 10 znaków.',
    isValid: (value) => value.trim().length >= 10
  }
];

fields.forEach(({ input }) => {
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    document.querySelector(`#${input.id}-error`).textContent = '';
    formStatus.textContent = '';
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalidField;

  fields.forEach(({ input, error, message, isValid }) => {
    const valid = isValid(input.value);
    input.setAttribute('aria-invalid', String(!valid));
    error.textContent = valid ? '' : message;
    if (!valid && !firstInvalidField) firstInvalidField = input;
  });

  if (firstInvalidField) {
    formStatus.textContent = 'Sprawdź zaznaczone pola i spróbuj ponownie.';
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = 'Dziękujemy! Formularz demonstracyjny został poprawnie sprawdzony — wiadomość nie została wysłana.';
  contactForm.reset();
  fields.forEach(({ input }) => input.removeAttribute('aria-invalid'));
});

document.querySelector('#current-year').textContent = String(new Date().getFullYear());
