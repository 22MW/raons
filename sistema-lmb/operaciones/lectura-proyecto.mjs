import { promises as fs } from 'node:fs';
import path from 'node:path';
import { ProjectDataError, validateContext, validateId, validateProfile } from '../contratos/registros-proyecto.mjs';
import { dataParts, safeEntry, readManaged, parseJson, hashBytes, resolveWorkspace,
  rootIdentity, withProjectLock, requireNoPending, projectError } from './almacen-proyecto.mjs';
export { dataParts, safeEntry } from './almacen-proyecto.mjs';

async function readRecord(root, relative) {
  const raw = await readManaged(root, relative.split('/'));
  return { value: parseJson(raw.bytes, relative), hash: raw.hash };
}

async function profileFiles(root) {
  const dir = await safeEntry(root, [...dataParts, 'profiles'], true);
  if (!dir) return null;
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.isSymbolicLink()) throw new ProjectDataError('project_denied', 'Linked profile entries are not accepted.');
    if (!entry.isFile() || !entry.name.endsWith('.json')) {
      throw new ProjectDataError('validation_error', 'Unexpected entry in the managed profiles directory.');
    }
    validateId(entry.name.slice(0, -5), 'profileFilename');
    files.push(`${dataParts.join('/')}/profiles/${entry.name}`);
  }
  return files.sort();
}

export async function readProject({ workspace, projectId, expectedRevision } = {}) {
  validateId(projectId, 'requestedProjectId');
  if (typeof workspace !== 'string' || !path.isAbsolute(workspace)) {
    throw new ProjectDataError('project_denied', 'An explicit absolute workspace is required.');
  }
  if (expectedRevision !== undefined && (typeof expectedRevision !== 'string' || !/^[a-f0-9]{64}$/.test(expectedRevision))) {
    throw new ProjectDataError('validation_error', 'Invalid expected revision.');
  }
  try {
    const root = await resolveWorkspace(workspace);
    return await withProjectLock(root, async () => {
    await requireNoPending(root);
    const contextPath = `${dataParts.join('/')}/context.json`;
    const context = await readRecord(root, contextPath);
    validateContext(context.value, projectId);
    const files = await profileFiles(root);
    const records = [[contextPath, context.hash]];
    const profiles = [];
    const recordHashes = { context: context.hash, profiles: {} };
    for (const file of files ?? []) {
      const record = await readRecord(root, file);
      validateProfile(record.value, projectId);
      if (path.basename(file) !== `${record.value.id}.json`) {
        throw new ProjectDataError('validation_error', 'Profile filename and identifier differ.', file);
      }
      records.push([file, record.hash]);
      profiles.push(record.value);
      recordHashes.profiles[record.value.id] = record.hash;
    }
    // A revision includes bytes and directory presence, not only declared versions.
    const revision = hashBytes(JSON.stringify({ rootId: await rootIdentity(root), projectId, profilesAvailable: files !== null, records }));
    if (expectedRevision !== undefined && revision !== expectedRevision) {
      throw new ProjectDataError('conflict', 'Project data changed since the supplied revision.');
    }
    if (JSON.stringify(await profileFiles(root)) !== JSON.stringify(files)) {
      throw new ProjectDataError('conflict', 'Profile entries changed during reading.');
    }
    for (const [file, hash] of records) {
      if ((await readRecord(root, file)).hash !== hash) {
        throw new ProjectDataError('conflict', 'Project data changed during reading.');
      }
    }
    return { projectId, revision, recordHashes, context: context.value, profilesAvailable: files !== null, profiles };
    });
  } catch (error) {
    if (error instanceof ProjectDataError) throw error;
    throw new ProjectDataError(error.code === 'ENOENT' ? 'not_found' : 'storage_error',
      error.code === 'ENOENT' ? 'Required project data was not found.' : 'Could not read project data.');
  }
}

export function selectProfiles(snapshot, selection = { type: 'all' }, { includeArchived = false } = {}) {
  validateContext(snapshot.context, snapshot.projectId);
  if (!snapshot.profilesAvailable) throw new ProjectDataError('not_found', 'Profiles are not available.');
  if (!selection || typeof selection !== 'object' || Array.isArray(selection) ||
      !['all', 'group', 'one'].includes(selection.type) ||
      Object.keys(selection).some((key) => !['type', 'value'].includes(key)) ||
      (selection.type === 'all' && Object.hasOwn(selection, 'value')) || typeof includeArchived !== 'boolean') {
    throw new ProjectDataError('validation_error', 'Invalid profile selection.');
  }
  if (selection.type !== 'all') validateId(selection.value, 'selection.value');
  snapshot.profiles.forEach((profile) => validateProfile(profile, snapshot.projectId));
  const profiles = snapshot.profiles.filter((profile) => includeArchived || profile.status === 'activo');
  if (selection.type === 'all') return profiles;
  const selected = profiles.filter((profile) => selection.type === 'one' ? profile.id === selection.value :
    profile.data.groups?.includes(selection.value));
  if (selection.type === 'one' && selected.length === 0) {
    throw new ProjectDataError('not_found', 'An eligible profile with that identifier was not found.');
  }
  return selected;
}

export function resumeProject(snapshot) {
  validateContext(snapshot.context, snapshot.projectId);
  const data = snapshot.context.data;
  return {
    projectId: snapshot.projectId,
    revision: snapshot.revision,
    contextVersion: snapshot.context.version,
    contextHash: snapshot.recordHashes?.context,
    status: snapshot.context.status,
    provenance: snapshot.context.provenance,
    updatedAt: snapshot.context.updatedAt,
    ...data,
    profiles: snapshot.profilesAvailable ? selectProfiles(snapshot).map(({ id, version }) => ({ id, version })) : null,
    runtimeContextUpdated: false
  };
}

export async function descubrirProyectoId(workspace) {
  if (typeof workspace !== 'string' || !path.isAbsolute(workspace)) {
    throw new ProjectDataError('project_denied', 'An explicit absolute workspace is required.');
  }
  try {
    const root = await resolveWorkspace(workspace);
    return await withProjectLock(root, async () => {
      await requireNoPending(root);
      if (!await safeEntry(root, [...dataParts, 'context.json'], true)) {
        const error = new ProjectDataError('not_found', 'Esta carpeta no tiene contexto LMB todavia.');
        error.needsInitialization = true;
        throw error;
      }
      const { value } = await readRecord(root, `${dataParts.join('/')}/context.json`);
      validateContext(value, value.projectId);
      return value.projectId;
    });
  } catch (error) {
    throw projectError(error);
  }
}
