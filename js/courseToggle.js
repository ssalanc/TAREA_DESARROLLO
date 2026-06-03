/* =====================================================
   courseToggle.js
   Muestra u oculta el panel de detalles de cada curso.
   Usa data-target en el botón para identificar el panel.
===================================================== */
'use strict';

const CourseToggle = (() => {
  function toggle(targetId, btn) {
    const panel  = document.getElementById(targetId);
    const hidden = panel.classList.toggle('hidden');
    btn.textContent = hidden ? 'Ver más' : 'Ver menos';
    btn.setAttribute('aria-expanded', String(!hidden));
  }

  function init() {
    document.querySelectorAll('.btn-toggle').forEach(btn => {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', () => toggle(btn.dataset.target, btn));
    });
  }

  return { init };
})();
