/* =====================================================
   navigation.js
   Responsabilidades:
   - Abrir / cerrar menú hamburguesa en móvil
   - Clase "scrolled" en el header al bajar la página
   - Resaltar el enlace activo según la sección visible
===================================================== */
'use strict';

const Navigation = (() => {
  const header    = document.querySelector('.site-header');
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');
  const navLinks  = document.querySelectorAll('.nav-link');

  function openMenu() {
    mainNav.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    mainNav.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  function toggleMenu() {
    mainNav.classList.contains('open') ? closeMenu() : openMenu();
  }

  function updateScrollState() {
    header.classList.toggle('scrolled', window.scrollY > 10);

    const mid = window.scrollY + window.innerHeight / 2;
    document.querySelectorAll('section[id], footer[id]').forEach(section => {
      const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (link) {
        const inView = mid >= section.offsetTop && mid < section.offsetTop + section.offsetHeight;
        link.classList.toggle('active', inView);
      }
    });
  }

  function init() {
    hamburger.addEventListener('click', toggleMenu);
    navLinks.forEach(link => link.addEventListener('click', closeMenu));
    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
  }

  return { init };
})();
