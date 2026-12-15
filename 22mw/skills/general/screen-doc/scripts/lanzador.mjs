// Vigente · 2026-12-14 · Nuevo. Lanzador de la skill screen-doc (sale de run-chrome.mjs de las capturas de AI Knowledge).
// Abre Chrome con Playwright, sin ventana, usando el lanzador base (~/.claude/tools/playwright) y, si la
// configuración lo pide, entra en WordPress con el usuario de pruebas de su .env. El .env se lee al ejecutar:
// nunca se escribe, se copia ni se enseña.
//
// Uso (desde temp/capturas-<tarea>/ del proyecto):
//   node lanzador.mjs capturas.mjs config.json [--caso NOMBRE] [--prueba] [--medir] [--comprobar] [--si-produccion] [id…]
//     --caso NOMBRE     si config.json tiene varios casos («casos»), cuál se usa
//     --prueba          capturas de prueba en prueba/ (las id dadas o la lista «prueba» de la config)
//     --medir           solo mide las pantallas y escribe medidas.txt; no captura
//     --comprobar       solo revisa la configuración y enseña lo que haría; no abre el navegador
//     --si-produccion   necesario si la config dice "entorno": "produccion" (solo con orden expresa)
//     id…               solo esas pantallas
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const log = (...a) => console.log(...a);
const salir = (msg) => { console.error('ERROR: ' + msg); process.exit(2); };
const casa = (p) => (p && p.startsWith('~') ? path.join(os.homedir(), p.slice(1)) : p);

// --- Argumentos ---
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const caso = (() => { const i = args.indexOf('--caso'); return i >= 0 ? args[i + 1] : null; })();
const libres = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--caso');
const [script, cfgRuta, ...ids] = libres;
if (!script || !cfgRuta) salir('Uso: node lanzador.mjs capturas.mjs config.json [--caso NOMBRE] [--prueba] [--medir] [--comprobar] [id…]');
for (const f of flags) if (!['--caso', '--prueba', '--medir', '--comprobar', '--si-produccion'].includes(f)) salir('opción desconocida: ' + f);

// --- Configuración ---
const cfgAbs = path.resolve(cfgRuta);
let config;
try { config = JSON.parse(fs.readFileSync(cfgAbs, 'utf8')); } catch (e) { salir(`no puedo leer ${cfgAbs}: ${e.message}`); }
if (config.casos) {
  if (!caso) salir('la configuración tiene varios casos; elige uno con --caso: ' + Object.keys(config.casos).join(', '));
  if (!config.casos[caso]) salir(`no existe el caso «${caso}». Hay: ${Object.keys(config.casos).join(', ')}`);
  config = config.casos[caso];
}
const opciones = {
  ids, prueba: flags.has('--prueba'), medir: flags.has('--medir'), comprobar: flags.has('--comprobar'),
  siProduccion: flags.has('--si-produccion'), base: path.dirname(cfgAbs),
};
if (opciones.prueba && opciones.medir) salir('--prueba y --medir no van juntos');

const mod = await import(pathToFileURL(path.resolve(script)));
if (opciones.comprobar) {
  if (typeof mod.comprobar !== 'function') salir('el script no tiene modo comprobar');
  const ok = await mod.comprobar({ config, opciones, log });
  process.exit(ok ? 0 : 1);
}

// --- Lanzador base de Playwright ---
const carpeta = casa(config.lanzador?.carpeta || process.env.LMB_PLAYWRIGHT || '~/.claude/tools/playwright');
const pw = path.join(carpeta, 'node_modules', 'playwright', 'index.mjs');
if (!fs.existsSync(pw)) salir(`no encuentro Playwright en ${carpeta} (falta node_modules/playwright). Revisa «lanzador.carpeta».`);
const { chromium } = await import(pathToFileURL(pw));

// Usuario de pruebas: solo si hace falta entrar, y solo en memoria.
const entrar = config.sitio?.login === true;
let env = {};
if (entrar) {
  const envRuta = path.join(carpeta, '.env');
  if (!fs.existsSync(envRuta)) salir(`hace falta el .env del lanzador base (${carpeta}) con el usuario de pruebas`);
  env = Object.fromEntries(fs.readFileSync(envRuta, 'utf8').split('\n')
    .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
    .map((l) => l.split(/=(.*)/s).slice(0, 2).map((x) => x.trim())));
  if (!env.WP_USER || !env.WP_PASS) salir('el .env del lanzador base no tiene WP_USER y WP_PASS');
}
const url = String(config.sitio?.url || env.WP_URL || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(url)) salir('falta «sitio.url» (o WP_URL en el .env del lanzador)');
if (entrar && env.WP_URL && env.WP_URL.replace(/\/+$/, '') !== url) log('AVISO: el .env del lanzador es de otro sitio; la entrada puede fallar.');

// Entrada en WordPress: wp-login.php o un login propio (por defecto, el de AuthGate, como el lanzador base).
const propio = { usuario: '#authgate-c-login-user', clave: '#authgate-c-login-pass', enviar: 'form.authgate__form button[type=submit]', espera: 2500, ...(config.sitio?.loginPropio || {}) };
async function login(page) {
  for (let i = 0; i < 3; i++) {
    try {
      await page.goto(`${url}/wp-login.php`);
      if (await page.locator('#user_login').count()) {
        await page.fill('#user_login', env.WP_USER); await page.fill('#user_pass', env.WP_PASS);
        await Promise.all([page.waitForURL((u) => !u.href.includes('wp-login')), page.click('#wp-submit')]);
      } else if (env.WP_LOGIN_PATH) {
        await page.goto(`${url}${env.WP_LOGIN_PATH}`);
        await page.fill(propio.usuario, env.WP_USER); await page.fill(propio.clave, env.WP_PASS);
        await page.waitForTimeout(propio.espera); // antispam por tiempo
        await page.locator(propio.enviar).first().click();
        await page.waitForTimeout(3000);
      }
      if (!(await page.context().cookies()).some((c) => c.name.startsWith('wordpress_logged_in'))) throw new Error('no se ha podido entrar con el usuario de pruebas');
      return;
    } catch (e) { if (i === 2) throw new Error('entrada fallida: ' + e.message.split('\n')[0]); await page.waitForTimeout(4000); }
  }
}

const browser = await chromium.launch({ channel: config.lanzador?.canal ?? 'chrome', headless: true });
try {
  await mod.default({ browser, sitio: { url, login: entrar ? login : null }, config, opciones, log });
} catch (e) {
  console.error('FALLO: ' + e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
