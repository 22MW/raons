import { promises as fs } from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { hostname } from 'node:os';
import os from 'node:os';
import net from 'node:net';
import { channel } from 'node:diagnostics_channel';
import { ProjectDataError, validateId } from '../contratos/registros-proyecto.mjs';

export const dataParts = ['00-proyecto', 'lmb'];
export const operationParts = [...dataParts, '.operations'];
export const maxRecordBytes = 1024 * 1024;
export const hashBytes = (bytes) => createHash('sha256').update(bytes).digest('hex');
export const recordBytes = (record) => Buffer.from(`${JSON.stringify(record, null, 2)}\n`);
export const recordHash = (record) => hashBytes(recordBytes(record));
export async function rootIdentity(root) {
  const stat = await fs.lstat(root, { bigint: true });
  if (!stat.isDirectory() || stat.isSymbolicLink() || stat.ino <= 0n) throw new ProjectDataError('project_denied', 'Invalid or unavailable workspace identity.');
  return hashBytes(`${stat.dev}:${stat.ino}`);
}

const errorDiagnostic = channel('lmb.project.error.v1');
const nativeErrorCodes = new Set(['EACCES', 'EBADF', 'EBUSY', 'EEXIST', 'EINVAL', 'EIO', 'EISDIR', 'EMFILE', 'ENFILE', 'ENOENT', 'ENOSPC', 'ENOTDIR', 'ENOTEMPTY', 'EPERM', 'EROFS', 'ETIMEDOUT', 'UNKNOWN', 'ERR_INVALID_ARG_TYPE', 'ERR_INVALID_ARG_VALUE', 'ERR_SOCKET_CLOSED', 'ECONNRESET', 'ECONNREFUSED']);
export function projectError(error) {
  if (error instanceof ProjectDataError) return error;
  if (errorDiagnostic.hasSubscribers) {
    const site = /(?:almacen-proyecto|lectura-proyecto|escritura-proyecto|artefactos-proyecto)\.mjs:\d+:\d+/.exec(String(error?.stack ?? ''))?.[0] ?? 'unclassified';
    const type = ['Error', 'TypeError', 'RangeError', 'SyntaxError', 'AggregateError'].includes(error?.name) ? error.name : 'OtherError';
    errorDiagnostic.publish({ code: nativeErrorCodes.has(error?.code) ? error.code : 'UNCLASSIFIED', type, site });
  }
  return new ProjectDataError(error.code === 'ENOENT' ? 'not_found' : 'storage_error',
    error.code === 'ENOENT' ? 'Required project data was not found.' : 'Could not access managed project data.');
}

export async function resolveWorkspace(workspace) {
  if (typeof workspace !== 'string' || !path.isAbsolute(workspace)) {
    throw new ProjectDataError('project_denied', 'An explicit absolute workspace is required.');
  }
  if (process.platform === 'win32' && /^[\\/]{2}/.test(workspace)) {
    throw new ProjectDataError('project_denied', 'Network workspaces are not supported by local process coordination.');
  }
  try {
    const normalized = path.resolve(workspace);
    const parsed = path.parse(normalized);
    let current = parsed.root;
    for (const part of normalized.slice(parsed.root.length).split(path.sep).filter(Boolean)) {
      current = path.join(current, part);
      const stat = await fs.lstat(current);
      if (!stat.isDirectory() || stat.isSymbolicLink()) {
        throw new ProjectDataError('project_denied', 'Workspace components must be real directories.');
      }
    }
    return await fs.realpath(normalized);
  } catch (error) { throw projectError(error); }
}

function checkParts(parts) {
  if (!Array.isArray(parts) || parts.some((part) => typeof part !== 'string' ||
      !part || part === '.' || part === '..' || /[\\/:\0]/.test(part))) {
    throw new ProjectDataError('project_denied', 'Invalid managed path.');
  }
}

const realpathAbsenceCodes = new Set(['EBADF', 'EPERM']);
const openAbsenceCodes = new Set(['EPERM']);
async function confirmedMissingAfterError(file, error, codes) {
  if (!codes.has(error.code)) return null;
  // A removed coordination entry can produce EPERM (or EBADF from realpath
  // while the handle disappears) on Windows. Only a fresh ENOENT proves
  // disappearance; a present or unreadable entry stays denied.
  try { await fs.lstat(file); }
  catch (check) { if (check.code === 'ENOENT') return check; }
  return null;
}

