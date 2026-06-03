/* =====================================================
   validators.js
   Funciones puras de validación: no tocan el DOM.
   Solo contiene las reglas de los 5 inputs del formulario.
===================================================== */
'use strict';

const Validators = (() => {
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const rules = {
    nombre: {
      test:    v => v.trim().length >= 3,
      message: 'El nombre debe tener al menos 3 caracteres.',
    },
    email: {
      test:    v => EMAIL_RE.test(v),
      message: 'Ingresa un correo electrónico válido.',
    },
    password: {
      test:    v => v.length >= 8,
      message: 'La contraseña debe tener al menos 8 caracteres.',
    },
    nivel: {
      test:    () => !!document.querySelector('input[name="nivel"]:checked'),
      message: 'Por favor, selecciona tu nivel de experiencia.',
    },
    terminos: {
      test:    () => document.getElementById('terminos').checked,
      message: 'Debes aceptar los términos y condiciones.',
    },
  };

  function validate(name, value) {
    return rules[name] ? rules[name].test(value) : true;
  }

  function errorFor(name) {
    return rules[name]?.message ?? 'Campo inválido.';
  }

  return { validate, errorFor };
})();
