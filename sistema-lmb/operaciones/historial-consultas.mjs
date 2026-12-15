import { promises as fs } from 'node:fs';
import { ProjectDataError, validateId, validateContext } from '../contratos/registros-proyecto.mjs';
import { artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { resolveWorkspace, safeEntry, readManaged, parseJson, dataParts } from './almacen-proyecto.mjs';
import { readProject } from './lectura-proyecto.mjs';
import { leerArtefacto } from './artefactos-proyecto.mjs';

const hash = /^[a-f0-9]{64}$/;
function invalid() { throw new ProjectDataError('validation_error', 'Historial no interpretable. Se conserva como documento, sin inventar turnos.'); }
function exact(value, names) { if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some((name) => !names.includes(name))) invalid(); }
function decode(value) { try { return JSON.parse(Buffer.from(value, 'base64').toString('utf8')); } catch { invalid(); } }
function profileReference(value) {
  exact(value, ['id', 'version', 'hash', 'source']); validateId(value.id, 'perfil');
  if (!Number.isSafeInteger(value.version) || value.version < 1 || !hash.test(value.hash ?? '') || value.source !== `00-proyecto/lmb/profiles/${value.id}.json`) invalid();
}

export function proyectarHistorialConsulta(content) {
  if (typeof content !== 'string' || Buffer.byteLength(content) > 1024 * 1024 || content.includes('\0')) invalid();
  const normalized = content.replace(/^\uFEFF/, '').replace(/\r\n|\r/g, '\n');
  const header = /^<!-- LMB-CONSULTA-V1 ([A-Za-z0-9+/=]+) -->\n/.exec(normalized);
  if (!header) invalid();
  const metadata = decode(header[1]);
  exact(metadata, ['id', 'fingerprint', 'nature', 'mode', 'profileRefs', 'contextRef', 'materialRefs']);
  validateId(metadata.id, 'consulta');
  if (!hash.test(metadata.fingerprint ?? '') || metadata.nature !== 'simulacion' || !['principal_conjunto', 'task_separado_declarado'].includes(metadata.mode) ||
      !Array.isArray(metadata.profileRefs) || !metadata.profileRefs.length || metadata.profileRefs.length > 200 || !Array.isArray(metadata.materialRefs) || metadata.materialRefs.length > 4) invalid();
  metadata.profileRefs.forEach(profileReference);
  if (new Set(metadata.profileRefs.map((ref) => ref.id)).size !== metadata.profileRefs.length) invalid();
  exact(metadata.contextRef, ['path', 'version', 'hash']);
  if (metadata.contextRef.path !== '00-proyecto/lmb/context.json' || !Number.isSafeInteger(metadata.contextRef.version) || metadata.contextRef.version < 1 || !hash.test(metadata.contextRef.hash ?? '')) invalid();
  for (const ref of metadata.materialRefs) { exact(ref, ['path', 'hash']); artifactDescriptor(ref.path); if (!hash.test(ref.hash ?? '')) invalid(); }
  const markers = [...normalized.matchAll(/^<!-- LMB-TURNO-V1 ([A-Za-z0-9+/=]+) -->\n/gm)];
  if (!markers.length || markers.length > 200) invalid();
  const turns = [], ids = new Set(), contexts = new Map(); let initialQuestion = null;
  for (const [index, marker] of markers.entries()) {
    const value = decode(marker[1]); exact(value, ['id', 'profileId', 'parentId', 'taskRef', 'origin']);
    validateId(value.id, 'turno'); validateId(value.profileId, 'perfil');
    if (ids.has(value.id) || value.origin !== 'respuesta_simulada' || !metadata.profileRefs.some((ref) => ref.id === value.profileId)) invalid();
    if (metadata.mode === 'principal_conjunto' ? value.taskRef !== null : typeof value.taskRef !== 'string' || !/^ses_[a-z0-9]+$/i.test(value.taskRef)) invalid();
    const raw = normalized.slice(marker.index + marker[0].length, markers[index + 1]?.index ?? normalized.length);
    const body = /^## [^\n]+\n\nPregunta:\n\n((?:> [^\n]*\n)+)\nRespuesta simulada recibida:\n\n((?:> [^\n]*\n)+)\n*$/.exec(raw);
    if (!body) invalid();
    const unquote = (block) => block.replace(/\n$/, '').split('\n').map((line) => line.slice(2)).join('\n');
    const question = unquote(body[1]), answer = unquote(body[2]);
    if (!question.trim() || question.length > 4000 || !answer.trim() || answer.length > 6000) invalid();
    if (value.parentId !== null) {
      validateId(value.parentId, 'turno_previo'); const parent = turns.find((turn) => turn.id === value.parentId);
      if (!parent || parent.profileId !== value.profileId || parent.taskRef !== value.taskRef) invalid();
    } else {
      if (turns.some((turn) => turn.profileId === value.profileId)) invalid();
      if (initialQuestion !== null && initialQuestion !== question) invalid(); initialQuestion = question;
    }
    if (metadata.mode === 'task_separado_declarado' && [...contexts].some(([profileId, context]) => profileId !== value.profileId && context === value.taskRef)) invalid();
    if (contexts.has(value.profileId) && contexts.get(value.profileId) !== value.taskRef) invalid();
    contexts.set(value.profileId, value.taskRef); ids.add(value.id); turns.push({ ...value, question, answer });
  }
  return { metadata, turns, nature: 'simulacion', mode: metadata.mode, isolationVerified: false, sourceIsCanonical: true };
}