export async function safeEntry(root, parts, optional = false) {
  checkParts(parts);
  let target = root;
  for (const [index, part] of parts.entries()) {
    target = path.join(target, part);
    let stat;
    try { stat = await fs.lstat(target); }
    catch (error) {
      if (error.code === 'ENOENT' && optional) return null;
      throw projectError(error);
    }
    if (stat.isSymbolicLink() || (!stat.isDirectory() && stat.nlink !== 1)) {
      throw new ProjectDataError('project_denied', 'Linked project data is not accepted.');
    }
    if (index < parts.length - 1 && !stat.isDirectory()) {
      throw new ProjectDataError('project_denied', 'A managed parent is not a directory.');
    }
  }
  let real;
  try { real = await fs.realpath(target); }
  catch (error) {
    const missing = await confirmedMissingAfterError(target, error, realpathAbsenceCodes);
    if (missing) { if (optional) return null; throw projectError(missing); }
    if (optional && error.code === 'ENOENT') return null;
    throw projectError(error);
  }
  const relative = path.relative(root, real);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new ProjectDataError('project_denied', 'Project data escapes the selected workspace.');
  }
  return target;
}

export async function ensureDirectory(root, parts) {
  checkParts(parts);
  for (let index = 1; index <= parts.length; index++) {
    const prefix = parts.slice(0, index);
    if (!await safeEntry(root, prefix, true)) {
      try { await fs.mkdir(path.join(root, ...prefix)); }
      catch (error) { if (error.code !== 'EEXIST') throw projectError(error); }
    }
    const dir = await safeEntry(root, prefix);
    if (!(await fs.lstat(dir)).isDirectory()) throw new ProjectDataError('project_denied', 'Expected a managed directory.');
  }
}

export function parseJson(bytes, field) {
  try { return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)); }
  catch { throw new ProjectDataError('validation_error', 'Invalid UTF-8 or JSON.', field); }
}

export async function readManaged(root, parts, { optional = false, maxBytes = maxRecordBytes } = {}) {
  const file = await safeEntry(root, parts, optional);
  if (!file) return null;
  const before = await fs.lstat(file, { bigint: true });
  let handle;
  try { handle = await fs.open(file, 'r'); }
  catch (error) {
    const missing = await confirmedMissingAfterError(file, error, openAbsenceCodes);
    if (missing) { if (optional) return null; throw missing; }
    throw error;
  }
  try {
    const opened = await handle.stat({ bigint: true });
    if (!opened.isFile() || opened.nlink !== 1n || before.dev !== opened.dev || before.ino !== opened.ino) {
      throw new ProjectDataError('project_denied', 'Managed file changed identity or is not a regular file.');
    }
    if (opened.size > maxBytes) throw new ProjectDataError('validation_error', 'Managed file exceeds its size limit.');
    await safeEntry(root, parts);
    const bytes = await handle.readFile();
    if (bytes.length > maxBytes) throw new ProjectDataError('validation_error', 'Managed file exceeds its size limit.');
    const after = await handle.stat({ bigint: true });
    const currentPath = await safeEntry(root, parts, true);
    if (!currentPath) throw new ProjectDataError('conflict', 'Managed file was replaced during reading.');
    const current = await fs.lstat(currentPath, { bigint: true });
    if (current.dev !== opened.dev || current.ino !== opened.ino || after.nlink !== 1n || current.nlink !== 1n ||
        after.size !== opened.size || after.mtimeNs !== opened.mtimeNs || after.ctimeNs !== opened.ctimeNs ||
        current.mtimeNs !== after.mtimeNs || current.ctimeNs !== after.ctimeNs || current.size !== after.size) {
      throw new ProjectDataError('conflict', 'Managed identity or bytes changed during reading.');
    }
    return { bytes, hash: hashBytes(bytes) };
  } finally { await handle.close(); }
}

