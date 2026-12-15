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

/* Serveis «Què fem» (Home): en desktop pestañas verticales (tablist, flechas arriba/abajo, Inicio/Fin,
   activación automática); en móvil acordeón cerrado por defecto y sin autocierre (Prompt §9).
   Sin JS se ve todo. La misma estructura sirve a las dos vistas: .servei--actiu (desktop) y .servei--obert (móvil). */
(function () {
  'use strict';

  var desktop = window.matchMedia('(min-width: 1024px)');

  function initServeis(arrel) {
    var pestanyes = Array.prototype.slice.call(arrel.querySelectorAll('[role="tab"]'));
    var serveis = Array.prototype.slice.call(arrel.querySelectorAll('.servei'));
    var il_lustracions = arrel.querySelectorAll('.serveis__il-lustracio');

    function cosDe(servei) {
      return servei.querySelector('.servei__cos');
    }

    // Roles de panel solo en desktop: en móvil el cuerpo es la región de un acordeón.
    function aplicarRols() {
      serveis.forEach(function (servei, i) {
        var cos = cosDe(servei);
        if (desktop.matches) {
          cos.setAttribute('role', 'tabpanel');
          cos.setAttribute('aria-labelledby', pestanyes[i].id);
          cos.setAttribute('tabindex', '0');
        } else {
          cos.removeAttribute('role');
          cos.removeAttribute('aria-labelledby');
          cos.removeAttribute('tabindex');
        }
      });
    }

    function activar(index, ambFocus) {
      pestanyes.forEach(function (pestanya, i) {
        var actiu = i === index;
        pestanya.setAttribute('aria-selected', actiu ? 'true' : 'false');
        pestanya.tabIndex = actiu ? 0 : -1;
        serveis[i].classList.toggle('servei--actiu', actiu);
      });
      il_lustracions.forEach(function (img) {
        img.classList.toggle('serveis__il-lustracio--activa', img.getAttribute('data-servei') === serveis[index].id);
      });
      if (ambFocus) {
        pestanyes[index].focus();
      }
    }

    pestanyes.forEach(function (pestanya, i) {
      pestanya.addEventListener('click', function () {
        activar(i, false);
      });
      pestanya.addEventListener('keydown', function (event) {
        var nou = null;
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') { nou = (i + 1) % pestanyes.length; }
        if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { nou = (i - 1 + pestanyes.length) % pestanyes.length; }
        if (event.key === 'Home') { nou = 0; }
        if (event.key === 'End') { nou = pestanyes.length - 1; }
        if (nou !== null) {
          event.preventDefault();
          activar(nou, true);
        }
      });
    });

    serveis.forEach(function (servei) {
      var boto = servei.querySelector('.servei__boto');
      if (!boto) { return; }
      boto.addEventListener('click', function () {
        var obert = !servei.classList.contains('servei--obert');
        servei.classList.toggle('servei--obert', obert);
        boto.setAttribute('aria-expanded', obert ? 'true' : 'false');
      });
    });

    arrel.classList.add('serveis--js');
    aplicarRols();
    desktop.addEventListener('change', aplicarRols);
  }

  document.querySelectorAll('[data-serveis]').forEach(initServeis);
})();

/* Visor de proyecto (Home): <dialog> único. Cada tarjeta es un enlace real a /projectes/[slug]/;
   con JS abre el visor y pone esa URL con History API. Esc, «Tancar» y el botón atrás cierran.
   Anterior / siguiente recorren, en círculo, los proyectos del servicio desde el que se abrió.
   Entrada directa (A01): ?projecte=[slug] abre el visor al cargar. */
