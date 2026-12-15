import { promises as fs } from 'node:fs';
import { validarManifiesto } from './manifiesto.mjs';
import { validarGestionados } from './empaquetar.mjs';
import { resolveWorkspace, readManaged, safeEntry, parseJson } from '../../sistema-lmb/operaciones/almacen-proyecto.mjs';

export const MANIFEST = 'MANIFIESTO-PAQUETE.json';

export async function leerPaquete(root, { strictFiles = false } = {}) {
  root = await resolveWorkspace(root);
  const raw = await readManaged(root, [MANIFEST], { maxBytes: 3 * 1024 * 1024 });
  const manifest = validarGestionados(validarManifiesto(parseJson(raw.bytes)));
  const paths = new Set(manifest.files.map((entry) => entry.path));
  for (const required of ['AGENTS.md', 'sistema-lmb/SISTEMA.md', 'tools/proyecto-local.mjs', 'guia/index.html',
    ...['jefe-proyecto', 'estratega', 'arquitecto', 'creativo', 'redactor', 'desarrollador'].map((name) => `.kilo/agents/${name}.md`)]) {
    if (!paths.has(required)) throw new Error('El paquete no contiene todos los componentes del método.');
  }
  if (strictFiles) {
    const expected = new Set([MANIFEST, ...manifest.files.map((file) => file.path)]), actual = [];
    async function visit(parts) {
      const directory = parts.length ? await safeEntry(root, parts) : root;
      for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
        const nested = [...parts, entry.name];
        if (entry.isSymbolicLink()) throw new Error('El paquete contiene un enlace.');
        if (entry.isDirectory()) await visit(nested);
        else if (entry.isFile()) actual.push(nested.join('/'));
        else throw new Error('Tipo de archivo no permitido.');
      }
    }
    await visit([]);
    if (actual.length !== expected.size || actual.some((file) => !expected.has(file))) throw new Error('Hay archivos ausentes o ajenos a la entrega.');
  }
  for (const entry of manifest.files) {
    const file = await readManaged(root, entry.path.split('/'), { maxBytes: 3 * 1024 * 1024 });
    if (file.hash !== entry.sha256 || file.bytes.length !== entry.bytes) throw Object.assign(new Error(`El método ha cambiado respecto al paquete: ${entry.path}. No se adopta ni sobrescribe.`), { code: 'conflict' });
  }
  return { root, manifest, manifestBytes: raw.bytes, manifestHash: raw.hash };
}