async function sources(root) {
  const registry = await readManaged(root, ['.lmb', 'fuentes-consultas.json'], { optional: true, maxBytes: 16384 });
  if (registry) {
    const value = parseJson(registry.bytes, 'fuentes_consultas'); exact(value, ['schemaVersion', 'sources']);
    if (value.schemaVersion !== 1 || !Array.isArray(value.sources) || value.sources.length > 100) invalid();
    for (const source of value.sources) if (artifactDescriptor(source).area !== 'negocio' || !source.endsWith('.md')) invalid();
    if (new Set(value.sources.map((source) => source.toLowerCase())).size !== value.sources.length) invalid();
    return value.sources.map((source) => ({ path: source, origin: 'adoptada' }));
  }
  const parts = ['negocio', 'consultas'], directory = await safeEntry(root, parts, true);
  if (!directory) return [];
  const entries = await fs.readdir(directory, { withFileTypes: true });
  if (entries.length > 100) throw new ProjectDataError('validation_error', 'Demasiadas fuentes de consulta para esta vista; adopta una seleccion de rutas sin copiarlas.');
  return entries.filter((entry) => entry.name.endsWith('.md')).map((entry) => ({ path: [...parts, entry.name].join('/'), origin: 'convencion' }));
}

async function scope(workspace, profileId, includeArchived) {
  validateId(profileId, 'perfil');
  if (typeof includeArchived !== 'boolean') invalid();
  const root = await resolveWorkspace(workspace), contextRaw = await readManaged(root, [...dataParts, 'context.json']);
  const context = parseJson(contextRaw.bytes, 'context'); validateContext(context, context.projectId);
  const snapshot = await readProject({ workspace: root, projectId: context.projectId });
  const profile = snapshot.profiles.find((value) => value.id === profileId);
  if (!profile) throw new ProjectDataError('not_found', 'El perfil actual no existe. Sus documentos historicos no se eliminan.');
  return { root, snapshot, profile, inactive: profile.status === 'archivado' && !includeArchived };
}
async function contrast(scope, projection) {
  const reasons = [];
  for (const ref of projection.metadata.profileRefs) {
    const current = scope.snapshot.profiles.find((profile) => profile.id === ref.id);
    if (!current || current.version !== ref.version || scope.snapshot.recordHashes.profiles[ref.id] !== ref.hash) reasons.push(ref.id === scope.profile.id ? 'perfil_cambiado' : 'seleccion_cambiada');
  }
  if (scope.snapshot.recordHashes.context !== projection.metadata.contextRef.hash) reasons.push('contexto_cambiado');
  for (const ref of projection.metadata.materialRefs) {
    try { if ((await leerArtefacto({ workspace: scope.root, path: ref.path, includeSensitive: true })).hash !== ref.hash) reasons.push('material_cambiado'); }
    catch (error) { if (!['not_found', 'project_denied', 'validation_error'].includes(error.code)) throw error; reasons.push('material_no_contrastable'); }
  }
  return [...new Set(reasons)];
}

