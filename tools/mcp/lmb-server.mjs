import readline from 'node:readline';
import path from 'node:path';
import { promises as fs } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crearPermiso } from '../../sistema-lmb/operaciones/permisos.mjs';
import { readProject, resumeProject, selectProfiles } from '../../sistema-lmb/operaciones/lectura-proyecto.mjs';
import { escribirContexto, escribirPerfil, cambiarEstadoPerfil, recoverProject, recordHash } from '../../sistema-lmb/operaciones/escritura-proyecto.mjs';
import { listarArtefactos, leerArtefacto, escribirArtefacto, recuperarArtefacto } from '../../sistema-lmb/operaciones/artefactos-proyecto.mjs';
import { applyPublicCommercialPolicy, publicContext, publicResume, publicSnapshot,
  readContextForPublicWrite } from '../../sistema-lmb/operaciones/privacidad.mjs';

const protocolVersion = '2025-03-26';
const serverInfo = { name: 'lmb', version: '0.1.0' };

const herramientas = [
  { name: 'lmb_leer_proyecto', description: 'Lee el contexto y los perfiles de un proyecto autorizado; omite el comercial heredado.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' } }, required: ['workspace', 'project'] } },
  { name: 'lmb_resumir_proyecto', description: 'Reconstruye un resumen del proyecto desde disco.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' } }, required: ['workspace', 'project'] } },
  { name: 'lmb_listar_perfiles', description: 'Selecciona perfiles del proyecto (all/group/one).',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' },
      seleccion: { type: 'object' }, includeArchived: { type: 'boolean' } }, required: ['workspace', 'project'] } },
  { name: 'lmb_escribir_contexto', description: 'Crea contexto o actualiza con expectedVersion y expectedHash de la lectura previa.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' },
      contexto: { type: 'object' }, expectedVersion: { type: ['integer', 'null'], minimum: 1 }, expectedHash: { type: ['string', 'null'], pattern: '^[a-f0-9]{64}$' }, operationId: { type: 'string' } }, required: ['workspace', 'project', 'contexto', 'operationId'] } },
  { name: 'lmb_escribir_perfil', description: 'Crea perfil o actualiza con expectedVersion y expectedHash de la lectura previa.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' },
      perfil: { type: 'object' }, expectedVersion: { type: ['integer', 'null'], minimum: 1 }, expectedHash: { type: ['string', 'null'], pattern: '^[a-f0-9]{64}$' }, operationId: { type: 'string' } }, required: ['workspace', 'project', 'perfil', 'operationId'] } },
  { name: 'lmb_cambiar_estado_perfil', description: 'Archiva o restaura un perfil.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' },
      id: { type: 'string' }, estado: { type: 'string', enum: ['activo', 'archivado'] }, expectedVersion: { type: 'integer', minimum: 1 }, expectedHash: { type: 'string', pattern: '^[a-f0-9]{64}$' }, operationId: { type: 'string' } }, required: ['workspace', 'project', 'id', 'estado', 'expectedVersion', 'expectedHash', 'operationId'] } },
  { name: 'lmb_recuperar_proyecto', description: 'Completa un guardado interrumpido verificable; nunca pisa una edicion ajena.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, project: { type: 'string' } }, required: ['workspace', 'project'] } },
  { name: 'lmb_listar_documentos', description: 'Lista documentos MD/CSV del catálogo local; omite negocio/ y no explora código ni configuración privada.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' } }, required: ['workspace'], additionalProperties: false } },
  { name: 'lmb_leer_documento', description: 'Lee un documento existente y su huella; deniega negocio/ sin consentimiento local de panel.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, path: { type: 'string' } }, required: ['workspace', 'path'], additionalProperties: false } },
  { name: 'lmb_escribir_documento', description: 'Edita MD/CSV existente con expectedHash y operationId; reintentar conserva la petición exacta.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' }, path: { type: 'string' }, content: { type: 'string' },
      expectedHash: { type: 'string', pattern: '^[a-f0-9]{64}$' }, operationId: { type: 'string' } },
      required: ['workspace', 'path', 'content', 'expectedHash', 'operationId'], additionalProperties: false } },
  { name: 'lmb_recuperar_documento', description: 'Recupera una edición de documento interrumpida solo si los bytes conocidos lo permiten.',
    inputSchema: { type: 'object', properties: { workspace: { type: 'string' } }, required: ['workspace'], additionalProperties: false } }
];

function respuesta(id, result) { return JSON.stringify({ jsonrpc: '2.0', id, result }); }
function fallo(id, code, message) { return JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }); }

