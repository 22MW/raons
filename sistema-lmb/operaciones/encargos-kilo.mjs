import { promises as fs } from 'node:fs';
import { ProjectDataError, validateId } from '../contratos/registros-proyecto.mjs';
import { artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { resolveWorkspace, rootIdentity, withProjectLock, requireNoPending, readManaged, safeEntry, parseJson, hashBytes, recordBytes, atomicManaged, ensureDirectory } from './almacen-proyecto.mjs';
import { validarPlanCodigo, verificarPlanCodigo, inspeccionarEfectosCodigo } from './plan-codigo-local.mjs';

const directory = ['.lmb', 'encargos'];
const states = ['preparado', 'autorizado', 'reclamado', 'en_ejecucion', 'resultado_disponible', 'bloqueado', 'fallido', 'cancelado', 'aceptado'];
const origins = ['panel_local', 'sesion_actual', 'guion_simulado'];
const errorCodes = ['fuentes_cambiadas', 'salida_existente', 'input_ausente', 'scope_denegado', 'fallo_local', 'efecto_incierto', 'revision_requerida', 'precondiciones_cambiadas'];
const codeKind = 'incremento_codigo_local';
const scopeFor = (value) => value.schemaVersion === 2 ? 'editar_archivos_codigo_sin_ejecutar_proyecto' : 'leer_referencias_crear_salidas_documentales';
function denied() { throw new ProjectDataError('project_denied', 'Los encargos son privados. Se requiere lectura sensible explicita; no se devuelve su contenido.'); }
function invalid(field) { throw new ProjectDataError('validation_error', 'Encargo no valido. No se devuelven sus valores.', field); }
function keys(value, allowed, field) { if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some((key) => !allowed.includes(key))) invalid(field); }
function text(value, max, field) { if (typeof value !== 'string' || !value.trim() || value.length > max || /\0/.test(value)) invalid(field); return value; }
function secret(value) {
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk-[a-z0-9_-]{24,}|gh[pousr]_[a-z0-9]{30,})\b|\bAuthorization\s*:\s*\S+/i.test(JSON.stringify(value))) throw new ProjectDataError('project_denied', 'Posible credencial en el encargo: retirala y rota cualquier valor expuesto; no se devuelve el contenido.');
}
function request(value, code = false) {
  keys(value, code ? ['kind', 'title', 'instruction', 'sourceRefs', 'plan'] : ['title', 'instruction', 'sourceRefs', 'outputPaths'], 'solicitud');
  text(value.title, 160, 'titulo'); text(value.instruction, 4000, 'instruccion');
  if (!Array.isArray(value.sourceRefs) || value.sourceRefs.length > 8 || !code && (!Array.isArray(value.outputPaths) || !value.outputPaths.length || value.outputPaths.length > 4)) invalid('referencias');
  const sourceRefs = value.sourceRefs.map((ref) => {
    keys(ref, ['path', 'hash'], 'referencia'); artifactDescriptor(ref.path);
    if (!/^[a-f0-9]{64}$/.test(ref.hash ?? '')) invalid('huella');
    return { path: ref.path, hash: ref.hash };
  });
  if (code) {
    if (value.kind !== codeKind || new Set(sourceRefs.map((ref) => ref.path.toLowerCase())).size !== sourceRefs.length) invalid('codigo');
    const result = { kind: codeKind, title: value.title, instruction: value.instruction, sourceRefs, plan: validarPlanCodigo(value.plan) }; secret(result); return result;
  }
  const outputPaths = value.outputPaths.map((file) => { if (!artifactDescriptor(file).editable) invalid('salida_derivada'); return file; });
  if (new Set(sourceRefs.map((ref) => ref.path.toLowerCase())).size !== sourceRefs.length || new Set(outputPaths.map((file) => file.toLowerCase())).size !== outputPaths.length || outputPaths.some((file) => sourceRefs.some((ref) => ref.path.toLowerCase() === file.toLowerCase()))) invalid('rutas_duplicadas');
  const result = { title: value.title, instruction: value.instruction, sourceRefs, outputPaths }; secret(result); return result;
}
function validate(value, id, identity) {
  const code = value?.schemaVersion === 2;
  keys(value, ['schemaVersion', 'id', 'rootId', 'revision', 'createdAt', 'updatedAt', 'request', 'requestHash', 'state', 'authorization', 'claim', 'cancelRequested', 'result', 'error', 'events', ...(code ? ['reconciliation'] : [])], 'registro');
  if (![1, 2].includes(value.schemaVersion) || value.id !== id || value.rootId !== identity || !Number.isSafeInteger(value.revision) || value.revision < 1 || !states.includes(value.state) || typeof value.cancelRequested !== 'boolean') throw new ProjectDataError('project_denied', 'Registro de encargo desconocido o de otra raiz; se conserva sin adoptarlo.');
  if (hashBytes(JSON.stringify(request(value.request, code))) !== value.requestHash) throw new ProjectDataError('conflict', 'El mandato cambio fuera de su flujo; no se reutiliza la autorizacion.');
  if (code && value.request.plan.rootId !== identity) throw new ProjectDataError('project_denied', 'El manifiesto de codigo pertenece a otra raiz.');
  for (const date of [value.createdAt, value.updatedAt]) if (typeof date !== 'string' || !Number.isFinite(Date.parse(date))) invalid('fecha');
  if (!Array.isArray(value.events) || value.events.length !== value.revision || value.events.length > (code ? 129 : 128) || new Set(value.events.map((event) => event.operationId)).size !== value.events.length) invalid('historial');
  for (const event of value.events) {
    keys(event, ['operationId', 'fingerprint', 'revision', 'state', 'type', 'at'], 'evento'); validateId(event.operationId, 'operationId');
    if (!/^[a-f0-9]{64}$/.test(event.fingerprint ?? '') || !Number.isSafeInteger(event.revision) || event.revision < 1 || event.revision > value.revision || !states.includes(event.state)) invalid('evento');
  }
  if (value.authorization !== null) {
    keys(value.authorization, ['origin', 'reference', 'at', 'scope'], 'autorizacion');
    if (!origins.includes(value.authorization.origin) || value.authorization.scope !== scopeFor(value)) invalid('autorizacion');
    text(value.authorization.reference, 500, 'fuente_autorizacion');
  }
  if (value.claim !== null) {
    keys(value.claim, ['executorId', 'attemptId', 'at', 'mode', 'modelPolicy'], 'claim');
    validateId(value.claim.executorId, 'ejecutor'); validateId(value.claim.attemptId, 'intento');
    if (value.claim.mode !== 'kilo_sesion_actual_mediada' || value.claim.modelPolicy !== 'seleccion_actual_sin_override') invalid('runtime');
  }
  if (value.error !== null) { keys(value.error, ['code', 'effects'], 'error'); if (!errorCodes.includes(value.error.code) || !['no_ejecutado', 'ninguno_declarado', 'incierto'].includes(value.error.effects)) invalid('error'); }
  if (value.result !== null) {
    keys(value.result, ['refs', 'evidenceKind', 'at', 'acceptance', ...(code ? ['verification'] : [])], 'resultado');
    if (!Array.isArray(value.result.refs) || !value.result.refs.length || !['agente_sesion_actual', 'ensayo_mecanico'].includes(value.result.evidenceKind)) invalid('resultado');
    if (code) {
      if (value.result.verification !== 'integridad_contrastada_funcional_no_realizada' || value.result.refs.length !== value.request.plan.files.length || new Set(value.result.refs.map((ref) => ref.path)).size !== value.result.refs.length) invalid('resultado_codigo');
      for (const ref of value.result.refs) {
        keys(ref, ['path', 'hash', 'bytes', 'action', 'beforeHash'], 'archivo_resultado');
        const file = value.request.plan.files.find((item) => item.path === ref.path);
        if (!file || ref.action !== file.action || ref.beforeHash !== file.beforeHash || !/^[a-f0-9]{64}$/.test(ref.hash ?? '') || !Number.isSafeInteger(ref.bytes) || ref.bytes < 0 || ref.bytes > 1024 * 1024) invalid('archivo_resultado');
      }
      if (value.result.acceptance !== null) {
        keys(value.result.acceptance, ['reference', 'at', 'kind', 'functionalVerification'], 'aceptacion_codigo');
        text(value.result.acceptance.reference, 500, 'fuente_aceptacion');
        if (value.result.acceptance.kind !== 'declaracion_local_no_verificada_por_modelo' || value.result.acceptance.functionalVerification !== 'no_realizada') invalid('aceptacion_codigo');
      }
    } else for (const ref of value.result.refs) if (!value.request.outputPaths.includes(ref.path) || typeof ref.hash !== 'string' || !/^[a-f0-9]{64}$/.test(ref.hash)) invalid('resultado');
  }
  if (code && value.reconciliation !== null) {
    const review = value.reconciliation;
    keys(review, ['reference', 'at', 'attemptId', 'executorStoppedDeclared', 'refs'], 'reconciliacion');
    text(review.reference, 500, 'fuente_revision');
    if (!value.claim || review.attemptId !== value.claim.attemptId || review.executorStoppedDeclared !== true || value.state !== 'cancelado' || !Array.isArray(review.refs) || review.refs.length !== value.request.plan.files.length || new Set(review.refs.map((ref) => ref.path)).size !== review.refs.length) invalid('reconciliacion');
    for (const ref of review.refs) {
      keys(ref, ['path', 'hash', 'status'], 'reconciliacion_archivo');
      if (!value.request.plan.files.some((file) => file.path === ref.path) || ref.hash !== null && !/^[a-f0-9]{64}$/.test(ref.hash ?? '') || !['base_original', 'resultado_registrado', 'requiere_revision'].includes(ref.status)) invalid('reconciliacion_archivo');
    }
  }
  if (['autorizado', 'reclamado', 'en_ejecucion', 'resultado_disponible', 'aceptado'].includes(value.state) && !value.authorization || ['reclamado', 'en_ejecucion', 'resultado_disponible', 'aceptado'].includes(value.state) && !value.claim || ['resultado_disponible', 'aceptado'].includes(value.state) && !value.result) invalid('estado');
  if (value.events.at(-1).revision !== value.revision || value.events.at(-1).state !== value.state || value.state === 'aceptado' && !value.result.acceptance) invalid('cierre');
  if (code && value.events.length === 129 && !(value.state === 'aceptado' && value.events.at(-1).type === 'aceptar' || value.state === 'cancelado' && value.reconciliation && value.events.at(-1).type === 'reconciliar')) invalid('limite_cierre');
  secret(value);
  return value;
}
async function read(root, id, optional = false) {
  validateId(id, 'encargo');
  const raw = await readManaged(root, [...directory, `${id}.json`], { optional, maxBytes: 512 * 1024 });
  return raw ? { value: validate(parseJson(raw.bytes, 'encargo'), id, await rootIdentity(root)), hash: raw.hash } : null;
}
function result(value, hash, event = null) { return { record: value, hash, replayed: Boolean(event), ...(event ? { originalOperation: { revision: event.revision, state: event.state, type: event.type } } : {}), runtimeMode: 'transferencia_mediada_no_ejecucion_autonoma' }; }
async function sourcesCurrent(root, value, checkOutputs) {
  for (const ref of value.request.sourceRefs) {
    const source = await readManaged(root, ref.path.split('/'), { optional: true });
    if (!source || source.hash !== ref.hash) return 'fuentes_cambiadas';
  }
  if (checkOutputs && value.schemaVersion === 2) {
    if (!(await verificarPlanCodigo({ workspace: root, plan: value.request.plan, includeSensitive: true })).readyToReview) return 'precondiciones_cambiadas';
  } else if (checkOutputs) for (const file of value.request.outputPaths) if (await safeEntry(root, file.split('/'), true)) return 'salida_existente';
  return null;
}
async function codeExclusive(root, id) {
  const folder = await safeEntry(root, directory, true); if (!folder) return;
  for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
    if (!entry.isFile() || entry.isSymbolicLink() || !entry.name.endsWith('.json')) throw new ProjectDataError('recovery_required', 'Metadata desconocida conservada; no se libera un alcance de codigo por suposicion.');
    if (entry.name === `${id}.json`) continue;
    const { value } = await read(root, entry.name.slice(0, -5));
    if (value.schemaVersion === 2 && value.claim && value.state !== 'aceptado' && !value.reconciliation) throw new ProjectDataError('conflict', 'Otro intento de codigo conserva la reserva de esta raiz. Aceptar o reconciliar explicitamente sus efectos; no se libera por reloj.');
  }
}

