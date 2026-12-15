// Vigente · 2026-12-14 · Nuevo. Capturas de la skill screen-doc (sale de capturas-docs.mjs de AI Knowledge).
// Todo lo propio del proyecto va en config.json; aquí no hay rutas, direcciones ni datos de ningún proyecto.
// Normas: references/capturas.md, references/wordpress.md (solo escritorio de WordPress y 22MW Admin Kit).
//
// Se lanza con el lanzador: node lanzador.mjs capturas.mjs config.json [--prueba|--medir|--comprobar] [id…]
//
// Solo lectura sobre el sitio: páginas por GET, cambios solo en el navegador. Se bloquea cualquier envío
// (POST, PUT, PATCH, DELETE) y cualquier navegación con _wpnonce; las ventanas de confirmar del navegador
// se cancelan. Únicos cambios posibles en la base de datos, si la config los pide: el idioma del usuario de
// pruebas y las opciones que se copian antes y se devuelven después, siempre en un finally.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

// ---------------------------------------------------------------- Configuración efectiva

const TEMAS = { dia: 'dia', noche: 'noche' };
const PHP = /\b(Fatal error|Parse error|Warning|Notice|Deprecated)\b:?\s[^\n]*\bon line\b\s*\d+/;

function efectiva(config, opciones) {
  const c = structuredClone(config);
  const kit = c.adminKit?.activo === true;
  const wp = c.wordpress?.activo === true ? { barra: 32, sinBarra: true, menuPlegadoFijo: true, quitarPie: true, ...c.wordpress } : null;
  const tema = { modos: 'ninguno', ...(c.tema || {}) };
  if (!tema.aplicar && kit) tema.aplicar = { tipo: 'localStorage', clave: 'vfKitTheme', dia: 'light', noche: 'dark' };
  const limpieza = { ocultar: [], tapar: [], difuminar: [], subirArriba: [], reemplazos: [], ...(c.limpieza || {}) };
  if (wp?.quitarPie) limpieza.ocultar = [...limpieza.ocultar, '#wpfooter'];
  if (wp && limpieza.nombreUsuario === undefined) limpieza.nombreUsuario = { selector: '#wp-admin-bar-my-account .display-name', por: 'Alex' };
  if (kit && !c.limpieza?.subirArriba) limpieza.subirArriba = ['.vf-modal'];
  const medir = { apartados: null, ...(c.medir || {}) };
  if (!medir.apartados) medir.apartados = kit
    ? [{ titulo: 'h2', contenedor: '.vf-panel', nombre: 'h2.vf-panel' }, { titulo: 'h3', contenedor: '.vf-card', nombre: 'h3.vf-card' }]
    : [{ titulo: 'h1, h2, h3', contenedor: 'section, article', nombre: 'section' }];
  const salida = path.resolve(opciones.base, c.salida || '.');
  return {
    ...c, wp, kit, tema, limpieza, medir, salida,
    cabeceraFija: c.cabeceraFija ?? (kit ? '.vf-app__header' : null),
    aire: c.aire ?? 16,
    espera: c.espera ?? 2000,
    limite: c.limite ?? 100,
    limiteMinutos: c.limiteMinutos ?? 10,
    resto: c.resto ?? 120,
    animacion: c.animacion ? { tema: 'dia', marcar: false, ...c.animacion } : null,
    seguridad: { permitirEnvios: [], ...(c.seguridad || {}) },
    tamanos: (c.tamanos || []).map((t) => ({ escala: 2, ...t })),
  };
}

