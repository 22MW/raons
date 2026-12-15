import { promises as fs } from 'node:fs';
import path from 'node:path';
import { ProjectDataError, validateId, validateContext } from '../contratos/registros-proyecto.mjs';
import { artifactAreas, artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { isSensitiveArea, isSensitivePath, protectedAreasMetadata, sensitiveDenied } from './privacidad.mjs';
import { parseCsv } from '../contratos/csv.mjs';
import { dataParts, operationParts, maxRecordBytes, hashBytes, recordBytes, parseJson, resolveWorkspace,
  rootIdentity, safeEntry, readManaged, atomicManaged, withProjectLock, requireNoPending, projectError } from './almacen-proyecto.mjs';

const pendingParts = [...operationParts, 'artifacts-pending.json'];
const receiptParts = (id) => [...operationParts, 'artifacts-receipts', `${hashBytes(id)}.json`];
const metadataLimit = maxRecordBytes * 3;
const fingerprint = (transaction) => hashBytes(JSON.stringify([transaction.rootId, transaction.projectId,
  transaction.operationId, transaction.path, transaction.expectedHash, transaction.content]));

function recoveryError(relative) {
  const error = new ProjectDataError('recovery_required', 'Hay una edición de documento interrumpida. Revisa su recuperación antes de continuar.');
  error.recoveryKind = 'artifact';
  if (relative) error.recoveryPath = relative;
  return error;
}

function validateText(content, format, writing = false, area = null) {
  if (typeof content !== 'string' || Buffer.byteLength(content) > maxRecordBytes ||
      /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(content) || Buffer.from(content).toString('utf8') !== content) {
    throw new ProjectDataError('validation_error', 'Se admite texto UTF-8 de hasta 1 MiB, sin caracteres de control.');
  }
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk-[A-Za-z0-9_-]{24,}|gh[pousr]_[A-Za-z0-9]{30,})\b/.test(content)) {
    throw new ProjectDataError('project_denied', 'Posible credencial en el documento: retírala y rótala antes de usarlo en el panel.');
  }
  if (area === 'integraciones' && /\bAuthorization["']?\s*:\s*["']?\S+|\b(?:api[_-]?key|token|access[_-]?token|refresh[_-]?token|client[_-]?secret|password|contrase(?:n|\u00f1)a)["']?\s*[:=]\s*["']?\S+|https?:\/\/[^\s/]+@|https?:\/\/[^\s)]+[?&#](?:token|api_key|apikey|access_token|client_secret|key|secret|password|signature|sig|auth|authorization|credential)=/i.test(content)) {
    throw new ProjectDataError('project_denied', 'Integraciones admite solo metadata. Retira la configuracion o URL sensible y rota cualquier credencial expuesta; no se devuelve su contenido.');
  }
  if (format === 'csv' && writing) {
    try { parseCsv(content); }
    catch (error) { throw new ProjectDataError('validation_error', error.message); }
  }
}

async function owner(root) {
  await requireNoPending(root);
  const context = await readManaged(root, [...dataParts, 'context.json'], { optional: true });
  if (!context) return null;
  const value = parseJson(context.bytes);
  validateContext(value, value.projectId);
  return value.projectId;
}

async function metadata(root, parts) {
  const raw = await readManaged(root, parts, { optional: true, maxBytes: metadataLimit });
  if (!raw) return null;
  try { return { ...raw, value: parseJson(raw.bytes) }; }
  catch { throw recoveryError(); }
}

async function noPending(root) {
  const raw = await metadata(root, pendingParts);
  if (raw) throw recoveryError();
}

async function assertLongNames(root, parts) {
  let directory = root;
  for (const part of parts) {
    const names = await fs.readdir(directory);
    if (!names.includes(part) && !(process.platform === 'win32' &&
        names.filter((name) => name.toLowerCase() === part.toLowerCase()).length === 1)) {
      throw new ProjectDataError('project_denied', 'Usa el nombre completo del documento, no un alias del filesystem.');
    }
    directory = path.join(directory, part);
  }
}