export async function atomicManaged(root, parts, bytes, { expectedHash } = {}) {
  await ensureDirectory(root, parts.slice(0, -1));
  await safeEntry(root, parts, true);
  await ensureDirectory(root, operationParts);
  const temporaryParts = [...operationParts, `.tmp-${randomUUID()}`];
  const temporary = path.join(root, ...temporaryParts);
  const handle = await fs.open(temporary, 'wx', 0o600);
  try { await handle.writeFile(bytes); await handle.sync(); }
  finally { await handle.close(); }
  try {
    await safeEntry(root, parts, true);
    await safeEntry(root, temporaryParts);
    if (expectedHash !== undefined) {
      const current = await readManaged(root, parts, { optional: true, maxBytes: maxRecordBytes * 3 });
      if ((current?.hash ?? null) !== expectedHash) {
        throw new ProjectDataError('recovery_required', 'Managed bytes changed before publication; they were not overwritten.');
      }
    }
    await fs.rename(temporary, path.join(root, ...parts));
  } finally { await fs.unlink(temporary).catch((error) => { if (error.code !== 'ENOENT') throw error; }); }
}

const lockParts = ['.lmb-locks'];
const machine = hashBytes(hostname()).slice(0, 12);
const slotPattern = /^v2-([a-f0-9]{24})-([a-f0-9]{12})-([1-9][0-9]*)-([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})$/;
const leases = new Map();
const leaseAddress = (token) => process.platform === 'win32' ? `\\\\.\\pipe\\lmb-${token}` : path.join(os.tmpdir(), `lmb-${token}.sock`);

async function createLease(token, identity) {
  const server = net.createServer((socket) => {
    socket.on('error', () => {});
    socket.setTimeout(500, () => socket.destroy());
    socket.end(`${JSON.stringify({ pid: process.pid, token, rootId: identity })}\n`);
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(leaseAddress(token), resolve); });
  leases.set(token, identity);
  return async () => { leases.delete(token); await new Promise((resolve) => server.close(resolve)); };
}

async function ownerPresent(pid, token, identity) {
  if (pid === process.pid && leases.get(token) === identity) return true;
  return new Promise((resolve) => {
    const socket = net.createConnection(leaseAddress(token));
    let settled = false;
    let text = '';
    const finish = (value) => { if (!settled) { settled = true; clearTimeout(timer); socket.destroy(); resolve(value); } };
    const timer = setTimeout(() => finish(null), 350);
    socket.on('error', (error) => finish(['ENOENT', 'ECONNREFUSED'].includes(error.code) ? false : null));
    socket.on('data', (chunk) => {
      text += chunk.toString();
      if (text.length > 4096) return finish(null);
      if (text.includes('\n')) {
        try {
          const value = JSON.parse(text.slice(0, text.indexOf('\n')));
          finish(value.pid === pid && value.token === token && value.rootId === identity ? true : null);
        } catch { finish(null); }
      }
    });
    socket.on('end', () => { if (!settled) finish(null); });
  });
}

async function cleanSlot(root, name) {
  const parts = [...lockParts, name];
  const dir = await safeEntry(root, parts, true);
  if (!dir) return;
  let entries;
  try { entries = await fs.readdir(dir); }
  catch (error) { if (error.code === 'ENOENT') return; throw error; }
  for (const entry of entries) {
    if (!['ticket.json', 'ticket.tmp'].includes(entry)) throw new ProjectDataError('recovery_required', 'Unknown lock metadata was preserved.');
    const file = await safeEntry(root, [...parts, entry], true);
    if (file) await fs.unlink(file).catch((error) => { if (error.code !== 'ENOENT') throw error; });
  }
  await fs.rmdir(dir).catch((error) => { if (error.code !== 'ENOENT') throw error; });
}

