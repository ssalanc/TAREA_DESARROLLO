/* =====================================================
   formUI.js
   Solo manipula el DOM: aplica/quita clases visuales
   y muestra/oculta mensajes de error en el formulario.
===================================================== */
'use strict';

const FormUI = (() => {
  function markError(name, message) {
    const field = document.getElementById(name);
    const errEl = document.getElementById(`error-${name}`);

    if (field && field.type !== 'radio' && field.type !== 'checkbox') {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
    }
    if (errEl) errEl.textContent = message;
  }

  function markValid(name) {
    const field = document.getElementById(name);
    const errEl = document.getElementById(`error-${name}`);

    if (field && field.type !== 'radio' && field.type !== 'checkbox') {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    }
    if (errEl) errEl.textContent = '';
  }

  function clearAll(form) {
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.classList.remove('is-invalid', 'is-valid');
    });
    form.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
  }

  return { markError, markValid, clearAll };
})();