// Devuelve [errores, avisos]. Sin abrir el navegador.
function revisar(c, opciones) {
  const err = [], av = [];
  if (!['local', 'staging', 'produccion'].includes(c.entorno)) err.push('«entorno» debe ser local, staging o produccion');
  if (c.entorno === 'produccion' && !opciones.siProduccion) err.push('entorno de producción: solo con orden expresa y --si-produccion');
  const tmp = [os.tmpdir(), '/tmp', '/private/tmp', '/var/folders', '/private/var/folders'].map((p) => path.resolve(p));
  if (tmp.some((t) => c.salida === t || c.salida.startsWith(t + path.sep))) err.push(`la salida no puede estar en una carpeta temporal del sistema: ${c.salida}`);
  if (!c.tamanos.length) err.push('falta al menos un tamaño en «tamanos»');
  const nombresT = new Set();
  for (const t of c.tamanos) {
    if (!/^[a-z0-9-]+$/.test(t.nombre || '')) err.push(`tamaño sin nombre válido: ${JSON.stringify(t)}`);
    if (nombresT.has(t.nombre)) err.push(`tamaño repetido: ${t.nombre}`); nombresT.add(t.nombre);
    if (!(t.ancho > 0 && t.alto > 0)) err.push(`tamaño ${t.nombre}: falta ancho o alto`);
    if (t.escala < 2) av.push(`tamaño ${t.nombre}: escala ${t.escala}; las capturas van a doble resolución (2)`);
  }
  const lista = c.pantallas || [];
  if (!lista.length) err.push('falta la lista «pantallas»');
  const ids = new Set();
  let vistoPaso = false;
  for (const p of lista) {
    if (!/^[a-z0-9][a-z0-9-]*$/.test(p.id || '')) { err.push(`id no válido (minúsculas, números y guiones): ${p.id}`); continue; }
    if (ids.has(p.id)) err.push(`id repetido: ${p.id}`); ids.add(p.id);
    if (!p.url) err.push(`${p.id}: falta «url»`);
    else if (/_wpnonce/.test(p.url)) err.push(`${p.id}: la dirección lleva _wpnonce (haría una acción)`);
    if (p.tamanos) for (const n of p.tamanos) if (!nombresT.has(n)) err.push(`${p.id}: tamaño desconocido ${n}`);
    const esPaso = p.paso != null;
    if (esPaso && !/^paso-/.test(p.id)) err.push(`${p.id}: un paso a paso se llama paso-<tarea>-<n>`);
    if (esPaso && !p.marca) err.push(`${p.id}: un paso a paso necesita «marca»`);
    if (esPaso) vistoPaso = true; else if (vistoPaso) av.push(`${p.id}: va detrás de un paso a paso; los pasos van al final de la lista`);
    if (p.zona && !['arriba', 'selector', 'centro'].includes(p.zona.tipo || 'selector')) err.push(`${p.id}: zona.tipo debe ser arriba, selector o centro`);
    if (p.zona?.tipo === 'centro' && !p.zona.elemento) err.push(`${p.id}: zona centro necesita «elemento»`);
  }
  // Un id no puede parecer un trozo de otro (id-2): los nombres de archivo serían ambiguos.
  for (const a of ids) for (const b of ids) if (a !== b && new RegExp(`^${b}-\\d+$`).test(a)) err.push(`${a} parece un trozo de ${b}; cambia uno de los dos`);
  if (!['ninguno', 'alternar', 'dia', 'noche'].includes(c.tema.modos)) err.push('tema.modos debe ser ninguno, alternar, dia o noche');
  if (c.tema.modos !== 'ninguno' && !c.tema.aplicar) err.push('el día y la noche necesitan «tema.aplicar» (o adminKit.activo)');
  if (c.tema.aplicar && !['localStorage', 'prefers-color-scheme', 'clase'].includes(c.tema.aplicar.tipo)) err.push('tema.aplicar.tipo debe ser localStorage, prefers-color-scheme o clase');
  const ap = c.tema.aplicar;
  if (ap?.tipo === 'localStorage' && !(ap.clave && ap.dia != null && ap.noche != null)) err.push('tema.aplicar localStorage necesita clave, dia y noche');
  if (ap?.tipo === 'clase' && !ap.clase) err.push('tema.aplicar clase necesita «clase» (la que pone la noche)');
  if (c.animacion && c.tema.modos !== 'ninguno' && !TEMAS[c.animacion.tema]) err.push('animacion.tema debe ser dia o noche');
  const idi = c.wordpress?.idiomaUsuario;
  if (idi) {
    if (!c.wp) err.push('wordpress.idiomaUsuario necesita wordpress.activo');
    if (!c.sitio?.login) err.push('wordpress.idiomaUsuario necesita sitio.login');
    if (!/^[a-z]{2,3}(_[A-Za-z0-9]+)*$/.test(idi.cambiarA || '')) err.push('wordpress.idiomaUsuario.cambiarA no es un locale (por ejemplo, en_US)');
  }
  const ops = c.wordpress?.opcionesQueSeDevuelven || [];
  for (const o of ops) if (!/^[\w.-]+$/.test(o)) err.push(`nombre de opción no válido: ${o}`);
  if (idi || ops.length) {
    const b = c.wordpress?.baseDatos;
    if (!b || !['mysql', 'wp-cli'].includes(b.metodo)) err.push('para tocar idioma u opciones hace falta wordpress.baseDatos.metodo: mysql o wp-cli');
    else if (b.metodo === 'mysql' && !(b.mysql && b.base)) err.push('baseDatos mysql: faltan «mysql» (programa) y «base»');
    else if (b.metodo === 'wp-cli' && !b.ruta) err.push('baseDatos wp-cli: falta «ruta» (carpeta de WordPress)');
    if (b?.prefijo && !/^\w+$/.test(b.prefijo)) err.push('baseDatos.prefijo no válido');
  }
  if (opciones.prueba && !opciones.ids.length && !(c.prueba || []).length) err.push('modo prueba: di qué pantallas (id… o la lista «prueba» de la config)');
  for (const i of [...opciones.ids, ...(opciones.prueba && !opciones.ids.length ? c.prueba || [] : [])]) if (!ids.has(i)) err.push(`no hay ninguna pantalla con id ${i}`);
  return [err, av];
}

