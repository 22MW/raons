import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { resolveWorkspace, safeEntry, readManaged } from '../../sistema-lmb/operaciones/almacen-proyecto.mjs';

export function validarRuta(rel) {
  if (typeof rel !== 'string' || rel.length > 1000 || /[\\:\x00-\x1f\x7f]/.test(rel) ||
      rel.split('/').some((part) => !part || part === '.' || part === '..' || /[ .]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)) ||
      /^(\.lmb|\.git|web|0[0-9]-[^/]+)(\/|$)|^estado-proyecto\.md$/i.test(rel)) {
    throw Object.assign(new Error('Ruta de manifiesto no permitida.'), { code: 'validation_error' });
  }
  return rel;
}

export function validarManifiesto(manifest) {
  if (!manifest || typeof manifest !== 'object' || Object.keys(manifest).some((key) => !['schemaVersion', 'version', 'files'].includes(key)) || !Array.isArray(manifest.files) || manifest.files.length > 10000 || typeof manifest.version !== 'string' || !manifest.version || manifest.version.length > 80 || manifest.schemaVersion !== undefined && manifest.schemaVersion !== 1) {
    throw new Error('Manifiesto no válido.');
  }
  const seen = new Set();
  for (const file of manifest.files) {
    if (!file || typeof file !== 'object' || Object.keys(file).some((key) => !['path', 'bytes', 'sha256'].includes(key))) throw new Error('Entrada de manifiesto no válida.');
    validarRuta(file.path);
    const key = file.path.toLowerCase();
    if (seen.has(key) || !/^[a-f0-9]{64}$/.test(file.sha256) || !Number.isSafeInteger(file.bytes) || file.bytes < 0 || file.bytes > 3 * 1024 * 1024) throw new Error('Entrada de manifiesto duplicada o no válida.');
    seen.add(key);
  }
  return manifest;
}

export function hashBytes(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

export async function calcularManifiesto({ raiz, incluir, excluir = [], version = '1.0.0' }) {
  raiz = await resolveWorkspace(raiz);
  const archivos = [];
  async function caminar(dirRel) {
    const base = dirRel && dirRel !== '.' ? dirRel : '';
    const abs = base ? await safeEntry(raiz, base.split('/')) : raiz;
    const entradas = await fs.readdir(abs, { withFileTypes: true });
    for (const entrada of entradas) {
      const rel = base ? `${base}/${entrada.name}` : entrada.name;
      if (excluir.some((e) => rel === e || rel.startsWith(`${e}/`))) continue;
      validarRuta(rel);
      if (entrada.isSymbolicLink()) throw new Error('El paquete contiene un enlace no permitido.');
      if (entrada.isDirectory()) await caminar(rel);
      else if (entrada.isFile()) archivos.push(rel);
    }
  }
  for (const prefijo of incluir) {
    if (prefijo !== '.') validarRuta(prefijo);
    const abs = prefijo === '.' ? raiz : await safeEntry(raiz, prefijo.split('/'), true);
    if (!abs) continue;
    let stat;
    try { stat = await fs.lstat(abs); } catch { continue; }
    if (stat.isDirectory()) await caminar(prefijo === '.' ? '' : prefijo);
    else if (stat.isFile()) archivos.push(prefijo);
  }
  archivos.sort();
  const files = [];
  for (const rel of archivos) {
    const { bytes } = await readManaged(raiz, rel.split('/'), { maxBytes: 3 * 1024 * 1024 });
    files.push({ path: rel, bytes: bytes.length, sha256: hashBytes(bytes) });
  }
  return validarManifiesto({ schemaVersion: 1, version, files });
}

export function mapaManifiesto(manifiesto) {
  return new Map(validarManifiesto(manifiesto).files.map((f) => [f.path, f]));
}
