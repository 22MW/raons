import { ProjectDataError } from '../contratos/registros-proyecto.mjs';
import { artifactAreas } from '../contratos/catalogo-artefactos.mjs';
import { resolveWorkspace, rootIdentity, readManaged, safeEntry, hashBytes } from './almacen-proyecto.mjs';

const forbidden = new Set([...artifactAreas.map((area) => area.directory), 'sistema-lmb', 'vendor', 'node_modules', 'tools', 'config', 'configuration', 'dist', 'build', 'target', 'scripts', 'bin', 'deploy', 'deployment', 'migrations']);
const extensions = /\.(?:js|mjs|cjs|ts|tsx|jsx|css|html|php|py|go|rs|java|kt|swift|cs)$/i;
const digest = /^[a-f0-9]{64}$/;
const credentialPattern = /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk-[a-z0-9_-]{24,}|gh[pousr]_[a-z0-9]{30,})\b|\bAuthorization\s*:\s*\S+/i;
function invalid() { throw new ProjectDataError('validation_error', 'Manifiesto de codigo no valido. No se devuelven sus valores.'); }
function rejectSecret(value) { if (credentialPattern.test(value)) throw new ProjectDataError('project_denied', 'Posible credencial: detener, retirar y rotar el valor expuesto. No se devuelve el contenido.'); }
function keys(value, allowed) { if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some((key) => !allowed.includes(key))) invalid(); }
function portable(value) {
  if (typeof value !== 'string' || value.length > 300 || !value) invalid();
  rejectSecret(value);
  if (value.split('/').some((part) => !/^[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/i.test(part) || forbidden.has(part.toLowerCase()) || /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) invalid();
  return value;
}
function surface(value) {
  portable(value);
  if (value.split('/').length > 6 || value.split('/').some((part) => part.includes('.'))) invalid();
  return value;
}
function codePath(value, codeRoot) {
  portable(value);
  const name = value.split('/').at(-1);
  if (!value.startsWith(codeRoot + '/') || !extensions.test(name) || /(?:config|credential|secret|password|manifest|lockfile)|^(?:settings|manage|conftest|setup|deploy|build|install|release|postinstall|preinstall|gulpfile|gruntfile)(?:[._-]|$)/i.test(name)) invalid();
  return value;
}
function files(value, codeRoot, recorded = false) {
  if (!Array.isArray(value) || !value.length || value.length > 8) invalid();
  for (const file of value) {
    keys(file, recorded ? ['path', 'action', 'beforeHash'] : ['path', 'action']); codePath(file.path, codeRoot);
    if (!['crear', 'modificar'].includes(file.action)) invalid();
    if (recorded && (file.action === 'crear' ? file.beforeHash !== null : !digest.test(file.beforeHash ?? ''))) invalid();
  }
  if (new Set(value.map((file) => file.path.toLowerCase())).size !== value.length) invalid();
}
const policy = { verification: 'integridad_sin_ejecutar_codigo', recovery: 'revision_supervisada_sin_rollback' };
const limitations = () => ({ authorized: false, executable: false, queueIntegrated: false, functionalVerification: 'no_realizada', readOnly: true });
export function validarPlanCodigo(value) {
  keys(value, ['codePlanVersion', 'kind', 'rootId', 'codeRoot', 'files', 'verification', 'recovery', 'fingerprint']);
  if (value.codePlanVersion !== 1 || value.kind !== 'incremento_codigo_local_preparacion' || !digest.test(value.rootId ?? '') || value.verification !== policy.verification || value.recovery !== policy.recovery) invalid();
  surface(value.codeRoot); files(value.files, value.codeRoot, true);
  const canonical = { codePlanVersion: 1, kind: value.kind, rootId: value.rootId, codeRoot: value.codeRoot, files: value.files.map((file) => ({ path: file.path, action: file.action, beforeHash: file.beforeHash })), ...policy };
  if (hashBytes(JSON.stringify(canonical)) !== value.fingerprint) throw new ProjectDataError('conflict', 'Cambio el manifiesto; no se adopta otra base o alcance por metadata.');
  return { ...canonical, fingerprint: value.fingerprint };
}
async function inspect(root, relative) {
  let raw;
  try { raw = await readManaged(root, relative.split('/'), { optional: true }); }
  catch (error) { if (['ENOENT', 'not_found'].includes(error.code)) return null; throw error; }
  if (!raw) return null;
  let text;
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(raw.bytes); } catch { invalid(); }
  if (text.includes('\0')) invalid();
  rejectSecret(text);
  return { hash: raw.hash, bytes: raw.bytes.length };
}

export async function prepararPlanCodigo({ workspace, request, includeSensitive = false }) {
  if (includeSensitive !== true) return { locked: true, ...limitations() };
  keys(request, ['codeRoot', 'files']); surface(request.codeRoot); files(request.files, request.codeRoot);
  const root = await resolveWorkspace(workspace), identity = await rootIdentity(root), captured = [];
  for (const file of request.files) {
    if (file.action === 'crear') {
      if (await safeEntry(root, file.path.split('/'), true)) throw new ProjectDataError('conflict', 'La creacion prevista ya esta ocupada; no se sobrescribe.');
      captured.push({ path: file.path, action: file.action, beforeHash: null });
    } else {
      const current = await inspect(root, file.path);
      if (!current) throw new ProjectDataError('not_found', 'El archivo que se pretende modificar no existe.');
      captured.push({ path: file.path, action: file.action, beforeHash: current.hash });
    }
  }
  if (identity !== await rootIdentity(root)) throw new ProjectDataError('conflict', 'Cambio la identidad de la raiz durante la preparacion.');
  const plan = { codePlanVersion: 1, kind: 'incremento_codigo_local_preparacion', rootId: identity, codeRoot: request.codeRoot, files: captured, ...policy };
  return { plan: { ...plan, fingerprint: hashBytes(JSON.stringify(plan)) }, ...limitations() };
}

export async function verificarPlanCodigo({ workspace, plan, includeSensitive = false }) {
  if (includeSensitive !== true) return { locked: true, ...limitations() };
  const canonical = validarPlanCodigo(plan), root = await resolveWorkspace(workspace), identity = await rootIdentity(root);
  if (canonical.rootId !== identity) throw new ProjectDataError('project_denied', 'El manifiesto pertenece a otra raiz. No se adopta por copia.');
  const checks = [];
  for (const file of canonical.files) {
    let status;
    if (file.action === 'crear') status = await safeEntry(root, file.path.split('/'), true) ? 'creacion_ocupada' : 'precondicion_vigente';
    else { const current = await inspect(root, file.path); status = current === null ? 'ausente' : current.hash === file.beforeHash ? 'precondicion_vigente' : 'cambiado'; }
    checks.push({ path: file.path, action: file.action, status });
  }
  if (identity !== await rootIdentity(root)) throw new ProjectDataError('conflict', 'Cambio la identidad de la raiz durante la comprobacion.');
  return { fingerprint: plan.fingerprint, checks, readyToReview: checks.every((check) => check.status === 'precondicion_vigente'), ...limitations() };
}

export async function inspeccionarEfectosCodigo({ workspace, plan, recordedRefs = [], includeSensitive = false }) {
  if (includeSensitive !== true) return { locked: true, ...limitations() };
  const canonical = validarPlanCodigo(plan), root = await resolveWorkspace(workspace), identity = await rootIdentity(root);
  if (canonical.rootId !== identity) throw new ProjectDataError('project_denied', 'El manifiesto pertenece a otra raiz.');
  if (!Array.isArray(recordedRefs) || recordedRefs.length > canonical.files.length) invalid();
  for (const ref of recordedRefs) {
    keys(ref, ['path', 'hash', 'bytes', 'action', 'beforeHash']);
    const file = canonical.files.find((item) => item.path === ref.path);
    if (!file || !digest.test(ref.hash ?? '') || !Number.isSafeInteger(ref.bytes) || ref.bytes < 0 || ref.bytes > 1024 * 1024 || ref.action !== file.action || ref.beforeHash !== file.beforeHash) invalid();
  }
  if (new Set(recordedRefs.map((ref) => ref.path)).size !== recordedRefs.length) invalid();
  const observed = [];
  for (const file of canonical.files) {
    const current = await inspect(root, file.path), currentHash = current?.hash ?? null;
    const status = currentHash === file.beforeHash ? 'base_original' : recordedRefs.some((ref) => ref.path === file.path && ref.hash === currentHash) ? 'resultado_registrado' : 'requiere_revision';
    observed.push({ path: file.path, hash: currentHash, bytes: current?.bytes ?? null, status });
  }
  if (identity !== await rootIdentity(root)) throw new ProjectDataError('conflict', 'Cambio la identidad de la raiz durante la inspeccion.');
  return { status: 'contrastado', files: observed, readOnly: true, attribution: 'no_atribuida_al_ejecutor' };
}