// Qué pantallas se hacen y en qué modo. El modo va por la posición en la lista completa (no cambia al filtrar).
function plan(c, opciones) {
  const pedidos = opciones.ids.length ? opciones.ids : (opciones.prueba ? c.prueba || [] : []);
  const ancho = Math.max(2, String(c.pantallas.length).length);
  return c.pantallas.map((p, pos) => {
    let tema = null;
    if (c.tema.modos === 'alternar') tema = pos % 2 === 0 ? 'dia' : 'noche';
    else if (c.tema.modos === 'dia' || c.tema.modos === 'noche') tema = c.tema.modos;
    if (c.animacion && tema) tema = c.animacion.tema;
    const base = c.animacion ? `${String(pos + 1).padStart(ancho, '0')}-${p.id}` : p.id;
    return { ...p, pos, tema, base, num: p.paso ?? (Number(p.id.split('-').pop()) || '') };
  }).filter((p) => !pedidos.length || pedidos.includes(p.id));
}

const carpetaDe = (c, opciones, t) => path.join(c.salida, opciones.prueba ? 'prueba' : '', c.tamanos.length > 1 ? t.nombre : '');
const nombre = (p, n, total) => `${p.base}${total > 1 ? '-' + n : ''}${p.tema ? '-' + p.tema : ''}.png`;

export async function comprobar({ config, opciones, log }) {
  const c = efectiva(config, opciones);
  const [err, av] = revisar(c, opciones);
  for (const a of av) log('AVISO: ' + a);
  if (err.length) { for (const e of err) log('ERROR: ' + e); return false; }
  log(`Configuración correcta · entorno ${c.entorno} · salida ${c.salida}`);
  log(`Modo: ${opciones.medir ? 'medir' : opciones.prueba ? 'prueba' : 'tanda'}${c.animacion ? ' · animación' : ''} · límite ${c.limite} capturas y ${c.limiteMinutos} min`);
  for (const t of c.tamanos) {
    const lista = plan(c, opciones).filter((p) => !p.tamanos || p.tamanos.includes(t.nombre));
    log(`${t.nombre} · ${t.ancho} × ${t.alto} a ×${t.escala} → ${path.relative(c.salida, carpetaDe(c, opciones, t)) || '.'}/ · ${lista.length} pantalla(s)`);
    for (const p of lista) log(`  ${nombre(p, 1, 1)}${p.max === 1 || c.animacion || ['arriba', 'centro'].includes(p.zona?.tipo || (p.zona ? 'selector' : 'arriba')) ? '' : ' (o en trozos)'}${p.marca ? ' · marca ' + p.num : ''}`);
  }
  return true;
}

// ---------------------------------------------------------------- Base de datos (solo idioma y opciones)

