import path from 'node:path';
import { promises as fs } from 'node:fs';
import { empaquetar, VERSION_ACTUAL } from './empaquetar.mjs';
import { aplicarActualizacion, planificar, leerManifiestoInstalado } from './actualizar.mjs';
import { validarGestionados } from './empaquetar.mjs';
import { leerPaquete, MANIFEST } from './paquete-publico.mjs';
import { resolveWorkspace, safeEntry, rootIdentity, readManaged } from '../../sistema-lmb/operaciones/almacen-proyecto.mjs';

export const VERSION_DEFECTO = VERSION_ACTUAL;
export const MANIFIESTO_VACIO = { version: '0.0.0', files: [] };

function error(mensaje, code) {
  return Object.assign(new Error(mensaje), { code });
}

function dentroDe(hijo, padre) {
  const relativa = path.relative(padre, hijo);
  return relativa === '' || (!relativa.startsWith('..') && !path.isAbsolute(relativa));
}

async function esDirectorio(ruta) {
  try { return (await fs.stat(ruta)).isDirectory(); } catch { return false; }
}

export function validarRaices({ sistema, proyecto }) {
  if (typeof sistema !== 'string' || !path.isAbsolute(sistema)) throw error('sistema debe ser una ruta absoluta.', 'validation_error');
  if (typeof proyecto !== 'string' || !path.isAbsolute(proyecto)) throw error('proyecto debe ser una ruta absoluta.', 'validation_error');
  const s = path.resolve(sistema);
  const p = path.resolve(proyecto);
  if (path.parse(p).root === p || path.parse(s).root === s) throw error('No se puede instalar en la raíz de una unidad.', 'raices_invalidas');
  if (s === p) throw error('El proyecto no puede ser la propia carpeta del sistema.', 'raices_invalidas');
  if (dentroDe(s, p)) throw error('El sistema no puede estar dentro del proyecto.', 'raices_invalidas');
  if (dentroDe(p, s)) throw error('El proyecto no puede estar dentro del sistema.', 'raices_invalidas');
  return { sistema: s, proyecto: p };
}

export async function validarOrigenes({ sistema, proyecto }) {
  validarRaices({ sistema, proyecto });
  const raices = validarRaices({ sistema: await resolveWorkspace(sistema), proyecto: await resolveWorkspace(proyecto) });
  if (await rootIdentity(raices.sistema) === await rootIdentity(raices.proyecto)) throw error('Origen y destino son la misma carpeta.', 'raices_invalidas');
  if (!(await esDirectorio(raices.proyecto))) throw error(`La carpeta del proyecto no existe: ${raices.proyecto}`, 'proyecto_ausente');
  const requisitos = ['AGENTS.md', 'sistema-lmb/SISTEMA.md', '.kilo/skills/iniciar-proyecto/SKILL.md',
    ...['jefe-proyecto', 'estratega', 'arquitecto', 'creativo', 'redactor', 'desarrollador'].map((name) => `.kilo/agents/${name}.md`)];
  const faltantes = [];
  for (const rel of requisitos) {
    const target = await safeEntry(raices.sistema, rel.split('/'), true);
    if (!target || !(await fs.lstat(target)).isFile()) faltantes.push(rel);
  }
  if (faltantes.length > 0) throw error(`El sistema no está completo en ${raices.sistema}: falta ${faltantes.join(', ')}`, 'sistema_incompleto');
  return raices;
}

async function paqueteNuevo(sistema, version) {
  if (await readManaged(sistema, [MANIFEST], { optional: true })) {
    const { manifest } = await leerPaquete(sistema);
    if (version !== undefined && version !== manifest.version) throw error('La versión solicitada no coincide con el paquete.', 'validation_error');
    return manifest;
  }
  return empaquetar({ raiz: sistema, version: version ?? VERSION_DEFECTO });
}

export async function planificarProyecto({ sistema, proyecto, version }) {
  const raices = await validarOrigenes({ sistema, proyecto });
  const nuevo = await paqueteNuevo(raices.sistema, version);
  const referencia = validarGestionados((await leerManifiestoInstalado(raices.proyecto)) ?? MANIFIESTO_VACIO, { permitirRetirados: true });
  const acciones = await planificar({ referencia, nuevo, raiz: raices.proyecto });
  return { sistema: raices.sistema, proyecto: raices.proyecto, versionInstalada: referencia.version, versionDisponible: nuevo.version, acciones, total: nuevo.files.length };
}

export async function instalarProyecto({ sistema, proyecto, version }) {
  const raices = await validarOrigenes({ sistema, proyecto });
  const nuevo = await paqueteNuevo(raices.sistema, version);
  const referencia = validarGestionados((await leerManifiestoInstalado(raices.proyecto)) ?? MANIFIESTO_VACIO, { permitirRetirados: true });
  const backupRoot = path.join(raices.proyecto, '.lmb', 'respaldos');
  const resultado = await aplicarActualizacion({ raiz: raices.proyecto, nuevoRoot: raices.sistema, referencia, nuevo, backupRoot });
  const conflictos = resultado.acciones.filter((a) => a.tipo === 'conflicto').map((a) => a.path);
  const aplicados = resultado.applied ? resultado.acciones.filter((a) => ['actualizar', 'añadir', 'eliminar'].includes(a.tipo)).map((a) => a.path) : [];
  return { proyecto: raices.proyecto, version: resultado.applied ? nuevo.version : referencia.version, versionDisponible: nuevo.version,
    instalado: resultado.applied || referencia.files.length > 0, completo: resultado.applied, status: resultado.applied ? 'ok' : 'conflict', aplicados,
    conservados: resultado.acciones.filter((a) => a.tipo === 'conservar').map((a) => a.path), conflictos, backupDir: resultado.backupDir, total: nuevo.files.length };
}

export async function verificarProyecto({ sistema, proyecto, version }) {
  const raices = await validarOrigenes({ sistema, proyecto });
  const nuevo = await paqueteNuevo(raices.sistema, version);
  const referencia = await leerManifiestoInstalado(raices.proyecto);
  if (!referencia) return { proyecto: raices.proyecto, instalado: false, versionDisponible: nuevo.version };
  validarGestionados(referencia, { permitirRetirados: true });
  const acciones = await planificar({ referencia, nuevo, raiz: raices.proyecto });
  const pendientes = acciones.filter((a) => a.tipo !== 'intacto');
  return {
    proyecto: raices.proyecto,
    instalado: true,
    versionInstalada: referencia.version,
    versionDisponible: nuevo.version,
    alDia: pendientes.length === 0,
    pendientes: pendientes.map((a) => ({ tipo: a.tipo, path: a.path })),
    conflictos: pendientes.filter((a) => a.tipo === 'conflicto').map((a) => a.path),
    total: nuevo.files.length,
  };
}
