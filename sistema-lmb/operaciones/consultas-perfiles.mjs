import { ProjectDataError, validateId } from '../contratos/registros-proyecto.mjs';
import { artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { readProject, selectProfiles } from './lectura-proyecto.mjs';
import { leerArtefacto } from './artefactos-proyecto.mjs';
import { hashBytes } from './almacen-proyecto.mjs';

const marker = /^<!-- LMB-CONSULTA-V1 ([A-Za-z0-9+/=]+) -->\n/;
function invalid() { throw new ProjectDataError('validation_error', 'Consulta simulada no valida; no se devuelven los valores.'); }
function text(value, max = 6000) { if (typeof value !== 'string' || !value.trim() || value.length > max || /\0/.test(value)) invalid(); return value; }
function sensitive(consent) { if (consent !== true) throw new ProjectDataError('project_denied', 'La consulta/historial requiere consentimiento sensible explicito.'); }
function secret(value) { if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk-[a-z0-9_-]{24,}|gh[pousr]_[a-z0-9]{30,})\b/i.test(JSON.stringify(value))) throw new ProjectDataError('project_denied', 'Posible credencial: retirala y rota cualquier valor expuesto.'); }
const quote = (value) => text(value).split(/\r\n|[\n\r\u2028\u2029]/).map((line) => '> ' + line).join('\n');
const metadataFor = (plan) => ({ id: plan.id, fingerprint: plan.fingerprint, nature: 'simulacion', mode: plan.mode, profileRefs: plan.profileRefs, contextRef: plan.contextRef, materialRefs: plan.materialRefs });
function checkPlan(plan) {
  const allowed = ['schemaVersion', 'id', 'projectId', 'nature', 'mode', 'selection', 'contextRef', 'profileRefs', 'materialRefs', 'question', 'isolationVerified', 'fingerprint', 'writesPerformed', 'modelInvoked'];
  if (!plan || typeof plan !== 'object' || Array.isArray(plan) || Object.keys(plan).some((key) => !allowed.includes(key)) || plan.schemaVersion !== 1 || plan.nature !== 'simulacion' || plan.isolationVerified !== false || !['principal_conjunto', 'task_separado_declarado'].includes(plan.mode)) invalid();
  const { fingerprint, writesPerformed, modelInvoked, ...base } = plan;
  if (writesPerformed !== false || modelInvoked !== false || hashBytes(JSON.stringify(base)) !== fingerprint) throw new ProjectDataError('conflict', 'El plan fue modificado; reconstruir y revisar sus fuentes, no adoptar la edicion.');
}

export async function prepararConsultaPerfiles({ workspace, projectId, id, question, selection = { type: 'all' }, mode = 'principal_conjunto', materialRefs = [], includeSensitive = false }) {
  sensitive(includeSensitive); validateId(id, 'consulta'); text(question, 4000); secret(question);
  if (!['principal_conjunto', 'task_separado_declarado'].includes(mode) || !Array.isArray(materialRefs) || materialRefs.length > 4) invalid();
  const snapshot = await readProject({ workspace, projectId }), selected = selectProfiles(snapshot, selection);
  if (!selected.length) throw new ProjectDataError('not_found', 'La seleccion no tiene perfiles activos. No se inventan respuestas.');
  const materials = [];
  for (const ref of materialRefs) {
    if (!ref || Object.keys(ref).some((key) => !['path', 'hash'].includes(key))) invalid(); artifactDescriptor(ref.path);
    const actual = await leerArtefacto({ workspace, path: ref.path, includeSensitive: true });
    if (actual.hash !== ref.hash) throw new ProjectDataError('conflict', 'Cambio un material de la consulta. Revisa la version antes de simular.');
    materials.push({ path: ref.path, hash: ref.hash });
  }
  const value = { schemaVersion: 1, id, projectId, nature: 'simulacion', mode, selection: structuredClone(selection), contextRef: { path: '00-proyecto/lmb/context.json', version: snapshot.context.version, hash: snapshot.recordHashes.context },
    profileRefs: selected.map((profile) => ({ id: profile.id, version: profile.version, hash: snapshot.recordHashes.profiles[profile.id], source: `00-proyecto/lmb/profiles/${profile.id}.json` })), materialRefs: materials, question, isolationVerified: false };
  return { ...value, fingerprint: hashBytes(JSON.stringify(value)), writesPerformed: false, modelInvoked: false };
}