function baseDatos(c) {
  const b = c.wordpress?.baseDatos;
  if (!b) return null;
  const run = (q) => {
    const env = { ...process.env, ...(b.entorno || {}) };
    let bin, args;
    if (b.metodo === 'mysql') {
      bin = b.mysql;
      args = [...(b.defaultsFile ? [`--defaults-extra-file=${b.defaultsFile}`] : []), ...(b.usuario ? ['-u' + b.usuario] : []),
        ...(b.socket ? ['--socket=' + b.socket] : []), ...(b.host ? ['-h', b.host] : []), '-N', b.base, '-e', q];
    } else {
      bin = b.wp || 'wp';
      args = ['db', 'query', q, '--skip-column-names', '--path=' + b.ruta];
    }
    try { return execFileSync(bin, args, { env, stdio: ['ignore', 'pipe', 'pipe'] }).toString().trim(); }
    catch (e) { throw new Error(`base de datos (${b.metodo}): ${String(e.stderr || e.message).split('\n').find((l) => l.trim()) || 'error'}`); }
  };
  let pre = b.prefijo;
  const prefijo = () => {
    if (pre) return pre;
    if (b.metodo === 'wp-cli') { pre = execFileSync(b.wp || 'wp', ['db', 'prefix', '--path=' + b.ruta], { env: { ...process.env, ...(b.entorno || {}) } }).toString().trim(); }
    if (!/^\w+$/.test(pre || '')) throw new Error('no sé el prefijo de las tablas: ponlo en wordpress.baseDatos.prefijo');
    return pre;
  };
  const hex = (s) => { if (!/^[0-9A-F]*$/.test(s)) throw new Error('valor inesperado de la base de datos'); return s; };
  return {
    leerMeta(uid, clave) {
      const t = prefijo() + 'usermeta';
      const n = run(`SELECT COUNT(*) FROM ${t} WHERE user_id=${uid} AND meta_key='${clave}'`);
      return n === '0' ? null : hex(run(`SELECT HEX(meta_value) FROM ${t} WHERE user_id=${uid} AND meta_key='${clave}' LIMIT 1`));
    },
    ponerMeta(uid, clave, valor, existe) {
      const t = prefijo() + 'usermeta';
      if (existe) run(`UPDATE ${t} SET meta_value='${valor}' WHERE user_id=${uid} AND meta_key='${clave}'`);
      else run(`INSERT INTO ${t} (user_id, meta_key, meta_value) VALUES (${uid}, '${clave}', '${valor}')`);
    },
    devolverMeta(uid, clave, antes) {
      const t = prefijo() + 'usermeta';
      if (antes === null) run(`DELETE FROM ${t} WHERE user_id=${uid} AND meta_key='${clave}'`);
      else run(`UPDATE ${t} SET meta_value=UNHEX('${hex(antes)}') WHERE user_id=${uid} AND meta_key='${clave}'`);
    },
    leerOpcion(o) {
      const t = prefijo() + 'options';
      const n = run(`SELECT COUNT(*) FROM ${t} WHERE option_name='${o}'`);
      return n === '0' ? null : hex(run(`SELECT HEX(option_value) FROM ${t} WHERE option_name='${o}'`));
    },
    devolverOpcion(o, antes) {
      const t = prefijo() + 'options';
      if (antes === null) run(`DELETE FROM ${t} WHERE option_name='${o}'`);
      else run(`UPDATE ${t} SET option_value=UNHEX('${hex(antes)}') WHERE option_name='${o}'`);
    },
  };
}

// ---------------------------------------------------------------- Ayudas dentro de la página

