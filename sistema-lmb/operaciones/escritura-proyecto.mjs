import { promises as fs } from 'node:fs';
import path from 'node:path';
import { ProjectDataError, validateContext, validateId, validateProfile } from '../contratos/registros-proyecto.mjs';
import { dataParts, operationParts, maxRecordBytes, hashBytes, recordBytes, recordHash,
  resolveWorkspace, rootIdentity, safeEntry, readManaged, parseJson, atomicManaged,
  withProjectLock, projectError, requireNoArtifactPending } from './almacen-proyecto.mjs';

export { recordHash } from './almacen-proyecto.mjs';
const pendingParts = [...operationParts, 'pending.json'];
const metadataLimit = maxRecordBytes * 3;
const metadataHashes = new WeakMap();
const canonical = (value) => JSON.stringify(value, (_, entry) => entry && typeof entry === 'object' && !Array.isArray(entry)
  ? Object.fromEntries(Object.keys(entry).sort().map((key) => [key, entry[key]])) : entry);
const fingerprint = (request) => hashBytes(canonical(request));
const targetParts = (entity, id) => entity === 'context' ? [...dataParts, 'context.json'] : [...dataParts, 'profiles', `${id}.json`];
const receiptParts = (id) => [...operationParts, 'receipts', `${hashBytes(id)}.json`];
const validator = (entity) => entity === 'context' ? validateContext : validateProfile;

async function readRecord(root, entity, id) {
  const raw = await readManaged(root, targetParts(entity, id), { optional: true });
  return raw ? { value: parseJson(raw.bytes), hash: raw.hash } : null;
}

async function assertOwner(root, projectId, allowMissing = false) {
  const context = await readRecord(root, 'context', 'context');
  if (!context && !allowMissing) throw new ProjectDataError('not_found', 'Project context must exist before writing profiles.');
  if (context) validateContext(context.value, projectId);
  return context;
}

function recoveryError(projectId) {
  const error = new ProjectDataError('recovery_required', 'An interrupted operation needs explicit recovery before continuing.');
  error.recoveryProjectId = projectId;
  return error;
}

async function validateReceipt(receipt, root, projectId) {
  if (!receipt || receipt.schemaVersion !== 1 || receipt.rootId !== await rootIdentity(root)) {
    throw new ProjectDataError('recovery_required', 'Operation metadata is invalid or belongs to another root.');
  }
  if (receipt.request?.projectId !== projectId) throw new ProjectDataError('project_denied', 'Operation belongs to another project.');
  const request = receipt.request;
  validateId(request.operationId, 'operationId');
  validateId(request.id);
  if (!['context', 'profile'].includes(request.entity) || !['write', 'status'].includes(request.action) ||
      (request.entity === 'context' && (request.id !== 'context' || request.action !== 'write')) ||
      fingerprint(request) !== receipt.fingerprint) {
    throw new ProjectDataError('recovery_required', 'Operation identity cannot be established.');
  }
  validator(request.entity)(receipt.result, projectId);
  if (receipt.result.id !== request.id || receipt.afterHash !== recordHash(receipt.result) ||
      !(receipt.beforeHash === null || typeof receipt.beforeHash === 'string' && /^[a-f0-9]{64}$/.test(receipt.beforeHash))) {
    throw new ProjectDataError('recovery_required', 'Operation hashes or record identity are invalid.');
  }
  if (receipt.beforeHash === null ? request.expectedVersion !== null || request.expectedHash !== null || receipt.result.version !== 1 :
    !Number.isSafeInteger(request.expectedVersion) || request.expectedVersion < 1 || request.expectedHash !== receipt.beforeHash || receipt.result.version !== request.expectedVersion + 1) {
    throw new ProjectDataError('recovery_required', 'Operation version transition is invalid.');
  }
  if (request.action === 'write') {
    validator(request.entity)(request.record, projectId);
    if (canonical({ ...request.record, version: receipt.result.version, updatedAt: receipt.result.updatedAt }) !== canonical(receipt.result)) {
      throw new ProjectDataError('recovery_required', 'Operation result does not match its request.');
    }
  } else if (request.status !== receipt.result.status) throw new ProjectDataError('recovery_required', 'Status result does not match its request.');
  return receipt;
}

