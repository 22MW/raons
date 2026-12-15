import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { hashBytes, mapaManifiesto, validarRuta, validarManifiesto } from './manifiesto.mjs';
import { resolveWorkspace, ensureDirectory, readManaged, atomicManaged, rootIdentity, withProjectLock, parseJson,
  requireNoPending, requireNoArtifactPending } from '../../sistema-lmb/operaciones/almacen-proyecto.mjs';

const marker = ['.lmb', 'manifiesto-instalado.json'];
const pending = ['.lmb', 'update-pending.json'];
const MAX = 3 * 1024 * 1024;
const read = (root, parts) => readManaged(root, parts, { optional: true, maxBytes: MAX });
const fail = (message, code = 'recovery_required') => Object.assign(new Error(message), { code });

export async function planificar({ referencia, nuevo, raiz }) {
  const root = await resolveWorkspace(raiz), ref = mapaManifiesto(referencia), next = mapaManifiesto(nuevo), actions = [];
  const spelling = new Map([...ref.keys()].map((name) => [name.toLowerCase(), name]));
  for (const name of next.keys()) {
    if (spelling.has(name.toLowerCase()) && spelling.get(name.toLowerCase()) !== name) {
      throw fail('El paquete cambia solo las mayúsculas de una ruta. Requiere revisión antes de actualizar.', 'conflict');
    }
  }
  for (const rel of new Set([...ref.keys(), ...next.keys()])) {
    const before = ref.get(rel), after = next.get(rel), current = await read(root, rel.split('/'));
    let tipo;
    if (before && after) {
      if (current?.hash === after.sha256) tipo = 'intacto';
      else if (!current || current.hash === before.sha256) tipo = 'actualizar';
      else if (after.sha256 === before.sha256) tipo = 'conservar';
      else tipo = 'conflicto';
    } else if (before) {
      if (!current) continue;
      tipo = current.hash === before.sha256 ? 'eliminar' : 'conflicto';
    } else tipo = current?.hash === after.sha256 ? 'intacto' : current ? 'conflicto' : 'añadir';
    actions.push({ tipo, path: rel, expectedHash: current?.hash ?? null });
  }
  return actions.sort((a, b) => a.path.localeCompare(b.path));
}

async function removeKnown(root, parts, expectedHash) {
  const current = await read(root, parts);
  if ((current?.hash ?? null) !== expectedHash) throw fail('El archivo cambió antes de retirarlo.', 'conflict');
  if (current) await fs.unlink(path.join(root, ...parts));
}

async function clearPending(root, expectedHash) {
  const current = await read(root, pending);
  if (current && current.hash !== expectedHash) throw fail('El registro de actualización cambió; se conserva.');
  if (current) await removeKnown(root, pending, expectedHash);
}

