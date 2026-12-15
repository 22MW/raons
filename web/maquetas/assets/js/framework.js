/* Raons · framework.js
   Vigente · 2026-12-15 · Primera versión. Sin dependencias.
   Menú móvil (Agencia, Menú mobile y Accesibilidad): <dialog> modal, foco atrapado por el navegador,
   foco devuelto al botón que lo abrió, se cierra con «Tancar», Esc o al elegir un enlace,
   y bloquea el scroll de la página mientras está abierto. */
(function () {
  'use strict';

  var desktop = window.matchMedia('(min-width: 1024px)');

  function initMenu(dialog) {
    var obridors = document.querySelectorAll('[aria-controls="' + dialog.id + '"][data-menu-obrir]');
    var tancar = dialog.querySelector('[data-menu-tancar]');
    var ultimObridor = null;

    function marcar(obert) {
      obridors.forEach(function (boto) {
        boto.setAttribute('aria-expanded', obert ? 'true' : 'false');
      });
      document.documentElement.classList.toggle('te-menu-obert', obert);
    }

    function obrir(event) {
      ultimObridor = event.currentTarget;
      dialog.showModal();
      marcar(true);
    }

    function tancarMenu() {
      if (dialog.open) {
        dialog.close();
      }
    }

    obridors.forEach(function (boto) {
      boto.addEventListener('click', obrir);
    });

    if (tancar) {
      tancar.addEventListener('click', tancarMenu);
    }

    // Esc dispara «close» de forma nativa; elegir un enlace también cierra.
    dialog.querySelectorAll('a[href]').forEach(function (enllac) {
      enllac.addEventListener('click', tancarMenu);
    });

    dialog.addEventListener('close', function () {
      marcar(false);
      if (ultimObridor && document.contains(ultimObridor)) {
        ultimObridor.focus();
      }
    });

    // Si la ventana pasa a desktop con el menú abierto, se cierra.
    desktop.addEventListener('change', function (event) {
      if (event.matches) {
        tancarMenu();
      }
    });
  }

  document.querySelectorAll('dialog.menu-mobil').forEach(initMenu);
})();
