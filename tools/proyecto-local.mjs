import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { leerPaquete } from './distribucion/paquete-publico.mjs';
import { validarGestionados } from './distribucion/empaquetar.mjs';
import { planificarProyecto, instalarProyecto } from './distribucion/instalar-proyecto.mjs';
import { leerManifiestoInstalado, recuperarActualizacion } from './distribucion/actualizar.mjs';
import { resolveWorkspace, readManaged, atomicManaged, withProjectLock, requireNoPending, requireNoArtifactPending } from '../sistema-lmb/operaciones/almacen-proyecto.mjs';

const ownRoot = fileURLToPath(new URL('..', import.meta.url));
const marker = ['.lmb', 'manifiesto-instalado.json'];

export async function iniciarProyecto({ workspace }) {
  const root = await resolveWorkspace(workspace);
  return withProjectLock(root, async () => {
    await requireNoPending(root); await requireNoArtifactPending(root);
    if (await readManaged(root, ['.lmb', 'update-pending.json'], { optional: true })) throw new Error('Recupera primero la actualización interrumpida.');
    const installed = await leerManifiestoInstalado(root);
    if (installed) {
      validarGestionados(installed, { permitirRetirados: true });
      return { initialized: false, version: installed.version, project: path.basename(root), workspace: root, existingMethodPreserved: true };
    }
    const { manifest, manifestHash } = await leerPaquete(root);
    await atomicManaged(root, marker, Buffer.from(JSON.stringify(manifest, null, 2)), { expectedHash: null });
    return { initialized: true, version: manifest.version, project: path.basename(root), workspace: root, packageHash: manifestHash,
      message: 'Base del método registrada. Continúa la conversación con el Jefe de Proyecto; no se ha creado un briefing ni se ha aprobado un alcance.' };
  });
}

export async function actualizarProyectoLocal({ workspace, desde, aplicar = false }) {
  const root = await resolveWorkspace(workspace), source = await resolveWorkspace(desde);
  if (await readManaged(source, marker, { optional: true })) throw new Error('Selecciona el paquete nuevo extraído, no otro proyecto ya iniciado.');
  const { manifest } = await leerPaquete(source);
  const current = await leerManifiestoInstalado(root);
  if (!current) throw new Error('Este proyecto no tiene una base registrada. No se adopta automáticamente: revisa su origen con el Jefe.');
  return aplicar ? instalarProyecto({ sistema: source, proyecto: root, version: manifest.version })
    : planificarProyecto({ sistema: source, proyecto: root, version: manifest.version });
}

export async function ejecutarLocal(argv, workspace = ownRoot) {
  const [order, ...options] = argv;
  let desde, aplicar = false, open = false, puerto = 0;
  for (let index = 0; index < options.length; index++) {
    const option = options[index];
    if (option === '--json') continue;
    if (option === '--desde' && options[index + 1]) desde = options[++index];
    else if (option === '--aplicar') aplicar = true;
    else if (option === '--open') open = true;
    else if (option === '--port' && options[index + 1]) puerto = Number(options[++index]);
    else throw new Error('Opción local no reconocida.');
  }
  if (order === 'iniciar' && !desde && !aplicar && !open && puerto === 0) return iniciarProyecto({ workspace });
  if (order === 'actualizar' && desde && !open && puerto === 0) return actualizarProyectoLocal({ workspace, desde, aplicar });
  if (order === 'recuperar' && !desde && !aplicar && !open && puerto === 0) return recuperarActualizacion({ raiz: workspace });
  if (order === 'panel' && !desde && !aplicar) {
    if (!await readManaged(workspace, ['tools', 'panel', 'servidor.mjs'], { optional: true })) {
      throw Object.assign(new Error('Esta entrega no incluye panel. Puedes seguir trabajando en Kilo; para usar el panel necesitas una entrega exportada con esa opcion.'), { code: 'panel_not_included' });
    }
    const { iniciarPanel } = await import('./panel/servidor.mjs');
    return iniciarPanel({ workspace, puerto, open });
  }
  throw new Error('Operación local no reconocida o combinación de opciones no permitida.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await ejecutarLocal(process.argv.slice(2));
    if (process.argv[2] !== 'panel') console.log(JSON.stringify(result, null, 2));
    if (result.status === 'conflict') process.exitCode = 3;
  } catch (error) { console.error(JSON.stringify({ error: error.code ?? 'local_operation_error', message: error.message })); process.exitCode = 1; }
}
