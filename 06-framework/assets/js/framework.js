/* Raons · framework.js
   Vigente · 2026-12-15 · Sustituye a web/maquetas/assets/js/framework.js (mismo comportamiento, clases nuevas).
   Sin dependencias. Guía: 06-framework/framework-ui.md. Pasa tal cual al tema.
   1 Menú móvil · 2 Pestañas / acordeón · 3 Visor de proyecto · 4 Copiar enllaç (artículo) · 5 Gràfic de dades (Memòria) */

/* 1. Menú móvil (Agencia, Menú mobile y Accesibilidad): <dialog> modal, foco atrapado por el navegador,
   foco devuelto al botón que lo abrió; se cierra con «Tancar», Esc o al elegir un enlace; bloquea el scroll. */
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

    function tancarMenu() {
      if (dialog.open) {
        dialog.close();
      }
    }

    obridors.forEach(function (boto) {
      boto.addEventListener('click', function (event) {
        ultimObridor = event.currentTarget;
        dialog.showModal();
        marcar(true);
      });
    });

    if (tancar) {
      tancar.addEventListener('click', tancarMenu);
    }

    dialog.querySelectorAll('a[href]').forEach(function (enllac) {
      enllac.addEventListener('click', tancarMenu);
    });

    dialog.addEventListener('close', function () {
      marcar(false);
      if (ultimObridor && document.contains(ultimObridor)) {
        ultimObridor.focus();
      }
    });

    desktop.addEventListener('change', function (event) {
      if (event.matches) {
        tancarMenu();
      }
    });
  }

  document.querySelectorAll('dialog.menu-mobil').forEach(initMenu);
})();

/* 2. Pestañas (.pestanyes): en desktop, lista vertical (tablist, flechas, Inicio/Fin, activación al mover);
   en móvil, acordeón cerrado por defecto y sin autocierre (Paquete §9). Sin JS se ve todo. */