export async function listarEncargos({ workspace, includeSensitive = false }) {
  if (includeSensitive !== true) return { locked: true, protected: true, runtimeMode: 'transferencia_mediada' };
  const root = await resolveWorkspace(workspace);
  return withProjectLock(root, async () => {
    await requireNoPending(root);
    const folder = await safeEntry(root, directory, true); if (!folder) return { locked: false, records: [], runtimeMode: 'transferencia_mediada' };
    const records = [];
    for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      if (!entry.isFile() || entry.isSymbolicLink() || !entry.name.endsWith('.json')) throw new ProjectDataError('recovery_required', 'Metadata desconocida de encargos conservada; requiere revision, no limpieza automatica.');
      const { value, hash } = await read(root, entry.name.slice(0, -5));
      records.push({ id: value.id, kind: value.schemaVersion === 2 ? codeKind : 'documental', revision: value.revision, title: value.request.title, state: value.state, cancelRequested: value.cancelRequested, updatedAt: value.updatedAt, hash });
    }
    return { locked: false, records: records.sort((a, b) => a.id.localeCompare(b.id)), runtimeMode: 'transferencia_mediada' };
  });
}
export async function leerEncargo({ workspace, id, includeSensitive = false }) {
  if (includeSensitive !== true) denied();
  const root = await resolveWorkspace(workspace);
  return withProjectLock(root, async () => {
    await requireNoPending(root); const current = await read(root, id), response = result(current.value, current.hash);
    if (current.value.schemaVersion === 2) {
      try { response.codeEffects = await inspeccionarEfectosCodigo({ workspace: root, plan: current.value.request.plan, recordedRefs: current.value.result?.refs ?? [], includeSensitive: true }); }
      catch (error) { response.codeEffects = { status: 'no_contrastable', files: [], message: error instanceof ProjectDataError ? error.message : 'No se pudieron contrastar archivos; revisar sin cambiar permisos o repetir efectos.' }; }
    }
    return response;
  });
}