async function llamar(name, args, permitir) {
  const workspace = await permitir(args.workspace);
  if (!workspace) return { ok: false, error: 'project_denied', message: 'Workspace no permitido.' };
  try {
    switch (name) {
      case 'lmb_leer_proyecto': return { ok: true, valor: publicSnapshot(await readProject({ workspace, projectId: args.project })) };
      case 'lmb_resumir_proyecto': return { ok: true, valor: publicResume(resumeProject(await readProject({ workspace, projectId: args.project }))) };
      case 'lmb_listar_perfiles': {
        const snapshot = await readProject({ workspace, projectId: args.project });
        return { ok: true, valor: selectProfiles(snapshot, args.seleccion ?? { type: 'all' }, { includeArchived: Boolean(args.includeArchived) }) };
      }
      case 'lmb_escribir_contexto':
        {
          const existing = await readContextForPublicWrite(workspace);
          const contexto = applyPublicCommercialPolicy(args.contexto, existing);
          const valor = await escribirContexto({ workspace, projectId: args.project, contexto,
            expectedVersion: args.expectedVersion ?? null, expectedHash: args.expectedHash ?? null, operationId: args.operationId });
          return { ok: true, valor: publicContext(valor), hash: recordHash(valor) };
        }
      case 'lmb_escribir_perfil':
        {
          const valor = await escribirPerfil({ workspace, projectId: args.project, perfil: args.perfil,
            expectedVersion: args.expectedVersion ?? null, expectedHash: args.expectedHash ?? null, operationId: args.operationId });
          return { ok: true, valor, hash: recordHash(valor) };
        }
      case 'lmb_cambiar_estado_perfil':
        {
          const valor = await cambiarEstadoPerfil({ workspace, projectId: args.project, id: args.id,
            estado: args.estado, expectedVersion: args.expectedVersion, expectedHash: args.expectedHash, operationId: args.operationId });
          return { ok: true, valor, hash: recordHash(valor) };
        }
      case 'lmb_recuperar_proyecto': return { ok: true, valor: await recoverProject({ workspace, projectId: args.project }) };
      case 'lmb_listar_documentos': return { ok: true, valor: await listarArtefactos({ workspace }) };
      case 'lmb_leer_documento': return { ok: true, valor: await leerArtefacto({ workspace, path: args.path }) };
      case 'lmb_escribir_documento': return { ok: true, valor: await escribirArtefacto({ workspace, path: args.path, content: args.content, expectedHash: args.expectedHash, operationId: args.operationId }) };
      case 'lmb_recuperar_documento': return { ok: true, valor: await recuperarArtefacto({ workspace }) };
      default: return { ok: false, error: 'usage_error', message: 'Herramienta no soportada.' };
    }
  } catch (error) {
    const known = ['validation_error', 'conflict', 'project_denied', 'not_found', 'storage_error', 'recovery_required'].includes(error.code);
    return { ok: false, error: known ? error.code : 'internal_error', message: known ? error.message : 'Unexpected project operation error.', field: known ? error.field : undefined,
      ...(known && error.recoveryKind ? { recoveryKind: error.recoveryKind } : {}) };
  }
}

async function manejar(mensaje, permitir) {
  if (!mensaje || typeof mensaje !== 'object' || mensaje.jsonrpc !== '2.0') return fallo(null, -32600, 'Invalid Request');
  if (mensaje.method === 'initialize') return respuesta(mensaje.id, { protocolVersion, capabilities: { tools: {} }, serverInfo });
  if (mensaje.method === 'ping') return respuesta(mensaje.id, {});
  if (mensaje.method === 'notifications/initialized') return null;
  if (mensaje.method === 'tools/list') return respuesta(mensaje.id, { tools: herramientas });
  if (mensaje.method === 'tools/call') {
    const { name, arguments: args } = mensaje.params ?? {};
    const resultado = await llamar(name, args ?? {}, permitir);
    if (!resultado.ok) {
      return respuesta(mensaje.id, { content: [{ type: 'text', text: JSON.stringify({ error: resultado.error, message: resultado.message, ...(resultado.field ? { field: resultado.field } : {}), ...(resultado.recoveryKind ? { recoveryKind: resultado.recoveryKind } : {}) }) }], isError: true });
    }
    return respuesta(mensaje.id, { content: [{ type: 'text', text: JSON.stringify(resultado.valor) }],
      ...(resultado.hash ? { _meta: { 'lmb/recordHash': resultado.hash } } : {}) });
  }
  return fallo(mensaje.id, -32601, 'Method not found');
}

export async function ejecutarServidorMCP({ allowedWorkspaces, input = process.stdin, output = process.stdout }) {
  const { permitir } = await crearPermiso(allowedWorkspaces);
  const lector = readline.createInterface({ input, crlfDelay: Infinity });
  for await (const linea of lector) {
    if (!linea.trim()) continue;
    let mensaje;
    try { mensaje = JSON.parse(linea); }
    catch { output.write(`${fallo(null, -32700, 'Parse error')}\n`); continue; }
    const salida = await manejar(mensaje, permitir);
    if (salida !== null) output.write(`${salida}\n`);
  }
}

const entrada = process.argv[1] ? await fs.realpath(path.resolve(process.argv[1])).catch(() => null) : null;
if (entrada === await fs.realpath(fileURLToPath(import.meta.url))) {
  const permitidas = (process.env.LMB_ALLOWED_WORKSPACES ?? '').split(path.delimiter).filter(Boolean);
  if (!permitidas.length) { process.stderr.write('Define LMB_ALLOWED_WORKSPACES con rutas absolutas.\n'); process.exit(1); }
  await ejecutarServidorMCP({ allowedWorkspaces: permitidas });
}
