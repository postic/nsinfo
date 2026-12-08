
/* ==========================================
   MAIN MENU
========================================== */

(() => {

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (!toggle || !nav) return;

  // ========================================
  // FIND DROPDOWN ITEMS
  // ========================================

  const expandedItems = Array.from(
    nav.querySelectorAll('li')
  ).filter(item => {
    return item.querySelector(':scope > ul');
  });

  // ========================================
  // HELPERS
  // ========================================

  function isMobileMenu() {
    return window.getComputedStyle(toggle).display !== 'none';
  }

  function closeSubmenus() {

    expandedItems.forEach(item => {

      item.classList.remove('submenu-open');

      const button = item.querySelector(
        ':scope > .submenu-toggle'
      );

      if (button) {
        button.setAttribute('aria-expanded', 'false');
      }

    });

  }

  function closeMenu() {

    nav.classList.remove('open');

    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Отвори мени');

    closeSubmenus();

  }

  function openMenu() {

    nav.classList.add('open');

    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Затвори мени');

  }

  // ========================================
  // INITIALIZE DROPDOWN BUTTONS
  // ========================================

  expandedItems.forEach((item, index) => {

    const link = item.querySelector(':scope > a');
    const submenu = item.querySelector(':scope > ul');

    if (!link || !submenu) return;

    // Prevent duplicate buttons.
    if (item.querySelector(':scope > .submenu-toggle')) {
      return;
    }

    // Unique submenu ID.
    if (!submenu.id) {
      submenu.id = `main-submenu-${index + 1}`;
    }

    link.setAttribute('aria-haspopup', 'true');

    // Create a separate arrow button.
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'submenu-toggle';

    button.setAttribute('aria-label', `Отвори подмени: ${link.textContent.trim()}`);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', submenu.id);

    button.innerHTML = `
      <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
    `;

    // Insert button immediately after parent link.
    link.insertAdjacentElement('afterend', button);

    // ======================================
    // SUBMENU BUTTON CLICK
    // ======================================

    button.addEventListener('click', event => {

      event.preventDefault();
      event.stopPropagation();

      const isOpen = item.classList.contains('submenu-open');

      // Close other submenus at the same level.
      Array.from(item.parentElement.children).forEach(sibling => {

        if (sibling === item) return;

        if (sibling.querySelector(':scope > ul')) {

          sibling.classList.remove('submenu-open');

          const siblingButton = sibling.querySelector(
            ':scope > .submenu-toggle'
          );

          siblingButton?.setAttribute('aria-expanded', 'false');

        }

      });

      // Toggle current submenu.
      item.classList.toggle('submenu-open', !isOpen);

      button.setAttribute(
        'aria-expanded',
        String(!isOpen)
      );

      button.setAttribute(
        'aria-label',
        `${!isOpen ? 'Затвори' : 'Отвори'} подмени: ${link.textContent.trim()}`
      );

    });

  });

  // ========================================
  // HAMBURGER TOGGLE
  // ========================================

  toggle.addEventListener('click', () => {

    if (nav.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }

  });

  // ========================================
  // CLOSE AFTER SELECTING A LINK
  // ========================================

  nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      if (!isMobileMenu()) return;

      // Parent links navigate normally.
      // Submenu links also close the mobile menu.
      closeMenu();

    });

  });

  // ========================================
  // CLOSE WHEN CLICKING OUTSIDE
  // ========================================

  document.addEventListener('click', event => {

    if (!isMobileMenu()) return;

    if (
      nav.classList.contains('open') &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      closeMenu();
    }

  });

  // ========================================
  // CLOSE WITH ESCAPE
  // ========================================

  document.addEventListener('keydown', event => {

    if (event.key !== 'Escape') return;

    if (!isMobileMenu()) return;

    const openSubmenu = nav.querySelector(
      '.submenu-open'
    );

    if (openSubmenu) {

      const button = openSubmenu.querySelector(
        ':scope > .submenu-toggle'
      );

      openSubmenu.classList.remove('submenu-open');

      button?.setAttribute('aria-expanded', 'false');
      button?.focus();

      return;
    }

    if (nav.classList.contains('open')) {

      closeMenu();
      toggle.focus();

    }

  });

  // ========================================
  // RESET WHEN RETURNING TO DESKTOP
  // ========================================

  window.addEventListener('resize', () => {

    if (!isMobileMenu()) {
      closeMenu();
    }

  });

})();


/* ==========================================
   SEARCH
========================================== */

(() => {

  const search = document.querySelector('.search-button');

  if (!search) return;

  search.addEventListener('click', () => {

    const term = window.prompt('Унесите појам за претрагу:');

    if (term) {

      alert(
        'Ово је статичка демонстрација. Претрага ће бити повезана када се дода систем за садржај.'
      );

    }

  });

})();


/* ==========================================
   HERO SLIDER
========================================== */