export async function actuarEncargo({ workspace, id, action, payload = {}, expectedHash, operationId, includeSensitive = false }, { fault } = {}) {
  if (includeSensitive !== true) denied();
  validateId(id, 'encargo'); validateId(operationId, 'operationId');
  const actions = ['crear', 'autorizar', 'reclamar', 'iniciar', 'resultado', 'fallar', 'bloquear', 'cancelar', 'confirmar_cancelacion', 'aceptar', 'reconciliar'];
  if (!actions.includes(action)) invalid('accion');
  if (action === 'crear' ? expectedHash !== null : typeof expectedHash !== 'string' || !/^[a-f0-9]{64}$/.test(expectedHash)) invalid('huella');
  const fingerprint = hashBytes(JSON.stringify({ id, action, payload, expectedHash }));
  const root = await resolveWorkspace(workspace);
  return withProjectLock(root, async () => {
    await requireNoPending(root);
    const current = await read(root, id, action === 'crear');
    const replay = current?.value.events.find((event) => event.operationId === operationId);
    if (replay) { if (replay.fingerprint !== fingerprint) throw new ProjectDataError('conflict', 'El envio se uso para otra accion; no se repite.'); return result(current.value, current.hash, replay); }
    if (action === 'crear' && current || action !== 'crear' && current?.hash !== expectedHash) throw new ProjectDataError('conflict', 'El encargo cambio o ya existe. Relee antes de otro envio.');
    const now = new Date().toISOString(); let value;
    if (action === 'crear') {
      const code = payload?.kind === codeKind, mandate = request(payload, code);
      value = { schemaVersion: code ? 2 : 1, id, rootId: await rootIdentity(root), revision: 1, createdAt: now, updatedAt: now, request: mandate, requestHash: hashBytes(JSON.stringify(mandate)), state: 'preparado', authorization: null, claim: null, cancelRequested: false, result: null, error: null, events: [], ...(code ? { reconciliation: null } : {}) };
    } else {
      value = structuredClone(current.value); value.revision++; value.updatedAt = now;
      // One final slot lets a bounded code history release its cooperative reservation.
      if (value.events.length >= 128 && !(value.schemaVersion === 2 && value.events.length === 128 && ['aceptar', 'reconciliar'].includes(action))) invalid('limite_historial');
      const active = ['reclamado', 'en_ejecucion'].includes(value.state);
      const code = value.schemaVersion === 2;
      const attempt = () => {
        if (!active || payload.attemptId !== value.claim?.attemptId || payload.executorId !== value.claim?.executorId) throw new ProjectDataError('conflict', 'El intento no es propietario del trabajo activo.');
      };
      if (action === 'autorizar') {
        keys(payload, ['origin', 'reference', 'reviewEffects', ...(code ? ['reviewCodeScope'] : [])], 'autorizacion');
        if (!['preparado', 'bloqueado', 'fallido'].includes(value.state) || !origins.includes(payload.origin)) invalid('autorizacion');
        text(payload.reference, 500, 'fuente_autorizacion');
        if (code && (payload.reviewCodeScope !== true || value.claim)) throw new ProjectDataError('conflict', 'Codigo requiere revision explicita de propiedad/funcion/acciones. Un intento reclamado no se reautoriza: reconciliar y preparar un mandato nuevo.');
        if (value.state !== 'preparado' && payload.reviewEffects !== 'sin_efectos_pendientes_declarados') invalid('revision_efectos');
        const problem = await sourcesCurrent(root, value, true);
        if (problem) { value.state = 'bloqueado'; value.error = { code: problem, effects: 'no_ejecutado' }; }
        else { value.authorization = { origin: payload.origin, reference: payload.reference, at: now, scope: scopeFor(value) }; value.state = 'autorizado'; value.claim = null; value.error = null; value.cancelRequested = false; }
      } else if (action === 'reclamar') {
        keys(payload, ['executorId', 'attemptId'], 'claim'); validateId(payload.executorId, 'ejecutor'); validateId(payload.attemptId, 'intento');
        if (value.state !== 'autorizado' || !value.authorization) throw new ProjectDataError('conflict', 'El encargo no esta autorizado o ya tiene ejecutor.');
        if (code) await codeExclusive(root, id);
        const problem = await sourcesCurrent(root, value, true);
        if (problem) { value.state = 'bloqueado'; value.error = { code: problem, effects: 'no_ejecutado' }; }
        else { value.state = 'reclamado'; value.claim = { executorId: payload.executorId, attemptId: payload.attemptId, at: now, mode: 'kilo_sesion_actual_mediada', modelPolicy: 'seleccion_actual_sin_override' }; }
      } else if (action === 'iniciar') {
        keys(payload, ['executorId', 'attemptId'], 'intento'); attempt();
        if (value.state !== 'reclamado' || value.cancelRequested) throw new ProjectDataError('conflict', 'No se inicia un encargo cancelado, cambiado o ya iniciado.');
        if (code) await codeExclusive(root, id);
        const problem = await sourcesCurrent(root, value, true);
        if (problem) { value.state = 'bloqueado'; value.error = { code: problem, effects: 'no_ejecutado' }; } else value.state = 'en_ejecucion';
      } else if (action === 'resultado') {
        keys(payload, ['executorId', 'attemptId', 'evidenceKind'], 'resultado'); attempt();
        if (value.state !== 'en_ejecucion' || value.cancelRequested || !['agente_sesion_actual', 'ensayo_mecanico'].includes(payload.evidenceKind)) throw new ProjectDataError('conflict', 'No se acepta resultado de ese estado/intento o tras cancelacion.');
        const problem = await sourcesCurrent(root, value, false);
        if (problem) throw new ProjectDataError('conflict', 'Cambio una fuente autorizada; revisar el resultado antes de registrarlo.');
        const refs = [];
        if (code) {
          const observed = await inspeccionarEfectosCodigo({ workspace: root, plan: value.request.plan, includeSensitive: true });
          for (const file of value.request.plan.files) {
            const current = observed.files.find((item) => item.path === file.path);
            if (current.hash === null) throw new ProjectDataError('conflict', 'Falta un archivo del manifiesto; los efectos requieren revision, no otro intento automatico.');
            refs.push({ path: file.path, hash: current.hash, bytes: current.bytes, action: file.action, beforeHash: file.beforeHash });
          }
        } else for (const file of value.request.outputPaths) { const raw = await readManaged(root, file.split('/')); refs.push({ path: file, hash: raw.hash, bytes: raw.bytes.length }); }
        value.result = { refs, evidenceKind: payload.evidenceKind, at: now, acceptance: null, ...(code ? { verification: 'integridad_contrastada_funcional_no_realizada' } : {}) }; value.state = 'resultado_disponible';
      } else if (action === 'fallar' || action === 'bloquear') {
        keys(payload, ['executorId', 'attemptId', 'code', 'effects'], 'error'); attempt();
        if (!errorCodes.includes(payload.code) || !['ninguno_declarado', 'incierto'].includes(payload.effects)) invalid('error');
        value.state = action === 'fallar' ? 'fallido' : 'bloqueado'; value.error = { code: payload.code, effects: payload.effects };
      } else if (action === 'cancelar') {
        keys(payload, [], 'cancelacion');
        if (['aceptado', 'cancelado'].includes(value.state)) throw new ProjectDataError('conflict', 'El encargo ya tiene cierre declarado.');
        if (active && value.cancelRequested) throw new ProjectDataError('conflict', 'La cancelacion ya esta solicitada; no se consume otra revision del intento.');
        if (active) value.cancelRequested = true; else { value.state = 'cancelado'; value.cancelRequested = false; }
      } else if (action === 'confirmar_cancelacion') {
        keys(payload, ['executorId', 'attemptId'], 'cancelacion'); attempt();
        if (!value.cancelRequested) invalid('cancelacion_no_solicitada');
        value.state = 'cancelado'; value.cancelRequested = false;
      } else if (action === 'aceptar') {
        keys(payload, ['reference', ...(code ? ['acknowledgeUnverified'] : [])], 'aceptacion'); text(payload.reference, 500, 'fuente_aceptacion');
        if (code && payload.acknowledgeUnverified !== true) invalid('verificacion_funcional_no_realizada');
        if (value.state !== 'resultado_disponible') throw new ProjectDataError('conflict', 'Solo se acepta un resultado disponible tras revision explicita.');
        if (await sourcesCurrent(root, value, false)) throw new ProjectDataError('conflict', 'Cambio el contexto autorizado; revisar antes de declarar aceptacion.');
        if (code) {
          const observed = await inspeccionarEfectosCodigo({ workspace: root, plan: value.request.plan, recordedRefs: value.result.refs, includeSensitive: true });
          if (value.result.refs.some((ref) => !observed.files.some((file) => file.path === ref.path && file.hash === ref.hash))) throw new ProjectDataError('conflict', 'Cambio un archivo de codigo; no se acepta otra version.');
        } else for (const ref of value.result.refs) if ((await readManaged(root, ref.path.split('/'))).hash !== ref.hash) throw new ProjectDataError('conflict', 'Cambio la salida; la revision necesita actualizarse.');
        value.result.acceptance = { reference: payload.reference, at: now, kind: 'declaracion_local_no_verificada_por_modelo', ...(code ? { functionalVerification: 'no_realizada' } : {}) }; value.state = 'aceptado';
      } else if (action === 'reconciliar') {
        keys(payload, ['reference', 'executorStoppedDeclared', 'files'], 'reconciliacion');
        if (!code || !value.claim || value.reconciliation || value.state === 'aceptado' || payload.executorStoppedDeclared !== true) throw new ProjectDataError('conflict', 'Solo se reconcilia un intento de codigo detenido declarado, no una tarea documental o aceptada.');
        text(payload.reference, 500, 'fuente_revision');
        if (!Array.isArray(payload.files) || payload.files.length !== value.request.plan.files.length || new Set(payload.files.map((file) => file.path)).size !== payload.files.length) invalid('archivos_revision');
        for (const file of payload.files) { keys(file, ['path', 'hash'], 'archivo_revision'); if (file.hash !== null && !/^[a-f0-9]{64}$/.test(file.hash ?? '')) invalid('huella_revision'); }
        const observed = await inspeccionarEfectosCodigo({ workspace: root, plan: value.request.plan, recordedRefs: value.result?.refs ?? [], includeSensitive: true });
        if (observed.files.some((file) => !payload.files.some((item) => item.path === file.path && item.hash === file.hash))) throw new ProjectDataError('conflict', 'Los efectos cambiaron desde la revision; no se libera la reserva con otra version.');
        value.reconciliation = { reference: payload.reference, at: now, attemptId: value.claim.attemptId, executorStoppedDeclared: true, refs: observed.files.map(({ path, hash, status }) => ({ path, hash, status })) };
        value.state = 'cancelado'; value.cancelRequested = false;
      }
    }
    secret(value);
    value.events.push({ operationId, fingerprint, revision: value.revision, state: value.state, type: action, at: now });
    validate(value, id, await rootIdentity(root));
    const bytes = recordBytes(value); if (bytes.length > 512 * 1024) invalid('tamano');
    await ensureDirectory(root, directory);
    await atomicManaged(root, [...directory, `${id}.json`], bytes, { expectedHash: current?.hash ?? null });
    if (fault) await fault('published');
    return result(value, hashBytes(bytes));
  });
}