export async function verificarConsultaPerfiles({ workspace, plan, includeSensitive = false }) {
  sensitive(includeSensitive);
  checkPlan(plan);
  const rebuilt = await prepararConsultaPerfiles({ workspace, projectId: plan?.projectId, id: plan?.id, question: plan?.question, selection: plan?.selection, mode: plan?.mode, materialRefs: plan?.materialRefs, includeSensitive: true });
  if (rebuilt.fingerprint !== plan.fingerprint) throw new ProjectDataError('conflict', 'Perfil/contexto/material cambiados. No se sustituye la version de una consulta anterior.');
  return { matchesSources: true, isolationVerified: false, modelInvoked: false, writesPerformed: false };
}

export function prepararTurnoConsulta({ plan, history = null, turn }) {
  checkPlan(plan);
  if (!turn || Object.keys(turn).some((key) => !['id', 'profileId', 'parentId', 'question', 'answer', 'taskRef'].includes(key))) invalid();
  validateId(turn.id, 'turno'); validateId(turn.profileId, 'perfil'); text(turn.question, 4000); text(turn.answer); secret(turn);
  if (!plan.profileRefs.some((profile) => profile.id === turn.profileId)) invalid();
  if (plan.mode === 'principal_conjunto' ? turn.taskRef !== null : typeof turn.taskRef !== 'string' || !/^ses_[a-z0-9]+$/i.test(turn.taskRef)) invalid();
  let content;
  if (history === null) {
    if (turn.parentId !== null || turn.question !== plan.question) invalid();
    const metadata = metadataFor(plan);
    content = `<!-- LMB-CONSULTA-V1 ${Buffer.from(JSON.stringify(metadata)).toString('base64')} -->\n# Consulta simulada ${plan.id}\n\nModo declarado: ${plan.mode}. No investigacion de mercado, entrevista, testimonio o prediccion. Aislamiento tecnico no verificado; Task declarado no es sandbox.\n\n`;
  } else {
    text(history, 1024 * 1024); secret(history); const found = marker.exec(history);
    if (!found) invalid();
    let metadata; try { metadata = JSON.parse(Buffer.from(found[1], 'base64').toString('utf8')); } catch { invalid(); }
    if (JSON.stringify(metadata) !== JSON.stringify(metadataFor(plan))) throw new ProjectDataError('conflict', 'Historial de otra consulta o version. Se conserva sin mezclarlo.');
    content = history;
  }
  const existing = [];
  for (const match of content.matchAll(/^<!-- LMB-TURNO-V1 ([A-Za-z0-9+/=]+) -->$/gm)) {
    try { existing.push(JSON.parse(Buffer.from(match[1], 'base64').toString('utf8'))); } catch { invalid(); }
  }
  if (existing.some((record) => record.id === turn.id)) throw new ProjectDataError('conflict', 'El turno ya esta registrado. Releer en vez de duplicarlo.');
  if (turn.parentId !== null) {
    const parent = existing.find((record) => record.id === turn.parentId);
    if (!parent || parent.profileId !== turn.profileId || parent.taskRef !== turn.taskRef) throw new ProjectDataError('conflict', 'Repregunta sin respuesta/perfil/contexto original coincidentes.');
  } else if (turn.question !== plan.question || existing.some((record) => record.profileId === turn.profileId)) invalid();
  if (plan.mode === 'task_separado_declarado' && existing.some((record) => record.profileId !== turn.profileId && record.taskRef === turn.taskRef)) invalid();
  const meta = { id: turn.id, profileId: turn.profileId, parentId: turn.parentId, taskRef: turn.taskRef, origin: 'respuesta_simulada' };
  const snippet = `<!-- LMB-TURNO-V1 ${Buffer.from(JSON.stringify(meta)).toString('base64')} -->\n## ${turn.id} · perfil ${turn.profileId}${turn.parentId ? ' · repregunta de ' + turn.parentId : ''}\n\nPregunta:\n\n${quote(turn.question)}\n\nRespuesta simulada recibida:\n\n${quote(turn.answer)}\n\n`;
  return { path: `negocio/consultas/${plan.id}.md`, content: content + snippet, expectedHash: history === null ? null : hashBytes(history), writesPerformed: false, nature: 'simulacion', isolationVerified: false };
}