document.querySelectorAll('.hero-slider').forEach(slider => {

  // Prevent duplicate initialization.
  if (slider.dataset.sliderInitialized) {
    return;
  }

  const slides = Array.from(
    slider.querySelectorAll(':scope > .hero-slider-item')
  );

  // No slider needed for one slide.
  if (slides.length <= 1) {
    return;
  }

  slider.dataset.sliderInitialized = 'true';

  slider.setAttribute('role', 'region');
  slider.setAttribute('aria-roledescription', 'carousel');
  slider.setAttribute('aria-label', 'Главни банер');

  let currentSlide = 0;
  let timer = null;

  const interval = 5000;

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // ========================================
  // DOT NAVIGATION
  // ========================================

  const controls = document.createElement('div');
  controls.className = 'hero-slider-controls';

  const dots = document.createElement('div');
  dots.className = 'hero-slider-dots';

  const dotButtons = slides.map((slide, index) => {

    const dot = document.createElement('button');

    dot.type = 'button';
    dot.className = 'hero-slider-dot';

    dot.setAttribute(
      'aria-label',
      `Прикажи слајд ${index + 1}`
    );

    dot.addEventListener('click', () => {
      showSlide(index);
      restartTimer();
    });

    dots.appendChild(dot);

    return dot;

  });

  controls.appendChild(dots);
  slider.appendChild(controls);

  // ========================================
  // SHOW SLIDE
  // ========================================

  function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

      const active = i === currentSlide;

      slide.classList.toggle('is-active', active);

      slide.setAttribute(
        'aria-hidden',
        String(!active)
      );

    });

    dotButtons.forEach((dot, i) => {

      const active = i === currentSlide;

      dot.classList.toggle('is-active', active);

      if (active) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }

    });

  }

  // ========================================
  // AUTOPLAY
  // ========================================

  function stopTimer() {

    if (timer) {
      clearInterval(timer);
      timer = null;
    }

  }

  function startTimer() {

    if (reducedMotion || document.hidden) {
      return;
    }

    stopTimer();

    timer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, interval);

  }

  function restartTimer() {

    stopTimer();

    if (
      !slider.matches(':hover') &&
      !slider.contains(document.activeElement)
    ) {
      startTimer();
    }

  }

  // ========================================
  // PAUSE ON HOVER
  // ========================================

  slider.addEventListener('mouseenter', stopTimer);

  slider.addEventListener('mouseleave', () => {

    if (!slider.contains(document.activeElement)) {
      startTimer();
    }

  });

  // ========================================
  // PAUSE ON KEYBOARD FOCUS
  // ========================================

  slider.addEventListener('focusin', stopTimer);

  slider.addEventListener('focusout', event => {

    if (!slider.contains(event.relatedTarget)) {
      startTimer();
    }

  });

  // ========================================
  // PAUSE WHEN TAB IS HIDDEN
  // ========================================

  document.addEventListener('visibilitychange', () => {

    if (document.hidden) {
      stopTimer();
    } else {
      startTimer();
    }

  });

  // ========================================
  // INITIALIZE
  // ========================================

  showSlide(0);
  startTimer();

});


/* ==========================================
   BACK TO TOP
========================================== */

(() => {

  // Prevent duplicate initialization.
  if (document.querySelector('.back-to-top')) {
    return;
  }

  const button = document.createElement('button');

  button.type = 'button';
  button.className = 'back-to-top';

  button.setAttribute(
    'aria-label',
    'Повратак на врх странице'
  );

  button.innerHTML = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 14l7-7 7 7" />
    </svg>
  `;

  document.body.appendChild(button);

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const scrollThreshold = 400;

  function updateButton() {

    button.classList.toggle(
      'is-visible',
      window.scrollY > scrollThreshold
    );

  }

  window.addEventListener('scroll', updateButton, {
    passive: true
  });

  button.addEventListener('click', () => {

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth'
    });

  });

  updateButton();

})();


/* ==========================================
   IMPORTANT POPUP
========================================== */

(() => {

  const popup = document.getElementById('important-popup');

  if (!popup) return;

  const closeButton = popup.querySelector(
    '.important-popup__close'
  );

  const confirmButton = popup.querySelector(
    '.important-popup__confirm'
  );

  const overlay = popup.querySelector(
    '.important-popup__overlay'
  );

  const storageKey = 'informatika_important_notice_v1';

  // Check if the notice has already been read.
  if (localStorage.getItem(storageKey) === 'read') {
    return;
  }

  // Show popup.
  function showPopup() {

    popup.classList.add('is-visible');
    popup.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

  }

  // Close popup without confirming that it was read.
  function closePopup() {

    popup.classList.remove('is-visible');
    popup.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

  }

  // Close button.
  closeButton?.addEventListener('click', closePopup);

  // Close by clicking the overlay.
  overlay?.addEventListener('click', closePopup);

  // Confirm that the notice has been read.
  confirmButton?.addEventListener('click', () => {

    localStorage.setItem(storageKey, 'read');

    closePopup();

  });

  // Display popup.
  showPopup();

})();