// Se instala en cada página cargada. Todo lo que hace es solo en el navegador.
export function ayudas() { // exportada solo para probarla sin sitio
  const BOTONES = 'button, a, input[type=submit], input[type=button], [role=button]';
  const doc = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY }; };
  const texto = (e) => (e.textContent || e.value || '').trim().replace(/\s+/g, ' ');
  const lista = (d, raiz = document) => {
    const r = d.donde ? raiz.querySelector(d.donde) : raiz;
    if (!r) return [];
    let els = [...r.querySelectorAll(d.selector || BOTONES)];
    if (d.texto != null) els = els.filter((e) => texto(e) === d.texto);
    if (d.textoRegex) { const re = new RegExp(d.textoRegex, 'i'); els = els.filter((e) => re.test(texto(e))); }
    if (d.contiene) els = els.filter((e) => e.querySelector(d.contiene));
    if (d.primerNivel) els = els.filter((e) => !(e.parentElement && e.parentElement.closest(d.selector)));
    return els;
  };
  const uno = (d, raiz) => lista(d, raiz)[d.indice || 0] || null;
  const desc = (d) => [d.selector, d.texto != null ? `«${d.texto}»` : '', d.textoRegex ? `/${d.textoRegex}/` : ''].filter(Boolean).join(' ');
  const textos = (fn) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (w.nextNode()) fn(w.currentNode); };
  const tapar = (s) => s.replace(/[^-\s]/g, '•');
  window.__sd = {
    zona(z) {
      const tipo = z ? z.tipo || 'selector' : 'arriba';
      if (tipo === 'arriba') return { top: 0, bottom: 10 };
      if (tipo === 'centro') {
        const el = uno(z.elemento);
        if (!el) return { error: 'no encuentro el elemento para centrar: ' + desc(z.elemento) };
        const r = doc(el); return { centro: (r.top + r.bottom) / 2 };
      }
      const els = lista(z), i = z.indice || 0, h = z.hasta ?? i;
      if (!els[i] || !els[h]) return { error: `no encuentro la zona ${desc(z)} n.º ${i}${h !== i ? '-' + h : ''} (hay ${els.length})` };
      let top = doc(els[i]).top; const bottom = doc(els[h]).bottom;
      if (z.desde) {
        const d = uno(z.desde, els[i]);
        if (!d) return { error: 'no encuentro el inicio de la zona: ' + desc(z.desde) };
        top = doc(d).top - (z.margen ?? 16);
      }
      const cortes = [];
      for (const s of z.cortes || []) for (const e of document.querySelectorAll(s)) {
        const y = doc(e).top - 8; if (y > top + 1 && y < bottom - 1) cortes.push(Math.round(y));
      }
      return { top, bottom, cortes: [...new Set(cortes)].sort((a, b) => a - b) };
    },
    clic(d) { const el = uno(d); if (!el) return false; el.click(); return true; },
    marcar(d, num) {
      const el = uno(d); if (!el) return false;
      el.style.setProperty('outline', '3px solid #ff5a1f', 'important');
      el.style.setProperty('outline-offset', '4px', 'important');
      let fijo = false; for (let p = el; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).position === 'fixed') { fijo = true; break; }
      const r = el.getBoundingClientRect(), b = document.createElement('span');
      b.textContent = String(num);
      b.style.cssText = `position:${fijo ? 'fixed' : 'absolute'};z-index:2147483647;width:28px;height:28px;border-radius:50%;background:#ff5a1f;color:#fff;font:700 15px/28px system-ui,sans-serif;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,.3)`;
      b.style.left = (r.left + (fijo ? 0 : scrollX) - 18) + 'px'; b.style.top = (r.top + (fijo ? 0 : scrollY) - 18) + 'px';
      if (String(num) !== '') document.body.appendChild(b);
      return true;
    },
    limpiar(l, extra) {
      for (const s of l.ocultar) document.querySelectorAll(s).forEach((e) => e.style.setProperty('display', 'none', 'important'));
      if (l.nombreUsuario) {
        const n = ((document.querySelector(l.nombreUsuario.selector) || {}).textContent || '').trim();
        if (n.length > 2) textos((t) => { if (t.nodeValue.includes(n)) t.nodeValue = t.nodeValue.split(n).join(l.nombreUsuario.por); });
      }
      for (const s of l.tapar) document.querySelectorAll(s).forEach((e) => { if ('value' in e && e.value) e.value = tapar(e.value); else e.textContent = tapar(e.textContent); });
      document.querySelectorAll('input').forEach((i) => { if (/[•*]{4,}/.test(i.value)) i.value = tapar(i.value); }); // claves medio tapadas: enteras
      textos((t) => { if (/[•*]{4,}-[•*\w]{2,}/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/[•*]{4,}[-•*\w]*/g, tapar); });
      for (const r of l.reemplazos) { const re = new RegExp(r.de, 'g'); textos((t) => { t.nodeValue = t.nodeValue.replace(re, r.a); }); }
      for (const s of [...l.difuminar, ...(extra.difuminar || [])]) document.querySelectorAll(s).forEach((e) => { e.style.filter = 'blur(14px)'; });
      for (const s of l.subirArriba) document.querySelectorAll(s).forEach((v) => [v, ...v.querySelectorAll('*')].forEach((e) => {
        if (e !== document.scrollingElement && e !== document.body && e.scrollHeight > e.clientHeight) e.scrollTop = 0;
      }));
      if (document.activeElement) document.activeElement.blur();
    },
    cabecera(sel) { const h = sel && document.querySelector(sel); return h ? Math.round(h.getBoundingClientRect().height) : 0; },
    barra() { const b = document.getElementById('wpadminbar'); return b ? Math.round(b.getBoundingClientRect().height) : 0; },
    tieneTexto(re) { return new RegExp(re).test(document.body.innerText); },
    medir(apartados) {
      const filas = [];
      for (const a of apartados) for (const c of document.querySelectorAll(a.contenedor)) {
        const t = c.querySelector(a.titulo);
        if (!t || t.closest(a.contenedor) !== c) continue;
        const r = doc(c);
        filas.push({ arriba: Math.round(r.top), alto: Math.round(r.bottom - r.top), nombre: a.nombre || `${a.titulo} en ${a.contenedor}`, titulo: texto(t).slice(0, 70) });
      }
      filas.sort((x, y) => x.arriba - y.arriba || y.alto - x.alto);
      return { alto: document.documentElement.scrollHeight, filas };
    },
  };
}

// ---------------------------------------------------------------- Captura

