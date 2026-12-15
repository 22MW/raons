/* Raons · demo.js — solo para framework-demo.html (no pasa al tema).
   Con ?menu=obert abre el menú móvil al cargar, para poder capturarlo. */
(function () {
  'use strict';
  if (new URLSearchParams(window.location.search).get('menu') === 'obert') {
    var boto = document.querySelector('[data-menu-obrir]');
    if (boto) {
      boto.click();
    }
  }
})();
