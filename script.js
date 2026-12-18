// Feature 1: show and hide the mobile navigation menu.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}

// Feature 2: validate the contact form before showing a success message.
// This is a front-end demonstration; it does not send or store messages.
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const message = document.querySelector('#message').value.trim();

    document.querySelector('#name-error').textContent = name ? '' : 'Please enter your name.';
    document.querySelector('#email-error').textContent =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Please enter a valid email address.';
    document.querySelector('#message-error').textContent =
      message ? '' : 'Please write a message.';

    const isValid = name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && message;

    const feedback = document.querySelector('#form-feedback');
    if (isValid) {
      feedback.textContent = 'Thank you! Your form has passed validation.';
      contactForm.reset();
    } else {
      feedback.textContent = 'Please correct the fields marked above.';
    }
  });
}

// Feature 3: filter study resource cards by subject.
const resourceFilter = document.querySelector('#resource-filter');

if (resourceFilter) {
  resourceFilter.addEventListener('change', () => {
    const selectedCategory = resourceFilter.value;
    const cards = document.querySelectorAll('.resource-card');
    let visibleCount = 0;

    cards.forEach((card) => {
      const shouldShow = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    document.querySelector('#empty-message').hidden = visibleCount !== 0;
  });
}