export default async ({ browser, sitio, config, opciones, log }) => {
  const c = efectiva(config, opciones);
  const [err, av] = revisar(c, opciones);
  for (const a of av) log('AVISO: ' + a);
  if (err.length) throw new Error('configuración:\n  ' + err.join('\n  '));
  const lista = plan(c, opciones);
  const db = baseDatos(c);
  const idi = c.wordpress?.idiomaUsuario;
  const ops = c.wordpress?.opcionesQueSeDevuelven || [];
  const inicio = Date.now();
  let hechas = 0, uid = null, localeAntes, opsAntes = {}, cambiado = false;
  const medidas = [];

  // Un contexto por tamaño, a doble resolución, con el idioma de la captura. Envíos bloqueados tras entrar.
  async function abrir(t) {
    const barra = c.wp ? (t.barra ?? c.wp.barra) : 0;  // alto de la barra de WordPress
    const recorte = c.wp?.sinBarra ? barra : 0;          // la ventana crece lo que se recorta arriba (y = barra)
    const ctx = await browser.newContext({
      ignoreHTTPSErrors: true, viewport: { width: t.ancho, height: t.alto + recorte }, deviceScaleFactor: t.escala,
      isMobile: !!t.movil, hasTouch: !!t.movil, locale: c.idioma?.navegador || 'es-ES',
    });
    const page = await ctx.newPage();
    const estado = { errores: [], consola: [], bloqueados: [] };
    page.on('pageerror', (e) => estado.errores.push(e.message.split('\n')[0].slice(0, 160)));
    page.on('console', (m) => { if (m.type() === 'error') estado.consola.push(m.text().slice(0, 160)); });
    page.on('dialog', (d) => { estado.bloqueados.push(`ventana ${d.type()} cancelada`); (d.type() === 'beforeunload' ? d.accept() : d.dismiss()).catch(() => {}); });
    if (sitio.login) { await sitio.login(page); await page.waitForTimeout(1000); }
    const permitir = c.seguridad.permitirEnvios.map((r) => new RegExp(r));
    await ctx.route('**/*', (route) => {
      const r = route.request(), m = r.method(), u = r.url();
      const envio = !['GET', 'HEAD', 'OPTIONS'].includes(m);
      const accion = r.isNavigationRequest() && /[?&]_wpnonce=/.test(u);
      if ((envio || accion) && !permitir.some((re) => re.test(u + ' ' + (r.postData() || '')))) {
        estado.bloqueados.push(`${m} ${u.replace(/^https?:\/\/[^/]+/, '').split('?')[0]}`);
        return route.abort();
      }
      return route.continue();
    });
    await page.goto(sitio.url + '/', { waitUntil: 'domcontentloaded' }); // mismo origen para el tema por localStorage
    return { ctx, page, estado, barra, recorte };
  }

  // Carga una pantalla con su tema, el CSS de WordPress y las ayudas. Devuelve la cabecera fija.
  async function cargar(page, p, barra) {
    const ap = c.tema.aplicar;
    if (p.tema && ap?.tipo === 'localStorage') await page.evaluate(([k, v]) => localStorage.setItem(k, v), [ap.clave, ap[p.tema]]);
    if (ap?.tipo === 'prefers-color-scheme') await page.emulateMedia({ colorScheme: p.tema === 'noche' ? 'dark' : 'light' });
    const url = /^https?:\/\//.test(p.url) ? p.url : sitio.url + (p.url.startsWith('/') ? '' : '/') + p.url;
    const resp = await page.goto(url, { waitUntil: 'networkidle' });
    if (resp && resp.status() >= 400) throw new Error(`la página responde ${resp.status()}`);
    if (c.wp?.menuPlegadoFijo) {
      await page.addStyleTag({ content: `#adminmenuwrap { position: fixed !important; top: ${barra}px !important; bottom: auto !important; }` });
      await page.evaluate(() => { document.body.classList.add('folded'); window.dispatchEvent(new Event('resize')); });
    }
    if (p.tema && ap?.tipo === 'clase') await page.evaluate(([sel, cn, on]) => document.querySelector(sel || 'html')?.classList.toggle(cn, on), [ap.elemento, ap.clase, p.tema === 'noche']);
    await page.evaluate(ayudas);
    if (c.wp && barra) {
      const real = await page.evaluate(() => window.__sd.barra());
      if (real && real !== barra) log(`AVISO: la barra de WordPress mide ${real} px y la config dice ${barra}`);
    }
    await page.waitForTimeout(p.espera ?? c.espera); // gráficos con animación
    return page.evaluate((s) => window.__sd.cabecera(s), c.cabeceraFija);
  }

  async function capturar({ page, estado, barra, recorte }, t, p) {
    estado.errores.length = 0; estado.consola.length = 0; estado.bloqueados.length = 0;
    const carpeta = carpetaDe(c, opciones, t);
    fs.mkdirSync(carpeta, { recursive: true });
    // Fuera los archivos anteriores de esta pantalla (los trozos pueden cambiar de número).
    const viejo = new RegExp(`^${p.base}(-\\d+)?(-dia|-noche)?\\.png$`);
    for (const f of fs.readdirSync(carpeta)) if (viejo.test(f)) fs.unlinkSync(path.join(carpeta, f));
    const cab = await cargar(page, p, barra);
    if (p.abrir) {
      if (!(await page.evaluate((d) => window.__sd.clic(d), p.abrir))) throw new Error('no encuentro lo que hay que abrir');
      if (p.abrir.espera) await page.waitForSelector(p.abrir.espera, { timeout: 15000 });
      await page.waitForTimeout(p.abrir.pausa ?? 800);
    }
    for (const r of p.rellenar || []) await page.locator(r.selector).first().fill(String(r.valor)); // solo en el navegador; no se envía
    await page.evaluate(([l, x]) => window.__sd.limpiar(l, x), [c.limpieza, { difuminar: p.difuminar }]);
    if (p.marca && (!c.animacion || c.animacion.marcar)) {
      if (!(await page.evaluate(([d, n]) => window.__sd.marcar(d, n), [p.marca, p.num]))) throw new Error('no encuentro lo que hay que marcar');
    }
    const z = await page.evaluate((zz) => window.__sd.zona(zz), p.zona || null);
    if (z.error) throw new Error(z.error);
    const libre = barra + cab + c.aire; // desde arriba de la ventana, lo que tapan la barra y la cabecera fija
    const clip = { x: 0, y: recorte, width: t.ancho, height: t.alto };
    const tomar = async (destino) => { // desplaza, captura y devuelve el desplazamiento real
      if (hechas >= c.limite) throw new Error(`límite de ${c.limite} capturas por tanda (regla 17)`);
      if (Date.now() - inicio > c.limiteMinutos * 60000) throw new Error(`límite de ${c.limiteMinutos} minutos por tanda (regla 17)`);
      await page.evaluate((v) => { window.scrollTo(0, Math.max(0, v)); window.dispatchEvent(new Event('scroll')); }, destino);
      await page.waitForTimeout(400);
      await page.evaluate(() => document.activeElement && document.activeElement.blur());
      const sy = await page.evaluate(() => scrollY);
      const f = `${p.base}-${archivos.length + 1}.png`;
      await page.screenshot({ path: path.join(carpeta, f), clip });
      archivos.push(f); hechas++;
      return sy;
    };
    const archivos = [];
    if (z.centro != null) await tomar(z.centro - (barra + cab + recorte + t.alto) / 2); // el elemento hacia la mitad de lo visible
    else {
      const max = c.animacion ? 1 : p.max;
      let ini = z.top; const tramos = [];
      for (const k of [...(z.cortes || []), z.bottom]) { tramos.push([ini, k]); ini = k + 8; }
      for (const [t0, t1] of tramos) {
        let y = t0, nt = 0;
        while (y < t1 - 1 && !(nt > 0 && t1 - y < c.resto) && !(max && archivos.length >= max)) { // un resto corto no se captura
          nt++;
          const sy = await tomar(y - libre);
          const fin = Math.min(t1, sy + recorte + t.alto - c.aire);
          if (fin <= y) break;
          y = fin;
        }
      }
    }
    // Nombres finales: id[-n][-dia|-noche].png (sin número si es una sola).
    const finales = archivos.map((f, k) => { const n = nombre(p, k + 1, archivos.length); fs.renameSync(path.join(carpeta, f), path.join(carpeta, n)); return n; });
    // Comprobaciones de cada captura: si algo falla, se para.
    const problemas = [];
    if (await page.evaluate((re) => window.__sd.tieneTexto(re), PHP.source)) problemas.push('aviso de PHP en la página');
    if (estado.errores.length) problemas.push('errores de JavaScript: ' + [...new Set(estado.errores)].slice(0, 3).join(' | '));
    if (problemas.length) { // no se deja ninguna captura mala
      for (const f of finales) fs.rmSync(path.join(carpeta, f), { force: true });
      throw new Error(problemas.join(' · '));
    }
    const extra = [];
    if (estado.consola.length) extra.push(`consola: ${[...new Set(estado.consola)].slice(0, 2).join(' | ')}`);
    if (estado.bloqueados.length) extra.push(`bloqueado: ${[...new Set(estado.bloqueados)].slice(0, 3).join(', ')}`);
    log(`${t.nombre} · ${p.id}${p.tema ? ' · ' + p.tema : ''} · ${finales.join(', ')}${extra.length ? ' · AVISO ' + extra.join(' · ') : ''}`);
  }

  async function medir(s, t) {
    const vistas = new Set();
    for (const p of lista) {
      if (vistas.has(p.url) || (p.tamanos && !p.tamanos.includes(t.nombre))) continue;
      vistas.add(p.url);
      const cab = await cargar(s.page, { ...p, tema: p.tema && 'dia' }, s.barra);
      const m = await s.page.evaluate((a) => window.__sd.medir(a), c.medir.apartados);
      medidas.push(`== ${c.tamanos.length > 1 ? t.nombre + ' · ' : ''}${p.id} · barra ${s.barra} · cabecera ${cab} · alto ${m.alto}`);
      medidas.push('  arriba   alto  contenedor  título');
      for (const f of m.filas) medidas.push(`${String(f.arriba).padStart(6)} ${String(f.alto).padStart(6)}  ${f.nombre}  ${f.titulo}`);
      medidas.push('');
      log(`medida · ${t.nombre} · ${p.id} · ${m.filas.length} apartado(s)`);
    }
  }

  let sesion = null;
  try {
    for (const [i, t] of c.tamanos.entries()) {
      const deTamano = lista.filter((p) => !p.tamanos || p.tamanos.includes(t.nombre));
      if (!deTamano.length) continue;
      sesion = await abrir(t);
      if (i === 0 && !opciones.medir && (idi || ops.length)) {
        // Copia de lo que se puede cambiar, antes de tocar nada. Se devuelve en el finally.
        await sesion.page.goto(sitio.url + '/wp-admin/', { waitUntil: 'networkidle' });
        uid = Number(await sesion.page.evaluate(() => window.userSettings && window.userSettings.uid));
        if (!Number.isInteger(uid) || uid < 1) throw new Error('no sé el id del usuario de pruebas');
        for (const o of ops) opsAntes[o] = db.leerOpcion(o);
        if (idi) {
          localeAntes = db.leerMeta(uid, 'locale');
          log(`Idioma del usuario antes: ${localeAntes === null ? '(sin fila)' : Buffer.from(localeAntes, 'hex').toString() || '(el del sitio)'}; se pone ${idi.cambiarA}`);
          cambiado = true;
          db.ponerMeta(uid, 'locale', idi.cambiarA, localeAntes !== null);
        }
      }
      if (opciones.medir) await medir(sesion, t);
      else for (const p of deTamano) {
        try { await capturar(sesion, t, p); }
        catch (e) { throw new Error(`${t.nombre} · ${p.id}: ${e.message.split('\n')[0]}`); }
      }
      await sesion.ctx.close(); sesion = null;
    }
    if (opciones.medir) {
      fs.mkdirSync(c.salida, { recursive: true });
      fs.writeFileSync(path.join(c.salida, 'medidas.txt'), medidas.join('\n'));
      log(`Medidas en ${path.join(c.salida, 'medidas.txt')}`);
    } else log(`Hecho: ${hechas} captura(s) en ${opciones.prueba ? path.join(c.salida, 'prueba') : c.salida}`);
  } finally {
    if (sesion) await sesion.ctx.close().catch(() => {});
    // Devolver lo cambiado y comprobar que quedó como estaba.
    const quedo = [];
    if (cambiado) {
      try { db.devolverMeta(uid, 'locale', localeAntes); quedo.push(`idioma ${db.leerMeta(uid, 'locale') === localeAntes ? 'igual que antes' : 'DISTINTO, revísalo'}`); }
      catch (e) { quedo.push('NO SE PUDO DEVOLVER EL IDIOMA: ' + e.message); process.exitCode = 1; }
    }
    for (const o of Object.keys(opsAntes)) {
      try { db.devolverOpcion(o, opsAntes[o]); quedo.push(`${o} ${db.leerOpcion(o) === opsAntes[o] ? 'igual que antes' : 'DISTINTA, revísala'}`); }
      catch (e) { quedo.push(`NO SE PUDO DEVOLVER ${o}: ${e.message}`); process.exitCode = 1; }
    }
    if (quedo.length) log('Base de datos: ' + quedo.join(' · '));
  }
};