export async function listarHistorialPerfil({ workspace, profileId, includeArchived = false, includeSensitive = false }) {
  if (includeSensitive !== true) return { locked: true, sensitive: true };
  const current = await scope(workspace, profileId, includeArchived);
  if (current.inactive) return { locked: false, profileId, archived: true, consultations: [], note: 'Activa Mostrar archivados para consultar su historial, sin reactivar la ficha.' };
  const consultations = [], unclassified = []; let totalBytes = 0;
  for (const source of await sources(current.root)) {
    let artifact, projection;
    try {
      artifact = await leerArtefacto({ workspace: current.root, path: source.path, includeSensitive: true }); totalBytes += artifact.bytes;
      if (totalBytes > 8 * 1024 * 1024) throw new ProjectDataError('validation_error', 'Conjunto de historiales demasiado grande. Adopta rutas pertinentes antes de continuar.');
      projection = proyectarHistorialConsulta(artifact.content);
    } catch (error) {
      if (totalBytes > 8 * 1024 * 1024 || !['validation_error', 'project_denied', 'not_found'].includes(error.code)) throw error;
      unclassified.push({ path: source.path, hash: artifact?.hash ?? null, status: artifact ? 'no_interpretable' : 'no_accesible', readOnly: true }); continue;
    }
    if (!projection.metadata.profileRefs.some((ref) => ref.id === profileId)) continue;
    const turns = projection.turns.filter((turn) => turn.profileId === profileId), reasons = await contrast(current, projection);
    consultations.push({ id: projection.metadata.id, source: { ...source, hash: artifact.hash, sensitive: true }, mode: projection.mode, nature: 'simulacion', profileRef: projection.metadata.profileRefs.find((ref) => ref.id === profileId),
      turnCount: turns.length, followUpCount: turns.filter((turn) => turn.parentId !== null).length, reasons, archived: current.profile.status === 'archivado', canPrepareFollowUp: !reasons.length && current.profile.status !== 'archivado', isolationVerified: false });
  }
  const duplicates = new Set(consultations.filter((value, index) => consultations.findIndex((other) => other.id === value.id) !== index).map((value) => value.id));
  for (const value of consultations) if (duplicates.has(value.id)) { value.reasons.push('identidad_duplicada'); value.canPrepareFollowUp = false; }
  return { locked: false, profileId, archived: current.profile.status === 'archivado', currentProfileVersion: current.profile.version, currentProfileHash: current.snapshot.recordHashes.profiles[profileId], consultations, unclassified, readOnly: true, modelInvoked: false };
}

export async function leerHistorialPerfil({ workspace, profileId, sourcePath, expectedHash, includeArchived = false, includeSensitive = false }) {
  if (includeSensitive !== true) throw new ProjectDataError('project_denied', 'Historial privado: se requiere consentimiento explicito.');
  const listed = await listarHistorialPerfil({ workspace, profileId, includeArchived, includeSensitive: true });
  if (listed.archived && !includeArchived) throw new ProjectDataError('not_found', 'Activa Mostrar archivados antes de consultar su historial.');
  const summary = listed.consultations.find((value) => value.source.path === sourcePath);
  if (!summary) {
    const root = await resolveWorkspace(workspace);
    if ((await sources(root)).some((value) => value.path === sourcePath)) {
      const current = await leerArtefacto({ workspace: root, path: sourcePath, includeSensitive: true });
      if (current.hash !== expectedHash) throw new ProjectDataError('conflict', 'Cambio el historial; actualiza la lista antes de abrirlo.');
    }
    throw new ProjectDataError('not_found', 'La fuente no pertenece a una consulta reconocida de ese perfil.');
  }
  if (summary.source.hash !== expectedHash) throw new ProjectDataError('conflict', 'Cambio el historial; actualiza la lista antes de abrirlo.');
  const artifact = await leerArtefacto({ workspace, path: sourcePath, includeSensitive: true });
  if (artifact.hash !== expectedHash) throw new ProjectDataError('conflict', 'Cambio el historial durante la lectura.');
  const parsed = proyectarHistorialConsulta(artifact.content);
  return { ...summary, profileId, currentProfileVersion: listed.currentProfileVersion, checkedAt: new Date().toISOString(),
    turns: parsed.turns.filter((turn) => turn.profileId === profileId), readOnly: true, modelInvoked: false, scopeCheck: 'referencias_registradas_no_autorizacion' };
}