(function () {
  'use strict';

  var desktop = window.matchMedia('(min-width: 1024px)');

  function initPestanyes(arrel) {
    var pestanyes = Array.prototype.slice.call(arrel.querySelectorAll('[role="tab"]'));
    var elements = Array.prototype.slice.call(arrel.querySelectorAll('.pestanyes__element'));
    var il_lustracions = arrel.querySelectorAll('[data-pestanya-il-lustracio]');

    function cosDe(element) {
      return element.querySelector('.pestanyes__cos');
    }

    // Roles de panel solo en desktop: en móvil el cuerpo es la región de un acordeón.
    function aplicarRols() {
      elements.forEach(function (element, i) {
        var cos = cosDe(element);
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
        elements[i].classList.toggle('pestanyes__element--actiu', actiu);
      });
      il_lustracions.forEach(function (img) {
        img.classList.toggle('pestanyes__il-lustracio--activa', img.getAttribute('data-pestanya-il-lustracio') === elements[index].id);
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

    elements.forEach(function (element) {
      var boto = element.querySelector('.pestanyes__boto');
      if (!boto) { return; }
      boto.addEventListener('click', function () {
        var obert = !element.classList.contains('pestanyes__element--obert');
        element.classList.toggle('pestanyes__element--obert', obert);
        boto.setAttribute('aria-expanded', obert ? 'true' : 'false');
      });
    });

    arrel.classList.add('pestanyes--js');
    aplicarRols();
    desktop.addEventListener('change', aplicarRols);
  }

  document.querySelectorAll('[data-pestanyes]').forEach(initPestanyes);
})();

/* 3. Visor de proyecto: <dialog> único. Cada tarjeta es un enlace real a /projectes/[slug]/ (A01);
   con JS abre el visor y pone esa URL con History API. Esc, «Tancar» y el botón atrás cierran.
   Anterior / siguiente recorren en círculo (F05) las tarjetas de la lista desde la que se abrió.
   Entrada directa: ?projecte=[slug] abre el visor al cargar (en el tema, lo pinta el servidor). */
(function () {
  'use strict';

  var dialog = document.querySelector('[data-visor-dialog]');
  if (!dialog) { return; }

  var projectes = {};
  dialog.querySelectorAll('[data-visor-projecte]').forEach(function (article) {
    projectes[article.getAttribute('data-visor-projecte')] = article;
  });

  var comptador = dialog.querySelector('[data-visor-comptador]');
  var dadesBarra = dialog.querySelector('[data-visor-dades]');
  var anterior = dialog.querySelector('[data-visor-anterior]');
  var seguent = dialog.querySelector('[data-visor-seguent]');
  var copiar = dialog.querySelector('[data-visor-copiar]');
  var cos = dialog.querySelector('.visor__cos');

  var llista = [];
  var posicio = 0;
  var nomLlista = '';
  var origen = null;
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
    comptador.textContent = 'Projecte ' + (index + 1) + ' de ' + llista.length + (nomLlista ? ' · ' + nomLlista : '');
    var dades = article.querySelector('.visor__dades');
    dadesBarra.replaceChildren();
    if (dades) {
      dadesBarra.replaceChildren(dades.cloneNode(true));
    }
    anterior.hidden = llista.length < 2;
    seguent.hidden = llista.length < 2;
    cos.scrollTop = 0;
    var text = article.querySelector('.visor__text');
    if (text) { text.scrollTop = 0; }
    return targeta.getAttribute('href');
  }

  function obrir(targeta, opcions) {
    var contenidor = targeta.closest('[data-visor-llista]');
    llista = contenidor ? Array.prototype.slice.call(contenidor.querySelectorAll('a[data-visor]')) : [targeta];
    nomLlista = contenidor ? contenidor.getAttribute('data-visor-llista') : '';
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

  // «Copiar enllaç»: copia la URL del proyecto. Sin aviso visible: [pendiente] no está diseñado (Agencia, Puntos abiertos).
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

/* 4. Copiar enllaç ([data-copiar-enllac], «Compartir» del artículo): copia con la Clipboard API (Prompt §3) la URL
   del atributo o, si va vacío, la de la página. Sin aviso visible: [pendiente] el «Copiat» de la agencia no está
   decidido (Agencia, Puntos abiertos). El del visor (3) sigue con su propio botón. */
(function () {
  'use strict';

  document.addEventListener('click', function (event) {
    var boto = event.target.closest('[data-copiar-enllac]');
    if (!boto) { return; }
    var url = new URL(boto.getAttribute('data-copiar-enllac') || location.href, location.href).href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(function () {});
    }
  });
})();

/* 5. Gràfic de dades (Memòria, A10 y A20): dibuja el SVG de cada [data-grafic="donut|barres"] desde
   [data-grafic-valors] («52, 38, 27»: números separados por comas o punto y coma; decimales con punto).
   El dibujo es decorativo (aria-hidden): la cifra (.grafic__valor) y el texto ya están en el HTML (Agencia, Accesibilidad).
   Donut: base 100 si la cifra lleva «%» (el resto queda en el fondo del anillo); si no, la suma de los valores.
   Barras: alto proporcional al mayor. Si un valor no se puede leer o no cuadra, no se dibuja nada y el dato
   queda en texto (A20). Sin animación (DESIGN §7). Geometría en unidades del viewBox, como los SVG del paquete. */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var DONUT = { mida: 160, radi: 65, gruix: 30 };       // anillo de 80 a 50, como memoria-grafic-*.svg
  var BARRES = { amplada: 138, alcada: 102, gap: 17 };  // como memoria-grafic-pressupost.svg

  function llegir(text) {
    if (!text || !text.trim()) { return null; }
    var parts = text.split(/[;,]/);
    var valors = [];
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i].trim();
      if (!/^\d+(\.\d+)?$/.test(part)) { return null; }
      valors.push(parseFloat(part));
    }
    var suma = valors.reduce(function (a, b) { return a + b; }, 0);
    return suma > 0 ? valors : null;
  }

  function node(nom, atributs) {
    var el = document.createElementNS(NS, nom);
    Object.keys(atributs).forEach(function (clau) { el.setAttribute(clau, atributs[clau]); });
    return el;
  }

  function svg(amplada, alcada) {
    return node('svg', { class: 'grafic__dibuix', viewBox: '0 0 ' + amplada + ' ' + alcada, 'aria-hidden': 'true', focusable: 'false' });
  }

  function donut(valors, percentatge) {
    var suma = valors.reduce(function (a, b) { return a + b; }, 0);
    var base = percentatge ? 100 : suma;
    if (suma > base + 0.001) { return null; }
    var centre = DONUT.mida / 2;
    var dibuix = svg(DONUT.mida, DONUT.mida);
    var cercle = { cx: centre, cy: centre, r: DONUT.radi, 'stroke-width': DONUT.gruix };
    dibuix.appendChild(node('circle', Object.assign({ class: 'grafic__fons' }, cercle)));
    var segments = node('g', { transform: 'rotate(-90 ' + centre + ' ' + centre + ')' });
    var inici = 0;
    valors.forEach(function (valor) {
      segments.appendChild(node('circle', Object.assign({
        class: 'grafic__segment',
        pathLength: base,
        'stroke-dasharray': valor + ' ' + base,
        'stroke-dashoffset': -inici
      }, cercle)));
      inici += valor;
    });
    dibuix.appendChild(segments);
    return dibuix;
  }

  function barres(valors) {
    var maxim = Math.max.apply(null, valors);
    var amplada = (BARRES.amplada - BARRES.gap * (valors.length - 1)) / valors.length;
    var dibuix = svg(BARRES.amplada, BARRES.alcada);
    var grup = node('g', {});
    valors.forEach(function (valor, i) {
      var alcada = valor / maxim * BARRES.alcada;
      grup.appendChild(node('rect', {
        class: 'grafic__segment',
        x: i * (amplada + BARRES.gap),
        y: BARRES.alcada - alcada,
        width: amplada,
        height: alcada
      }));
    });
    dibuix.appendChild(grup);
    return dibuix;
  }

  document.querySelectorAll('[data-grafic]').forEach(function (figura) {
    var valors = llegir(figura.getAttribute('data-grafic-valors'));
    if (!valors) { return; }
    var xifra = figura.querySelector('.grafic__valor');
    var tipus = figura.getAttribute('data-grafic');
    var dibuix = null;
    if (tipus === 'donut') { dibuix = donut(valors, !!xifra && xifra.textContent.indexOf('%') !== -1); }
    if (tipus === 'barres') { dibuix = barres(valors); }
    if (dibuix) { figura.insertBefore(dibuix, figura.firstChild); }
  });
})();