async function readMetadata(root, parts) {
  const raw = await readManaged(root, parts, { optional: true, maxBytes: metadataLimit });
  if (!raw) return null;
  try {
    const value = parseJson(raw.bytes);
    if (value && typeof value === 'object') metadataHashes.set(value, raw.hash);
    return value;
  }
  catch { throw new ProjectDataError('recovery_required', 'Operation metadata is unreadable and was preserved.'); }
}

async function recoverPrepared(root, projectId, pending) {
  try {
  const transaction = await validateReceipt(pending, root, projectId);
  const pendingHash = metadataHashes.get(pending);
  const initialPending = await readManaged(root, pendingParts, { optional: true, maxBytes: metadataLimit });
  if (!pendingHash || initialPending?.hash !== pendingHash) throw recoveryError(projectId);
  await assertOwner(root, projectId, transaction.request.entity === 'context');
  const { entity, id, operationId } = transaction.request;
  const raw = await readManaged(root, targetParts(entity, id), { optional: true });
  const currentHash = raw?.hash ?? null;
  if (currentHash !== transaction.beforeHash && currentHash !== transaction.afterHash) throw recoveryError(projectId);
  const existingReceipt = await readMetadata(root, receiptParts(operationId));
  if (existingReceipt && ((await validateReceipt(existingReceipt, root, projectId)).fingerprint !== transaction.fingerprint ||
      existingReceipt.afterHash !== transaction.afterHash)) throw recoveryError(projectId);
  if (currentHash !== transaction.afterHash) {
    try { await atomicManaged(root, targetParts(entity, id), recordBytes(transaction.result), { expectedHash: currentHash }); }
    catch (error) { if (['recovery_required', 'conflict'].includes(error.code)) throw recoveryError(projectId); throw error; }
  }
  if (!existingReceipt) await atomicManaged(root, receiptParts(operationId), recordBytes(transaction), { expectedHash: null });
  const finalPending = await readManaged(root, pendingParts, { optional: true, maxBytes: metadataLimit });
  if (finalPending?.hash !== pendingHash) throw recoveryError(projectId);
  await fs.unlink(path.join(root, ...pendingParts));
  return { recovered: true, operationId };
  } catch (error) {
    if (error.code === 'conflict') throw recoveryError(projectId);
    throw error;
  }
}

async function rejectLegacyRetry(root, operationId) {
  const raw = await readManaged(root, [...dataParts, 'journal.jsonl'], { optional: true });
  if (!raw) return;
  let entries;
  try { entries = new TextDecoder('utf-8', { fatal: true }).decode(raw.bytes).split(/\r?\n/).filter((line) => line.trim()).map(JSON.parse); }
  catch { throw new ProjectDataError('recovery_required', 'Legacy operation journal is unreadable and was preserved.'); }
  if (entries.some((entry) => entry.operationId === operationId)) {
    throw new ProjectDataError('recovery_required', 'A legacy operation lacks a verifiable request and result; it was not replayed.');
  }
}

