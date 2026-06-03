/* =====================================================
   main.js — Punto de entrada
   Inicializa todos los módulos cuando el DOM está listo.
   Orden de carga garantizado por los atributos defer
   en los <script> del HTML.
===================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  Navigation.init();
  CourseToggle.init();
  FormHandler.init();
  ScrollAnimator.init();
});