async function rawArtifact(root, relative) {
  const descriptor = artifactDescriptor(relative);
  const raw = await readManaged(root, relative.split('/'));
  await assertLongNames(root, relative.split('/'));
  let content;
  try { content = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(raw.bytes); }
  catch { throw new ProjectDataError('validation_error', 'El documento no es UTF-8 válido. Ábrelo en el editor para revisar su codificación.'); }
  validateText(content, descriptor.format, false, descriptor.area);
  return { ...descriptor, content, hash: raw.hash, bytes: raw.bytes.length };
}

async function validateTransaction(root, transaction) {
  if (isSensitivePath(transaction?.path)) throw sensitiveDenied();
  if (!transaction || transaction.schemaVersion !== 1 || transaction.rootId !== await rootIdentity(root) ||
      transaction.projectId !== await owner(root)) throw recoveryError();
  try {
    validateId(transaction.operationId, 'operationId');
    const descriptor = artifactDescriptor(transaction.path);
    if (!descriptor.editable) throw recoveryError(transaction.path);
    validateText(transaction.content, descriptor.format, true, descriptor.area);
    if (!/^[a-f0-9]{64}$/.test(transaction.expectedHash) ||
        transaction.afterHash !== hashBytes(Buffer.from(transaction.content)) || transaction.fingerprint !== fingerprint(transaction)) {
      throw recoveryError(transaction.path);
    }
    return descriptor;
  } catch { throw recoveryError(); }
}

function originalResult(transaction) {
  return { ...artifactDescriptor(transaction.path), content: transaction.content,
    hash: transaction.afterHash, bytes: Buffer.byteLength(transaction.content) };
}

async function recoverPrepared(root, raw) {
  const transaction = raw.value;
  try {
    await validateTransaction(root, transaction);
    const initial = await metadata(root, pendingParts);
    if (initial?.hash !== raw.hash) throw recoveryError(transaction.path);
    const current = await rawArtifact(root, transaction.path);
    if (current.hash !== transaction.expectedHash && current.hash !== transaction.afterHash) throw recoveryError(transaction.path);
    const receipt = await metadata(root, receiptParts(transaction.operationId));
    if (receipt) {
      await validateTransaction(root, receipt.value);
      if (receipt.value.fingerprint !== transaction.fingerprint) throw recoveryError(transaction.path);
    }
    if (current.hash !== transaction.afterHash) {
      await atomicManaged(root, transaction.path.split('/'), Buffer.from(transaction.content), { expectedHash: current.hash });
    }
    if (!receipt) await atomicManaged(root, receiptParts(transaction.operationId), raw.bytes, { expectedHash: null });
    if ((await rawArtifact(root, transaction.path)).hash !== transaction.afterHash ||
        (await metadata(root, pendingParts))?.hash !== raw.hash) throw recoveryError(transaction.path);
    await fs.unlink(path.join(root, ...pendingParts));
    return { recovered: true, path: transaction.path, operationId: transaction.operationId };
  } catch (error) {
    if (['conflict', 'not_found', 'recovery_required'].includes(error.code)) throw recoveryError();
    throw error;
  }
}

async function locked(workspace, action) {
  try {
    const root = await resolveWorkspace(workspace);
    return await withProjectLock(root, async () => {
      const identity = await rootIdentity(root);
      const result = await action(root);
      if (await rootIdentity(root) !== identity) throw new ProjectDataError('project_denied', 'La carpeta del proyecto cambió durante la operación.');
      return result;
    });
  } catch (error) { throw projectError(error); }
}

export async function listarArtefactos({ workspace, includeSensitive = false } = {}) {
  if (typeof includeSensitive !== 'boolean') {
    throw new ProjectDataError('validation_error', 'La autorización de privacidad no es válida.');
  }
  return locked(workspace, async (root) => {
    await owner(root); await noPending(root);
    const artifacts = [], warnings = [];
    let inspected = 0;
    const warn = (relative, error) => warnings.push({ path: relative, code: error.code ?? 'storage_error', message: error.message });
    const visit = async (parts) => {
      if (++inspected > 4000) throw new ProjectDataError('validation_error', 'Hay demasiados documentos para este listado.');
      const relative = parts.join('/');
      try {
        const target = await safeEntry(root, parts, true);
        if (!target) return;
        const stat = await fs.lstat(target);
        if (stat.isDirectory()) {
          if (parts.length >= 7) return;
          for (const entry of (await fs.readdir(target)).sort()) {
            if (entry.startsWith('.') || parts[0] === '00-proyecto' && parts.length === 1 && entry.toLowerCase() === 'lmb') continue;
            await visit([...parts, entry]);
          }
        } else if (/\.(md|csv)$/.test(relative)) {
          const { content, ...descriptor } = await rawArtifact(root, relative);
          artifacts.push(descriptor);
        }
      } catch (error) { warn(relative, projectError(error)); }
    };
    // While locked, the sensitive directory is never opened or scanned. The
    // generic protected metadata below does not disclose file names or counts.
    for (const area of artifactAreas) {
      if (!area.directory || (!includeSensitive && isSensitiveArea(area))) continue;
      await visit([area.directory]);
    }
    await visit(['estado-proyecto.md']);
    return { areas: artifactAreas.map(({ id, title }) => ({ id, title })), artifacts, warnings,
      protectedAreas: protectedAreasMetadata(!includeSensitive) };
  });
}