async function restore(root, backupDir) {
  const backup = await resolveWorkspace(backupDir);
  const raw = await read(backup, ['respaldo.json']);
  if (!raw) throw fail('No se encuentra el registro del respaldo.');
  let journal;
  try { journal = parseJson(raw.bytes); } catch { throw fail('Registro de respaldo inválido.'); }
  if (journal.schemaVersion !== 2 || journal.rootId !== await rootIdentity(root) || !Array.isArray(journal.respaldados) || journal.respaldados.length > 10000 ||
      !/^[a-f0-9]{64}$/.test(journal.markerAfterHash) || !(journal.markerBeforeHash === null || /^[a-f0-9]{64}$/.test(journal.markerBeforeHash)) ||
      !(journal.markerBefore === null || typeof journal.markerBefore === 'string') ||
      (journal.markerBefore === null) !== (journal.markerBeforeHash === null)) throw fail('El respaldo no pertenece a esta carpeta.');
  const paths = new Set(), prepared = [];
  for (const entry of journal.respaldados) {
    validarRuta(entry.path);
    if (paths.has(entry.path.toLowerCase()) || ![entry.beforeHash, entry.afterHash].every((hash) => hash === null || typeof hash === 'string' && /^[a-f0-9]{64}$/.test(hash))) throw fail('Registro de respaldo inválido.');
    paths.add(entry.path.toLowerCase());
    const current = await read(root, entry.path.split('/'));
    if ((current?.hash ?? null) !== entry.beforeHash && (current?.hash ?? null) !== entry.afterHash) throw fail('Hay cambios posteriores: no se sobrescriben al restaurar.');
    const before = entry.beforeHash === null ? null : await read(backup, ['files', ...entry.path.split('/')]);
    if ((before?.hash ?? null) !== entry.beforeHash) throw fail('El respaldo no coincide con su huella.');
    prepared.push({ entry, current, before });
  }
  const beforeMarker = journal.markerBefore === null ? null : Buffer.from(journal.markerBefore, 'base64');
  if (beforeMarker && hashBytes(beforeMarker) !== journal.markerBeforeHash) throw fail('Marca anterior inválida.');
  if (beforeMarker) { try { validarManifiesto(parseJson(beforeMarker)); } catch { throw fail('La marca anterior del respaldo no es válida.'); } }
  const currentMarker = await read(root, marker);
  if (![journal.markerBeforeHash, journal.markerAfterHash].includes(currentMarker?.hash ?? null)) throw fail('La marca instalada cambió después de la actualización.');
  const rawPending = await read(root, pending);
  if (rawPending) {
    let transaction;
    try { transaction = parseJson(rawPending.bytes); } catch { throw fail('Pendiente de actualización inválido.'); }
    if (transaction.rootId !== journal.rootId || transaction.backupDir !== backup) throw fail('Hay otra recuperación pendiente.');
  }
  for (const { entry, current, before } of prepared) {
    if ((current?.hash ?? null) === entry.beforeHash) continue;
    if (before) await atomicManaged(root, entry.path.split('/'), before.bytes, { expectedHash: current?.hash ?? null });
    else await removeKnown(root, entry.path.split('/'), current.hash);
  }
  if ((currentMarker?.hash ?? null) !== journal.markerBeforeHash) {
    if (beforeMarker) await atomicManaged(root, marker, beforeMarker, { expectedHash: currentMarker?.hash ?? null });
    else await removeKnown(root, marker, currentMarker?.hash ?? null);
  }
  if (rawPending) await clearPending(root, rawPending.hash);
  return { restaurados: prepared.length, markerRestored: true };
}

