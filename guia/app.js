(() => {
  'use strict';

  const CLAVE = 'lmb-guia-progreso-v3';
  const TOTAL = 6;

  const $ = (selector, raiz = document) => raiz.querySelector(selector);
  const $$ = (selector, raiz = document) => Array.from(raiz.querySelectorAll(selector));

  function anunciar(texto) {
    const aviso = $('#aviso-copiado');
    if (!aviso) return;
    aviso.textContent = texto;
    aviso.classList.add('visible');
    clearTimeout(anunciar.temporizador);
    anunciar.temporizador = setTimeout(() => aviso.classList.remove('visible'), 2200);
  }

  function leerProgreso() {
    try {
      const valor = JSON.parse(localStorage.getItem(CLAVE) || '[]');
      return new Set(Array.isArray(valor) ? valor.filter((n) => Number.isInteger(n) && n >= 1 && n <= TOTAL) : []);
    } catch {
      return new Set();
    }
  }

  function guardarProgreso(hechos) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify([...hechos].sort((a, b) => a - b)));
    } catch {
      anunciar('No se pudo guardar el progreso en este navegador.');
    }
  }

  const casillas = $$('input[data-hecho]');
  const medidor = $('#medidor');
  const relleno = $('#medidor-relleno');
  const textoMedidor = $('#medidor-texto');
  const barraSuperior = $('#barra-progreso');
  let hechos = leerProgreso();

  function pintarProgreso() {
    const total = hechos.size;
    casillas.forEach((casilla) => {
      const numero = Number(casilla.dataset.hecho);
      casilla.checked = hechos.has(numero);
      const paso = casilla.closest('.paso');
      if (paso) paso.classList.toggle('completo', casilla.checked);
    });
    if (medidor) {
      medidor.setAttribute('aria-valuenow', String(total));
      relleno.style.width = `${(total / TOTAL) * 100}%`;
    }
    if (textoMedidor) {
      textoMedidor.textContent = total === TOTAL
        ? `${TOTAL} de ${TOTAL} pasos completados. Inicio revisado; continúa con el trabajo que necesites.`
        : `${total} de ${TOTAL} pasos completados`;
    }
    if (barraSuperior) barraSuperior.style.width = `${(total / TOTAL) * 100}%`;
  }

  casillas.forEach((casilla) => {
    casilla.addEventListener('change', () => {
      const numero = Number(casilla.dataset.hecho);
      if (casilla.checked) hechos.add(numero);
      else hechos.delete(numero);
      guardarProgreso(hechos);
      pintarProgreso();
      if (hechos.size === TOTAL) anunciar('Lista de inicio revisada. Estas marcas no aprueban el proyecto.');
    });
  });

  const reiniciar = $('#reiniciar');
  if (reiniciar) {
    reiniciar.addEventListener('click', () => {
      hechos = new Set();
      guardarProgreso(hechos);
      pintarProgreso();
      anunciar('Progreso reiniciado.');
    });
  }

  pintarProgreso();

  const pestañas = $$('[role="tab"][data-caso]');
  const paneles = $$('[role="tabpanel"]');

  function activarPestana(pestaña, moverFoco = false) {
    pestañas.forEach((otra) => {
      const activa = otra === pestaña;
      otra.setAttribute('aria-selected', String(activa));
      otra.tabIndex = activa ? 0 : -1;
      if (activa && moverFoco) otra.focus();
    });
    paneles.forEach((panel) => {
      panel.hidden = panel.id !== `caso-${pestaña.dataset.caso}`;
    });
  }

  pestañas.forEach((pestaña, indice) => {
    pestaña.tabIndex = pestaña.getAttribute('aria-selected') === 'true' ? 0 : -1;
    pestaña.addEventListener('click', () => activarPestana(pestaña));
    pestaña.addEventListener('keydown', (evento) => {
      const siguiente = { ArrowRight: indice + 1, ArrowLeft: indice - 1, Home: 0, End: pestañas.length - 1 }[evento.key];
      if (siguiente === undefined) return;
      evento.preventDefault();
      activarPestana(pestañas[(siguiente + pestañas.length) % pestañas.length], true);
    });
  });

  const botonMenu = $('#abrir-menu');
  const menuMovil = $('#menu-movil');

  function cerrarMenu() {
    if (!menuMovil || !botonMenu) return;
    menuMovil.hidden = true;
    botonMenu.setAttribute('aria-expanded', 'false');
  }

  if (botonMenu && menuMovil) {
    botonMenu.addEventListener('click', () => {
      const abierto = botonMenu.getAttribute('aria-expanded') === 'true';
      botonMenu.setAttribute('aria-expanded', String(!abierto));
      menuMovil.hidden = abierto;
      if (!abierto) $('a', menuMovil)?.focus();
    });
    $$('a', menuMovil).forEach((enlace) => enlace.addEventListener('click', cerrarMenu));
    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && !menuMovil.hidden) { cerrarMenu(); botonMenu.focus(); }
    });
  }

  const chips = $$('[data-filtro]');
  const agentes = $$('.agente');

  function filtrarAgentes(filtro) {
    let visibles = 0;
    agentes.forEach((agente) => {
      const coincide = filtro === 'todos' || (agente.dataset.necesidades || '').split(/\s+/).includes(filtro);
      agente.hidden = !coincide;
      if (coincide) visibles += 1;
    });
    chips.forEach((chip) => {
      const activo = chip.dataset.filtro === filtro;
      chip.classList.toggle('activo', activo);
      chip.setAttribute('aria-pressed', String(activo));
    });
    anunciar(visibles === 1 ? '1 agente para esta necesidad.' : `${visibles} agentes para esta necesidad.`);
  }

  chips.forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.classList.contains('activo')));
    chip.addEventListener('click', () => filtrarAgentes(chip.dataset.filtro));
  });

  async function copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      const focused = document.activeElement;
      const area = document.createElement('textarea');
      area.value = texto;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      let copiado = false;
      try { copiado = document.execCommand('copy'); } catch { /* Clipboard can be unavailable for local files. */ }
      finally { area.remove(); focused?.focus(); }
      return copiado;
    }
  }

  $$('.copiar').forEach((boton) => {
    boton.addEventListener('click', async () => {
      const origen = document.getElementById(boton.dataset.copiar);
      if (!origen) return;
      const copiado = await copiar(origen.textContent.trim());
      anunciar(copiado ? 'Comando copiado.' : 'No se pudo copiar. Selecciónalo a mano.');
    });
  });

  const secciones = $$('main section[id]');
  const enlacesNav = $$('.menu a, .menu-movil a');

  if ('IntersectionObserver' in window && secciones.length > 0) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = entrada.target.id;
        enlacesNav.forEach((enlace) => {
          const activo = enlace.getAttribute('href') === `#${id}`;
          enlace.classList.toggle('activo', activo);
          if (activo) enlace.setAttribute('aria-current', 'location');
          else enlace.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    secciones.forEach((seccion) => observador.observe(seccion));
  }
})();
