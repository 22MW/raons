import path from 'node:path';
import { promises as fs } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { calcularManifiesto } from './manifiesto.mjs';
export const VERSION_ACTUAL = '0.4.1';

const INCLUIR = ['.kilo/agents', '.kilo/skills', '.kilo/command', '.kilo/commands', '.vscode/tasks.json', 'sistema-lmb', 'vendor', 'guia', 'AGENTS.md', 'kilo.example.jsonc', 'abrir-panel.bat',
  ...['index.html', 'app.js', 'styles.css', 'logo.svg', 'renderers.js', 'servidor.mjs'].map((name) => `tools/panel/${name}`),
  'tools/mcp/lmb-server.mjs', 'tools/project-data.mjs', 'tools/encargos-kilo.mjs', 'tools/proyecto-local.mjs', 'tools/design-qa.mjs',
  'tools/design-qa/package.json', 'tools/design-qa/package-lock.json', 'tools/design-upstreams.mjs',
  ...['manifiesto.mjs', 'actualizar.mjs', 'empaquetar.mjs', 'instalar-proyecto.mjs', 'paquete-publico.mjs', 'LICENCIAS.md'].map((name) => `tools/distribucion/${name}`)];
const RETIRADOS = ['abrir-guia.bat', 'crear-proyecto.bat', 'actualizar-proyecto.bat', 'exportar-paquete.bat',
  'tools/proyecto-instalar.mjs', 'tools/build-assistant.mjs', 'tools/proyecto-asistente.cs', 'tools/proyecto-asistente.exe',
  'tools/proyecto-asistente.build.json', 'tools/distribucion/generar-entrega.mjs'];
const EXCLUIR = [
  'docs', 'ensayos', 'mis-proyectos', '.git', '.gitattributes', '.gitignore',
  '.kilo/agent-manager.json', '.kilo/worktrees', '.kilo/node_modules', '.kilo/plans', '.kilo/package.json', '.kilo/package-lock.json',
  'sistema-lmb/contratos/portabilidad-runtime.md', 'sistema-lmb/contratos/capacidades-runtime.mjs',
  'sistema-lmb/adaptadores/entrada-portable.mjs', 'tools/portabilidad.mjs',
  'tools/panel/proyectos.json', 'tools/tests', 'tools/google-suggest.js', 'tools/design-qa/node_modules', ...RETIRADOS
];
const SOLO_PANEL = ['tools/panel', 'abrir-panel.bat', '.kilo/command/lmb-panel.md', '.vscode/tasks.json'];

export function listaGestionada() {
  return { INCLUIR: [...INCLUIR], EXCLUIR: [...EXCLUIR], RETIRADOS: [...RETIRADOS] };
}

export function validarGestionados(manifest, { permitirRetirados = false } = {}) {
  for (const entry of manifest.files) {
    if (permitirRetirados && RETIRADOS.includes(entry.path)) continue;
    if (!INCLUIR.some((prefix) => entry.path === prefix || entry.path.startsWith(`${prefix}/`)) ||
        EXCLUIR.some((prefix) => entry.path === prefix || entry.path.startsWith(`${prefix}/`))) {
      throw Object.assign(new Error('El manifiesto incluye archivos no gestionados por esta entrega.'), { code: 'project_denied' });
    }
  }
  return manifest;
}

export async function empaquetar({ raiz = process.cwd(), version = VERSION_ACTUAL, includePanel = true } = {}) {
  if (typeof raiz !== 'string' || !path.isAbsolute(raiz)) throw new Error('La raíz debe ser una ruta absoluta.');
  if (typeof includePanel !== 'boolean') throw new Error('La opcion de panel debe ser booleana.');
  const excluir = includePanel ? EXCLUIR : [...EXCLUIR, ...SOLO_PANEL];
  const incluir = INCLUIR.filter((entry) => !excluir.some((prefix) => entry === prefix || entry.startsWith(`${prefix}/`)));
  return calcularManifiesto({ raiz, incluir, excluir, version });
}

const entrada = process.argv[1] ? await fs.realpath(path.resolve(process.argv[1])).catch(() => null) : null;
if (entrada === await fs.realpath(fileURLToPath(import.meta.url))) {
  const manifest = await empaquetar({ version: process.env.LMB_VERSION || VERSION_ACTUAL });
  console.log(JSON.stringify(manifest, null, 2));
}
