import { ProjectDataError, validateContext } from '../contratos/registros-proyecto.mjs';
import { artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { isSensitivePath } from './privacidad.mjs';
import { resolveWorkspace, readManaged, parseJson, hashBytes, rootIdentity, dataParts } from './almacen-proyecto.mjs';
import { leerArtefacto } from './artefactos-proyecto.mjs';
import { trackingCategories, proyectarSeguimiento, prepararCambioTabla, prepararAltaTabla } from '../contratos/seguimiento-tablas.mjs';

const registryParts = ['.lmb', 'fuentes-seguimiento.json'];
const defaults = { decisiones: 'estado/DECISIONES.md', tareas: 'estado/PRIORIDADES.md', objetivos: 'estado/OBJETIVOS.md' };
function invalid() { throw new ProjectDataError('validation_error', 'Registro de fuentes de seguimiento no valido. Solo admite rutas del catalogo, no datos o permisos.'); }

async function bindings(root) {
  const raw = await readManaged(root, registryParts, { optional: true, maxBytes: 8192 });
  let sources = {};
  if (raw) {
    const registry = parseJson(raw.bytes, 'fuentes_seguimiento');
    if (!registry || typeof registry !== 'object' || Array.isArray(registry) || registry.schemaVersion !== 1 || Object.keys(registry).some((key) => !['schemaVersion', 'sources'].includes(key)) ||
        !registry.sources || typeof registry.sources !== 'object' || Array.isArray(registry.sources) || Object.keys(registry.sources).some((key) => !trackingCategories.includes(key))) invalid();
    for (const file of Object.values(registry.sources)) artifactDescriptor(file);
    sources = registry.sources;
  }
  let referencedGoal = false;
  if (!Object.hasOwn(sources, 'objetivos')) {
    const context = await readManaged(root, [...dataParts, 'context.json'], { optional: true });
    if (context) {
      const value = parseJson(context.bytes, 'context'); validateContext(value, value.projectId);
      referencedGoal = Object.hasOwn(value.data, 'goalRef');
    }
  }
  return { sources, registryHash: raw?.hash ?? null, referencedGoal };
}

export async function leerSeguimiento({ workspace, category = null, includeSensitive = false }) {
  if (category !== null && !trackingCategories.includes(category) || typeof includeSensitive !== 'boolean') invalid();
  const root = await resolveWorkspace(workspace), configuration = await bindings(root), rootId = await rootIdentity(root), views = [];
  for (const kind of category ? [category] : trackingCategories) {
    if (kind === 'objetivos' && configuration.referencedGoal && !Object.hasOwn(configuration.sources, kind)) {
      views.push({ category: kind, status: 'referencia_por_adoptar', message: 'Contexto referencia un objetivo. Adoptar su fuente antes de crear otra; no se abre automaticamente.', statesAreDeclared: true }); continue;
    }
    const relative = configuration.sources[kind] ?? defaults[kind], descriptor = artifactDescriptor(relative);
    const sensitive = isSensitivePath(relative);
    if (sensitive && !includeSensitive) { views.push({ category: kind, status: 'protegida', readOnly: true, statesAreDeclared: true }); continue; }
    const bindingHash = hashBytes(JSON.stringify([rootId, kind, relative, configuration.registryHash]));
    let source;
    try { source = await leerArtefacto({ workspace: root, path: relative, includeSensitive }); }
    catch (error) {
      if (error.code !== 'not_found') throw error;
      views.push({ category: kind, status: 'fuente_ausente', source: { path: relative, format: descriptor.format, sensitive, editable: false, origin: Object.hasOwn(configuration.sources, kind) ? 'adoptada' : 'convencion' }, readOnly: true, bindingHash, statesAreDeclared: true }); continue;
    }
    const projection = proyectarSeguimiento({ content: source.content, format: source.format, category: kind });
    const editable = !sensitive && descriptor.editable;
    views.push({ ...projection, source: { path: relative, hash: source.hash, format: source.format, origin: Object.hasOwn(configuration.sources, kind) ? 'adoptada' : 'convencion', sensitive, editable },
      bindingHash, readOnly: !editable, records: projection.records.map((record) => ({ ...record, editable: editable && record.editable })) });
  }
  return { schemaVersion: 1, views, derived: true, progress: null };
}

// Prepare a complete immutable request for the existing document writer. The
// browser retries those exact bytes; this function never creates or writes files.
export async function prepararCambioSeguimiento({ workspace, category, sourcePath, expectedHash, bindingHash, locator, changes, newRecord, tableId, includeSensitive = false }) {
  if (!trackingCategories.includes(category)) invalid();
  const view = (await leerSeguimiento({ workspace, category, includeSensitive })).views[0];
  if (view.readOnly || view.status === 'protegida') throw new ProjectDataError('project_denied', 'Esta fuente de seguimiento es solo lectura; la adopcion no amplia permisos.');
  if (view.source?.path !== sourcePath || view.bindingHash !== bindingHash || view.source?.hash !== expectedHash) throw new ProjectDataError('conflict', 'Cambio la fuente o su adopcion. Revisa el documento antes de preparar otro envio.');
  const source = await leerArtefacto({ workspace, path: sourcePath, includeSensitive: false });
  if (source.hash !== expectedHash) throw new ProjectDataError('conflict', 'El documento cambio durante la preparacion.');
  if (Boolean(newRecord) === Boolean(changes)) invalid();
  const input = { content: source.content, format: source.format, category };
  const content = newRecord ? prepararAltaTabla({ ...input, tableId, values: newRecord }) : prepararCambioTabla({ ...input, locator, changes });
  const latest = (await leerSeguimiento({ workspace, category, includeSensitive: false })).views[0];
  if (latest.bindingHash !== bindingHash || latest.source?.hash !== expectedHash) throw new ProjectDataError('conflict', 'Cambio la fuente mientras se preparaba el envio.');
  return { path: sourcePath, expectedHash, content, writesPerformed: false, bindingHash, statesAreDeclared: true };
}
