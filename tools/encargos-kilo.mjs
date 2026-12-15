#!/usr/bin/env node
import path from 'node:path';
import { realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ProjectDataError } from '../sistema-lmb/contratos/registros-proyecto.mjs';
import { listarEncargos, leerEncargo, actuarEncargo } from '../sistema-lmb/operaciones/encargos-kilo.mjs';
import { prepararPlanCodigo, verificarPlanCodigo } from '../sistema-lmb/operaciones/plan-codigo-local.mjs';

export async function run(args, input = '') {
  const [command, ...flags] = args, options = {};
  if (!['list', 'get', 'action', 'plan-code', 'check-code'].includes(command)) throw new ProjectDataError('usage_error', 'Usa list|get|action|plan-code|check-code --workspace RUTA --include-sensitive [--id ID]. Acciones y planes reciben JSON por stdin, no prompts o credenciales en argv.');
  for (let index = 0; index < flags.length; index++) {
    const flag = flags[index];
    if (!['--workspace', '--id', '--include-sensitive'].includes(flag) || Object.hasOwn(options, flag)) throw new ProjectDataError('usage_error', 'Opcion de encargos no valida.');
    if (flag === '--include-sensitive') options[flag] = true;
    else { if (!flags[index + 1] || flags[index + 1].startsWith('--')) throw new ProjectDataError('usage_error', 'Falta valor de opcion.'); options[flag] = flags[++index]; }
  }
  const common = { workspace: options['--workspace'], includeSensitive: options['--include-sensitive'] === true };
  const needsId = ['get', 'action'].includes(command);
  if (!common.workspace || needsId && !options['--id'] || !needsId && options['--id']) throw new ProjectDataError('usage_error', 'Seleccion de workspace/encargo no valida.');
  if (command === 'list') return listarEncargos(common);
  if (command === 'get') return leerEncargo({ ...common, id: options['--id'] });
  let value;
  try { value = JSON.parse(input); } catch { throw new ProjectDataError('validation_error', 'JSON de accion no valido; no se muestra su contenido.'); }
  if (command === 'plan-code') return prepararPlanCodigo({ ...common, request: value });
  if (command === 'check-code') return verificarPlanCodigo({ ...common, plan: value });
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).some((key) => !['action', 'payload', 'expectedHash', 'operationId'].includes(key))) throw new ProjectDataError('validation_error', 'Campos de accion no validos.');
  return actuarEncargo({ ...common, ...value, id: options['--id'] });
}
const entry = process.argv[1] ? await realpath(path.resolve(process.argv[1])).catch(() => null) : null;
if (entry === await realpath(fileURLToPath(import.meta.url))) {
  try {
    let input = '';
    if (['action', 'plan-code', 'check-code'].includes(process.argv[2])) {
      const chunks = []; let size = 0;
      for await (const chunk of process.stdin) { const bytes = Buffer.from(chunk); size += bytes.length; if (size > 64 * 1024) throw new ProjectDataError('validation_error', 'Accion demasiado grande.'); chunks.push(bytes); }
      try { input = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)); } catch { throw new ProjectDataError('validation_error', 'La accion no es UTF-8 valido.'); }
    }
    console.log(JSON.stringify(await run(process.argv.slice(2), input), null, 2));
  } catch (error) {
    const known = error instanceof ProjectDataError;
    console.error(JSON.stringify({ error: known ? error.code : 'internal_error', message: known ? error.message : 'No se pudo consultar o registrar el encargo.', ...(known && error.field ? { field: error.field } : {}) })); process.exitCode = 1;
  }
}