async function slots(root, identity) {
  const dir = await safeEntry(root, lockParts);
  const result = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const match = entry.name.match(slotPattern);
    if (!match || !entry.isDirectory() || entry.isSymbolicLink()) {
      throw new ProjectDataError('recovery_required', 'Unknown coordination metadata was preserved.');
    }
    if (match[1] !== identity.slice(0, 24) || match[2] !== machine) throw new ProjectDataError('recovery_required', 'Coordination from another root or host was preserved.');
    const pid = Number(match[3]);
    if (!Number.isSafeInteger(pid)) throw new ProjectDataError('recovery_required', 'Invalid coordination owner.');
    let raw;
    try { raw = await readManaged(root, [...lockParts, entry.name, 'ticket.json'], { optional: true, maxBytes: 4096 }); }
    catch (error) {
      if (['ENOENT', 'not_found'].includes(error.code)) continue;
      if (['project_denied', 'conflict'].includes(error.code) && !await safeEntry(root, [...lockParts, entry.name, 'ticket.json'], true)) continue;
      throw error;
    }
    let number = null;
    if (raw) {
      let ticket;
      try { ticket = parseJson(raw.bytes, 'coordination'); }
      catch { throw new ProjectDataError('recovery_required', 'Unreadable coordination ticket was preserved.'); }
      if (ticket.protocol !== 2 || ticket.pid !== pid || ticket.token !== match[4] ||
          !Number.isSafeInteger(ticket.number) || ticket.number < 1 || ticket.rootId !== identity) {
        throw new ProjectDataError('recovery_required', 'Invalid coordination ticket.');
      }
      number = ticket.number;
    }
    const present = await ownerPresent(pid, match[4], identity);
    if (present === false) { await cleanSlot(root, entry.name); continue; }
    result.push({ name: entry.name, number, uncertain: present === null });
  }
  return result;
}

export async function withProjectLock(root, work) {
  for (const legacy of ['.lmb-write.lock', '.lmb-write.reclaim']) {
    if (await safeEntry(root, [legacy], true)) throw new ProjectDataError('recovery_required', 'Legacy or unknown coordination metadata was preserved.');
  }
  await ensureDirectory(root, lockParts);
  const identity = await rootIdentity(root);
  const token = randomUUID();
  const name = `v2-${identity.slice(0, 24)}-${machine}-${process.pid}-${token}`;
  const parts = [...lockParts, name];
  const closeLease = await createLease(token, identity);
  try {
    await fs.mkdir(path.join(root, ...parts));
    // Lamport bakery: a unique owner directory means choosing; publish the complete ticket before waiting.
    const present = await slots(root, identity);
    const number = Math.max(0, ...present.map((entry) => entry.number ?? 0)) + 1;
    if (!Number.isSafeInteger(number)) throw new ProjectDataError('recovery_required', 'Coordination sequence exhausted.');
    const temporary = path.join(root, ...parts, 'ticket.tmp');
    const handle = await fs.open(temporary, 'wx', 0o600);
    try { await handle.writeFile(JSON.stringify({ protocol: 2, pid: process.pid, token, number, rootId: identity })); await handle.sync(); }
    finally { await handle.close(); }
    await safeEntry(root, [...parts, 'ticket.tmp']);
    await fs.rename(temporary, path.join(root, ...parts, 'ticket.json'));
    const deadline = Date.now() + 5000;
    while ((await slots(root, identity)).some((entry) => entry.name !== name &&
      (entry.uncertain || entry.number === null || entry.number < number || entry.number === number && entry.name < name))) {
      if (Date.now() >= deadline) throw new ProjectDataError('conflict', 'Project is busy; retry after the current operation.');
      await delay(15);
    }
    return await work();
  } finally {
    try { await cleanSlot(root, name); }
    finally { await closeLease(); }
  }
}

export async function requireNoPending(root) {
  let pending;
  try { pending = await readManaged(root, [...operationParts, 'pending.json'], { optional: true, maxBytes: maxRecordBytes * 3 }); }
  catch (error) { throw projectError(error); }
  if (!pending) return;
  const error = new ProjectDataError('recovery_required', 'An interrupted operation must be recovered before reading or editing.');
  try {
    const value = parseJson(pending.bytes);
    if (value.rootId === await rootIdentity(root)) error.recoveryProjectId = validateId(value.request.projectId);
  } catch { /* Unknown recovery metadata is preserved without inferring an owner. */ }
  throw error;
}

export async function requireNoArtifactPending(root) {
  if (await readManaged(root, [...operationParts, 'artifacts-pending.json'], { optional: true, maxBytes: maxRecordBytes * 3 })) {
    const error = new ProjectDataError('recovery_required', 'Recupera la edición de documento antes de modificar el contexto del proyecto.');
    error.recoveryKind = 'artifact';
    throw error;
  }
}
