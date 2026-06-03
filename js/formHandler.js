/* =====================================================
   formHandler.js
   Orquesta el formulario: depende de Validators y FormUI
   (ambos cargados antes que este archivo).

   Responsabilidades:
   - Validación completa al hacer submit
   - Validación en tiempo real (live) campo por campo
   - Mostrar mensaje de éxito personalizado
   - Reset completo del formulario
===================================================== */
/* global Validators, FormUI */
'use strict';

const FormHandler = (() => {
  const form       = document.getElementById('registration-form');
  const successBox = document.getElementById('success-message');
  const successTxt = document.getElementById('success-text');
  const btnNew     = document.getElementById('btn-new-registration');

  /* Los 5 campos del formulario */
  const FIELDS = ['nombre', 'email', 'password', 'nivel', 'terminos'];

  /* ---- Helpers internos ---- */

  function getValue(name) {
    const el = document.getElementById(name);
    return el ? el.value : '';
  }

  function checkField(name) {
    const ok = Validators.validate(name, getValue(name));
    ok
      ? FormUI.markValid(name)
      : FormUI.markError(name, Validators.errorFor(name));
    return ok;
  }

  /* ---- Validación completa (submit) ---- */

  function validateAll() {
    return FIELDS.reduce((allOk, name) => checkField(name) && allOk, true);
  }

  /* ---- Mensaje de éxito ---- */

  function showSuccess() {
    const nombre = document.getElementById('nombre').value.trim();
    const nivel  = document.querySelector('input[name="nivel"]:checked').value;

    form.classList.add('hidden');
    successBox.classList.remove('hidden');
    successTxt.textContent =
      `¡Hola, ${nombre}! Tu registro como estudiante de nivel ${nivel} fue recibido. Te contactaremos pronto.`;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ---- Reset completo ---- */

  function resetAll() {
    form.reset();
    FormUI.clearAll(form);
    successBox.classList.add('hidden');
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---- Validación en tiempo real ---- */

  function attachLiveValidation() {
    ['nombre', 'email', 'password'].forEach(name => {
      document.getElementById(name)
        ?.addEventListener('input', () => checkField(name));
    });

    document.querySelectorAll('input[name="nivel"]')
      .forEach(r => r.addEventListener('change', () => checkField('nivel')));

    document.getElementById('terminos')
      .addEventListener('change', () => checkField('terminos'));
  }

  /* ---- Init ---- */

  function init() {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (validateAll()) showSuccess();
    });

    form.addEventListener('reset', () => setTimeout(() => FormUI.clearAll(form), 0));
    btnNew.addEventListener('click', resetAll);
    attachLiveValidation();
  }

  return { init };
})();