(function () {
  'use strict';

  var dialog = document.querySelector('[data-visor-dialog]');
  if (!dialog) { return; }

  var projectes = {};
  dialog.querySelectorAll('[data-visor-projecte]').forEach(function (article) {
    projectes[article.getAttribute('data-visor-projecte')] = article;
  });

  var comptador = dialog.querySelector('[data-visor-comptador]');
  var dadesCapcalera = dialog.querySelector('[data-visor-dades]');
  var anterior = dialog.querySelector('[data-visor-anterior]');
  var seguent = dialog.querySelector('[data-visor-seguent]');
  var copiar = dialog.querySelector('[data-visor-copiar]');
  var cos = dialog.querySelector('.visor__cos');

  var llista = [];        // tarjetas del servicio actual
  var posicio = 0;
  var servei = '';
  var origen = null;      // tarjeta que abrió el visor (recibe el foco al cerrar)
  var ambHistoria = false;

  function mostrar(index) {
    posicio = index;
    var targeta = llista[index];
    var slug = targeta.getAttribute('data-visor');
    Object.keys(projectes).forEach(function (clau) {
      projectes[clau].hidden = clau !== slug;
    });
    var article = projectes[slug];
    var titol = article.querySelector('.visor__titol');
    dialog.setAttribute('aria-labelledby', titol.id);
    comptador.textContent = 'Projecte ' + (index + 1) + ' de ' + llista.length + (servei ? ' · ' + servei : '');
    dadesCapcalera.replaceChildren(article.querySelector('.visor__dades').cloneNode(true));
    // Recorrido circular: el Figma no tiene estado desactivado ([pendiente] confirmar con la agencia).
    anterior.disabled = llista.length < 2;
    seguent.disabled = llista.length < 2;
    cos.scrollTop = 0;
    var text = article.querySelector('.visor__text');
    if (text) { text.scrollTop = 0; }
    return targeta.getAttribute('href');
  }

  function obrir(targeta, opcions) {
    var contenidor = targeta.closest('.projectes__llista');
    var serveiArticle = targeta.closest('[data-servei-nom]');
    llista = contenidor ? Array.prototype.slice.call(contenidor.querySelectorAll('[data-visor]')) : [targeta];
    servei = serveiArticle ? serveiArticle.getAttribute('data-servei-nom') : '';
    origen = opcions.origen || null;
    var href = mostrar(llista.indexOf(targeta));
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('te-visor-obert');
    }
    if (opcions.historia) {
      history.pushState({ visor: href }, '', href);
      ambHistoria = true;
    }
  }

  function canviar(index) {
    var href = mostrar(index);
    if (ambHistoria) {
      history.replaceState({ visor: href }, '', href);
    }
  }

  document.addEventListener('click', function (event) {
    var targeta = event.target.closest('a[data-visor]');
    if (!targeta || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) { return; }
    event.preventDefault();
    obrir(targeta, { historia: true, origen: targeta });
  });

  dialog.querySelector('[data-visor-tancar]').addEventListener('click', function () {
    dialog.close();
  });

  anterior.addEventListener('click', function () {
    canviar((posicio - 1 + llista.length) % llista.length);
  });

  seguent.addEventListener('click', function () {
    canviar((posicio + 1) % llista.length);
  });

  // «Copiar enllaç»: copia la URL del proyecto. Sin aviso visible: [pendiente] la agencia no lo ha diseñado.
  copiar.addEventListener('click', function () {
    var url = new URL(llista[posicio].getAttribute('href'), location.href).href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(function () {});
    }
  });

  dialog.addEventListener('close', function () {
    document.documentElement.classList.remove('te-visor-obert');
    if (ambHistoria) {
      ambHistoria = false;
      if (history.state && history.state.visor) {
        history.back();
      }
    }
    if (origen && document.contains(origen)) {
      origen.focus();
    }
  });

  // Botón atrás del navegador: cierra el visor sin volver a tocar el historial.
  window.addEventListener('popstate', function () {
    if (dialog.open) {
      ambHistoria = false;
      dialog.close();
    }
  });

  var directe = new URLSearchParams(location.search).get('projecte');
  if (directe) {
    var primera = document.querySelector('a[data-visor="' + CSS.escape(directe) + '"]');
    if (primera) {
      obrir(primera, { historia: false, origen: null });
    }
  }
})();