export async function leerArtefacto({ workspace, path: relative, includeSensitive = false } = {}) {
  if (typeof includeSensitive !== 'boolean') {
    throw new ProjectDataError('validation_error', 'La autorización de privacidad no es válida.');
  }
  const descriptor = artifactDescriptor(relative);
  if (isSensitiveArea(descriptor) && !includeSensitive) throw sensitiveDenied();
  return locked(workspace, async (root) => {
    await owner(root); await noPending(root);
    return rawArtifact(root, relative);
  });
}

export async function escribirArtefacto({ workspace, path: relative, content, expectedHash, operationId }) {
  const descriptor = artifactDescriptor(relative);
  if (isSensitiveArea(descriptor)) throw sensitiveDenied();
  if (!descriptor.editable) throw new ProjectDataError('project_denied', 'Es un documento derivado o histórico: revisa su fuente vigente antes de cambiarlo.');
  validateId(operationId, 'operationId');
  if (typeof expectedHash !== 'string' || !/^[a-f0-9]{64}$/.test(expectedHash)) {
    throw new ProjectDataError('validation_error', 'Se requiere la huella del documento que has leído.', 'expectedHash');
  }
  validateText(content, descriptor.format, true, descriptor.area);
  return locked(workspace, async (root) => {
    await safeEntry(root, relative.split('/'));
    await assertLongNames(root, relative.split('/'));
    const transaction = { schemaVersion: 1, rootId: await rootIdentity(root), projectId: await owner(root),
      operationId, path: relative, expectedHash, afterHash: hashBytes(Buffer.from(content)), content };
    transaction.fingerprint = fingerprint(transaction);
    const pending = await metadata(root, pendingParts);
    if (pending) {
      await validateTransaction(root, pending.value);
      if (pending.value.operationId !== operationId) throw recoveryError();
      if (pending.value.fingerprint !== transaction.fingerprint) throw new ProjectDataError('conflict', 'Ese envío ya se usó para una edición diferente.');
      await recoverPrepared(root, pending);
    }
    const receipt = await metadata(root, receiptParts(operationId));
    if (receipt) {
      await validateTransaction(root, receipt.value);
      if (receipt.value.fingerprint !== transaction.fingerprint) throw new ProjectDataError('conflict', 'Ese envío ya se usó para una edición diferente.');
      return originalResult(receipt.value);
    }
    if ((await rawArtifact(root, relative)).hash !== expectedHash) throw new ProjectDataError('conflict', 'El documento ha cambiado desde que lo abriste. Tu borrador no se ha guardado encima.');
    const bytes = recordBytes(transaction);
    if (bytes.length > metadataLimit) throw new ProjectDataError('validation_error', 'El documento supera el límite del registro de recuperación.');
    await atomicManaged(root, pendingParts, bytes, { expectedHash: null });
    await recoverPrepared(root, { value: transaction, bytes, hash: hashBytes(bytes) });
    return originalResult(transaction);
  });
}

export async function recuperarArtefacto({ workspace }) {
  return locked(workspace, async (root) => {
    await owner(root);
    const pending = await metadata(root, pendingParts);
    if (!pending) return { recovered: false };
    // A sensitive write is never replayed, not even from a legacy pending file.
    if (isSensitivePath(pending.value?.path)) throw sensitiveDenied();
    return recoverPrepared(root, pending);
  });
}