export async function aplicarActualizacion({ raiz, nuevoRoot, referencia, nuevo, backupRoot }) {
  const root = await resolveWorkspace(raiz), source = await resolveWorkspace(nuevoRoot);
  const relative = path.relative(root, source);
  const reverse = path.relative(source, root);
  if (await rootIdentity(root) === await rootIdentity(source) || !relative.startsWith('..') && !path.isAbsolute(relative) || !reverse.startsWith('..') && !path.isAbsolute(reverse)) throw fail('Origen y destino deben ser carpetas independientes.', 'project_denied');
  return withProjectLock(root, async () => {
    await requireNoPending(root); await requireNoArtifactPending(root);
    if (await read(root, pending)) throw fail('Hay una actualización interrumpida. Recupera su respaldo antes de continuar.');
    const installed = await read(root, marker);
    if (installed && JSON.stringify(validarManifiesto(parseJson(installed.bytes))) !== JSON.stringify(referencia)) throw fail('La referencia no coincide con la marca instalada.', 'conflict');
    const acciones = await planificar({ referencia, nuevo, raiz: root });
    for (const entry of nuevo.files) {
      const raw = await read(source, entry.path.split('/'));
      if (raw?.hash !== entry.sha256 || raw.bytes.length !== entry.bytes) throw fail('El paquete no coincide con su manifiesto.', 'validation_error');
    }
    if (acciones.some((entry) => entry.tipo === 'conflicto')) return { acciones, applied: false, backupDir: null, respaldados: [] };
    const changes = acciones.filter((entry) => ['añadir', 'actualizar', 'eliminar'].includes(entry.tipo));
    const nextMarker = Buffer.from(JSON.stringify(nuevo, null, 2));
    if (!changes.length) {
      await atomicManaged(root, marker, nextMarker, { expectedHash: installed?.hash ?? null });
      return { acciones, applied: true, backupDir: null, respaldados: [] };
    }
    const backupRelative = path.relative(root, path.resolve(backupRoot));
    if (!backupRelative) throw fail('El respaldo necesita una carpeta propia.', 'validation_error');
    if (!backupRelative.startsWith('..') && !path.isAbsolute(backupRelative)) await ensureDirectory(root, backupRelative.split(path.sep));
    const backupBase = await resolveWorkspace(backupRoot);
    if (backupBase === source || !path.relative(source, backupBase).startsWith('..') && !path.isAbsolute(path.relative(source, backupBase))) throw fail('El respaldo no puede escribirse en el origen.', 'project_denied');
    const backupDir = path.join(backupBase, `respaldo-${randomUUID()}`);
    await fs.mkdir(backupDir);
    const respaldados = [];
    for (const action of changes) {
      const current = await read(root, action.path.split('/'));
      if ((current?.hash ?? null) !== action.expectedHash) throw fail('Un archivo cambió durante la preparación.', 'conflict');
      if (current) await atomicManaged(backupDir, ['files', ...action.path.split('/')], current.bytes, { expectedHash: null });
      respaldados.push({ path: action.path, beforeHash: current?.hash ?? null,
        afterHash: action.tipo === 'eliminar' ? null : nuevo.files.find((entry) => entry.path === action.path).sha256 });
    }
    const journal = { schemaVersion: 2, rootId: await rootIdentity(root), version: referencia.version, respaldados,
      markerBefore: installed?.bytes.toString('base64') ?? null, markerBeforeHash: installed?.hash ?? null, markerAfterHash: hashBytes(nextMarker) };
    await atomicManaged(backupDir, ['respaldo.json'], Buffer.from(JSON.stringify(journal)), { expectedHash: null });
    const intent = Buffer.from(JSON.stringify({ schemaVersion: 1, rootId: journal.rootId, backupDir }));
    await atomicManaged(root, pending, intent, { expectedHash: null });
    try {
      for (const action of changes) {
        if (action.tipo === 'eliminar') await removeKnown(root, action.path.split('/'), action.expectedHash);
        else {
          const entry = nuevo.files.find((file) => file.path === action.path), raw = await read(source, action.path.split('/'));
          if (raw?.hash !== entry.sha256 || raw.bytes.length !== entry.bytes) throw fail('El origen cambió durante la actualización.', 'conflict');
          await atomicManaged(root, action.path.split('/'), raw.bytes, { expectedHash: action.expectedHash });
        }
      }
      await atomicManaged(root, marker, nextMarker, { expectedHash: installed?.hash ?? null });
      await clearPending(root, hashBytes(intent));
      return { acciones, applied: true, backupDir, respaldados };
    } catch (error) {
      try { await restore(root, backupDir); }
      catch { throw Object.assign(fail('Actualización incompleta: se conserva su respaldo y pendiente para revisión.'), { backupDir }); }
      throw error;
    }
  });
}

export async function deshacer({ raiz, backupDir }) {
  const root = await resolveWorkspace(raiz);
  return withProjectLock(root, () => restore(root, backupDir));
}

export async function recuperarActualizacion({ raiz }) {
  const root = await resolveWorkspace(raiz);
  return withProjectLock(root, async () => {
    const raw = await read(root, pending);
    if (!raw) return { recovered: false };
    let value;
    try { value = parseJson(raw.bytes); } catch { throw fail('Pendiente desconocido; no se elimina.'); }
    const directory = path.relative(path.join(root, '.lmb', 'respaldos'), value.backupDir ?? '');
    if (value.rootId !== await rootIdentity(root) || directory.startsWith('..') || path.isAbsolute(directory) || !/^respaldo-[a-f0-9-]+$/.test(directory)) throw fail('El pendiente no pertenece a esta instalación.');
    return { recovered: true, ...await restore(root, value.backupDir) };
  });
}

export async function leerManifiestoInstalado(raiz) {
  const root = await resolveWorkspace(raiz), raw = await read(root, marker);
  return raw ? validarManifiesto(parseJson(raw.bytes)) : null;
}
