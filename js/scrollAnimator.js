/* =====================================================
   scrollAnimator.js
   Agrega la clase "visible" a los elementos con "fade-in"
   cuando entran al viewport usando IntersectionObserver.
===================================================== */
'use strict';

const ScrollAnimator = (() => {
  const SELECTOR = '.course-card, .stat-card, .form-fieldset, .section-header';

  function init() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );

    document.querySelectorAll(SELECTOR).forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  return { init };
})();
