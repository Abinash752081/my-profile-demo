(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navItems = [...document.querySelectorAll('.nav-link')];
  const sections = [...document.querySelectorAll('main section[id]')];
  const photo = document.querySelector('.profile-photo');
  const photoFrame = document.querySelector('.photo-frame');
  const form = document.querySelector('.contact-form');
  const status = document.querySelector('.form-status');

  document.querySelector('#current-year').textContent = new Date().getFullYear();

  // Keep the frame empty until the supplied portrait has loaded successfully.
  const showLoadedPhoto = () => photoFrame.classList.add('has-photo');
  photo.addEventListener('load', showLoadedPhoto);
  photo.addEventListener('error', () => photoFrame.classList.remove('has-photo'));
  // Cached images can finish before a deferred script registers its load handler.
  if (photo.complete && photo.naturalWidth > 0) showLoadedPhoto();

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navLinks.classList.toggle('is-open', !isOpen);
  });

  navItems.concat([...document.querySelectorAll('.nav-contact')]).forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
    });
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.id;
        navItems.forEach((link) => {
          const active = link.getAttribute('href') === `#${currentId}`;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach((section) => activeObserver.observe(section));
  } else {
    document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    fields.forEach((field) => field.removeAttribute('aria-invalid'));
    const invalid = fields.filter((field) => !field.checkValidity());

    if (invalid.length) {
      invalid.forEach((field) => field.setAttribute('aria-invalid', 'true'));
      status.textContent = `Please check ${invalid.length === 1 ? 'the highlighted field' : 'the highlighted fields'} and try again.`;
      status.className = 'form-status is-error';
      invalid[0].focus();
      return;
    }

    status.textContent = 'Your message looks good. This portfolio has no sending service configured, so nothing was sent.';
    status.className = 'form-status is-success';
  });

  form.querySelectorAll('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) field.removeAttribute('aria-invalid');
    });
  });
})();
