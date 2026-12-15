import path from 'node:path';
import { ProjectDataError } from '../contratos/registros-proyecto.mjs';
import { artifactDescriptor } from '../contratos/catalogo-artefactos.mjs';
import { calcularMedicion } from '../contratos/medicion-pruebas.mjs';
import { leerArtefacto } from './artefactos-proyecto.mjs';

export async function leerMedicion({ workspace, trialPath, definitionPath, observationsPath, includeSensitive = false }, { read = leerArtefacto } = {}) {
  if (includeSensitive !== true) throw new ProjectDataError('project_denied', 'La medicion comercial requiere consentimiento sensible de lectura.');
  const paths = [trialPath, definitionPath, observationsPath];
  const descriptors = paths.map(artifactDescriptor);
  if (new Set(paths).size !== 3 || descriptors.some((entry) => entry.area !== 'negocio') ||
      descriptors[0].format !== 'md' || descriptors.slice(1).some((entry) => entry.format !== 'csv') ||
      new Set(paths.map((file) => path.posix.dirname(file))).size !== 1) {
    throw new ProjectDataError('project_denied', 'Selecciona tres fuentes distintas de una misma prueba dentro del area sensible.');
  }
  const sources = [];
  for (const file of paths) sources.push(await read({ workspace, path: file, includeSensitive: true }));
  const result = calcularMedicion({ prueba: sources[0].content, metricas: sources[1].content, observaciones: sources[2].content });
  for (const [index, file] of paths.entries()) {
    const current = await read({ workspace, path: file, includeSensitive: true });
    if (current.hash !== sources[index].hash) throw new ProjectDataError('conflict', 'Una fuente cambio durante la medicion. No se devuelve el resultado; vuelve a consultar.');
  }
  return {
    ...result, calculadoEn: new Date().toISOString(), consistencia: 'huellas_revalidadas_sin_transaccion_multifichero',
    fuentes: sources.map(({ path, hash, bytes }) => ({ path, hash, bytes }))
  };
}