async function execute(options, entity, action, record, id, status) {
  const { workspace, projectId, operationId, expectedVersion = null, expectedHash = null } = options;
  validateId(projectId, 'requestedProjectId');
  validateId(operationId, 'operationId');
  validateId(id);
  if (action === 'write') validator(entity)(record, projectId);
  if (action === 'status' && !['activo', 'archivado'].includes(status)) {
    throw new ProjectDataError('validation_error', 'Unsupported profile status.', 'estado');
  }
  const request = { operationId, projectId, entity, id, action, expectedVersion, expectedHash,
    ...(action === 'write' ? { record: structuredClone(record) } : { status }) };
  const digest = fingerprint(request);
  try {
    const root = await resolveWorkspace(workspace);
    return await withProjectLock(root, async () => {
      if (entity === 'context') await requireNoArtifactPending(root);
      await assertOwner(root, projectId, entity === 'context');
      const pending = await readMetadata(root, pendingParts);
      if (pending) {
        await validateReceipt(pending, root, projectId);
        if (pending.request.operationId !== operationId) throw recoveryError(projectId);
        if (pending.fingerprint !== digest) throw new ProjectDataError('conflict', 'Operation id reused with a different request.');
        await recoverPrepared(root, projectId, pending);
      }
      const receipt = await readMetadata(root, receiptParts(operationId));
      if (receipt) {
        await validateReceipt(receipt, root, projectId);
        if (receipt.fingerprint !== digest) throw new ProjectDataError('conflict', 'Operation id reused with a different request.');
        return structuredClone(receipt.result);
      }
      await rejectLegacyRetry(root, operationId);
      const current = await readRecord(root, entity, id);
      let result;
      if (current) {
        validator(entity)(current.value, projectId);
        if (current.value.version !== expectedVersion) throw new ProjectDataError('conflict', 'Record version mismatch.');
        if (typeof expectedHash !== 'string' || !/^[a-f0-9]{64}$/.test(expectedHash)) {
          throw new ProjectDataError('validation_error', 'An expected record hash is required for updates.', 'expectedHash');
        }
        if (current.hash !== expectedHash) throw new ProjectDataError('conflict', 'Record bytes changed since the supplied hash.');
        if (action === 'write' && record.version !== current.value.version) {
          throw new ProjectDataError('validation_error', 'Input record version must match the expected version.', 'version');
        }
        result = structuredClone(action === 'write' ? record : current.value);
        result.version = current.value.version + 1;
        result.updatedAt = new Date().toISOString();
        if (action === 'status') result.status = status;
      } else {
        if (action === 'status') throw new ProjectDataError('not_found', 'Profile does not exist.');
        if (expectedVersion !== null || expectedHash !== null) throw new ProjectDataError('conflict', 'Record does not exist yet.');
        if (record.version !== 1) throw new ProjectDataError('validation_error', 'A new record must start at version 1.', 'version');
        result = structuredClone(record);
      }
      validator(entity)(result, projectId);
      const bytes = recordBytes(result);
      if (bytes.length > maxRecordBytes) throw new ProjectDataError('validation_error', 'Record exceeds 1 MiB.');
      const transaction = { schemaVersion: 1, rootId: await rootIdentity(root), request, fingerprint: digest,
        beforeHash: current?.hash ?? null, afterHash: hashBytes(bytes), result };
      await atomicManaged(root, pendingParts, recordBytes(transaction), { expectedHash: null });
      metadataHashes.set(transaction, recordHash(transaction));
      await recoverPrepared(root, projectId, transaction);
      return structuredClone(result);
    });
  } catch (error) { throw projectError(error); }
}

export async function escribirContexto(options) {
  return execute(options, 'context', 'write', options.contexto, 'context');
}

export async function escribirPerfil(options) {
  validateProfile(options.perfil, options.projectId);
  return execute(options, 'profile', 'write', options.perfil, options.perfil.id);
}

export async function cambiarEstadoPerfil(options) {
  return execute(options, 'profile', 'status', null, options.id, options.estado);
}

export async function recoverProject({ workspace, projectId }) {
  validateId(projectId, 'requestedProjectId');
  try {
    const root = await resolveWorkspace(workspace);
    return await withProjectLock(root, async () => {
      const pending = await readMetadata(root, pendingParts);
      if (!pending) { await assertOwner(root, projectId); return { recovered: false }; }
      return recoverPrepared(root, projectId, pending);
    });
  } catch (error) { throw projectError(error); }
}
