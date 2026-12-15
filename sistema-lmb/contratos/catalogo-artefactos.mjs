import { ProjectDataError } from './registros-proyecto.mjs';

export const artifactAreas = Object.freeze([
  { id: 'proyecto', title: 'Proyecto', directory: '00-proyecto' },
  { id: 'consultoria', title: 'Consultoría', directory: '01-consultoria' },
  { id: 'estrategia', title: 'Estrategia', directory: '02-estrategia' },
  { id: 'arquitectura', title: 'Arquitectura', directory: '03-arquitectura' },
  { id: 'contenidos', title: 'Contenidos', directory: '04-contenidos' },
  { id: 'diseno', title: 'Diseño', directory: '05-diseno' },
  { id: 'framework', title: 'Framework visual', directory: '06-framework' },
  { id: 'implementacion', title: 'Implementación', directory: '06-implementacion' },
  { id: 'maquetacion', title: 'Maquetación', directory: '07-maquetacion' },
  { id: 'negocio', title: 'Negocio y finanzas', directory: 'negocio', sensitive: true },
  { id: 'editorial', title: 'Editorial y canales', directory: 'editorial' },
  { id: 'workflows', title: 'Workflows', directory: 'workflows' },
  { id: 'integraciones', title: 'Integraciones', directory: 'integraciones' },
  { id: 'estado', title: 'Estado', directory: 'estado' }
]);

const families = [
  [/^estado-proyecto\.md$/, 'Estado del proyecto', 'revision-estado'],
  [/^estado\/PRIORIDADES\.md$/i, 'Prioridades del proyecto', 'priorizar-proyecto'],
  [/^estado\/IDEAS\.md$/i, 'Ideas conservadas', 'operar-proyecto'],
  [/^estado\/OBJETIVOS\.md$/i, 'Objetivos del proyecto', 'operar-proyecto'],
  [/^estado\/(DECISIONES|ESTADO)\.md$/i, null, 'revision-estado'],
  [/^negocio\/(finanzas|oferta|gastos)\.md$/i, null, 'comercial-revision'],
  [/^negocio\/finanzas\.csv$/i, 'Registro financiero manual', 'comercial-revision'],
  [/^negocio\/investigacion\/[^/]+\.md$/i, null, 'auditoria-negocio'],
  [/^negocio\/consultas\/[^/]+\.md$/i, null, 'consulta-perfiles'],
  [/^negocio\/pruebas\/[^/]+\/(prueba|revision)\.md$/i, null, 'comercial-revision'],
  [/^negocio\/pruebas\/[^/]+\/(metricas|observaciones)\.csv$/i, null, 'comercial-revision'],
  [/^editorial\/(tono|voz)\.md$/i, 'Voz y tono', 'contenido-editorial'],
  [/^editorial\/(canales|piezas)\/[^/]+\.md$/i, null, 'contenido-editorial'],
  [/^workflows\/[^/]+\.md$/i, null, 'operar-proyecto'],
  [/^integraciones\/[^/]+\.md$/i, null, 'preparar-entorno-proyecto'],
  [/^00-proyecto\/exploracion\.md$/, 'Exploración de la idea', 'descubrimiento-proyecto'],
  [/^00-proyecto\/primera-version\.md$/, 'Primera versión y alcance', 'iniciar-proyecto'],
  [/^00-proyecto\/inventario-activos-accesos\.md$/, 'Activos y accesos', 'inventario-activos-accesos'],
  [/^00-proyecto\/auditoria-web-existente\/auditoria-tecnica\.md$/, 'Auditoría técnica', 'auditoria-tecnica-wordpress'],
  [/^00-proyecto\/auditoria-web-existente\/auditoria-seguridad\.md$/, 'Auditoría de seguridad', 'auditoria-seguridad-wordpress'],
  [/^00-proyecto\/auditoria-web-existente\/identidad-visual-actual\.md$/, 'Identidad visual actual', 'revisar-identidad-visual'],
  [/^00-proyecto\/auditoria-web-existente\/plan-intervencion\.md$/, 'Plan de intervención', 'auditar-web-existente'],
  [/^00-proyecto\/auditoria-web-existente\/informe-correcciones\.md$/, 'Informe de correcciones', 'auditar-web-existente'],
  [/\/inventario-urls\.csv$/, 'Inventario de URLs', 'capturar-urls-existentes'],
  [/^01-consultoria\/auditoria-negocio\.md$/, 'Auditoría de negocio', 'auditoria-negocio'],
  [/^02-estrategia\/canales\.md$/, 'Canales del proyecto', 'descubrimiento-proyecto'],
  [/^02-estrategia\/keywords\.csv$/, 'Keywords', 'keywords'],
  [/^02-estrategia\/keywords-suggest\.csv$/, 'Sugerencias de keywords', 'keywords', true],
  [/^02-estrategia\/planificacion-urls\.csv$/, 'Planificación de URLs', 'planificacion-urls'],
  [/^03-arquitectura\/wireframes\.md$/, 'Wireframes', 'wireframes'],
  [/^03-arquitectura\/arquitectura-datos\.md$/, 'Arquitectura de datos', 'arquitectura-datos'],
  [/^03-arquitectura\/stack-proyecto\.md$/, 'Stack del proyecto', 'stack-proyecto'],
  [/^03-arquitectura\/seo-tecnico\.md$/, 'SEO técnico', 'seo-tecnico'],
  [/^03-arquitectura\/automatizaciones\.md$/, 'Diseño de automatizaciones', 'automatizacion-procesos'],
  [/^04-contenidos\/checklist\.md$/, 'Plan de contenidos', 'checklist-contenidos'],
  [/^04-contenidos\/templates\/[^/]+\.md$/, null, 'contenido-template'],
  [/^04-contenidos\/dinamico\/[^/]+\.md$/, null, 'contenido-dinamico'],
  [/^04-contenidos\/[^/]+\.md$/, null, 'contenido-pagina'],
  [/^05-diseno\/DESIGN\.md$/, 'Contrato visual', 'gestionar-contrato-visual'],
  [/^05-diseno\/marca\.md$/, 'Marca e identidad', 'crear-marca'],
  [/^05-diseno\/direccion-arte\.md$/, 'Dirección de arte', 'direccion-arte'],
  [/^05-diseno\/contexto-identidad-visual\.md$/, 'Identidad visual', 'revisar-identidad-visual'],
  [/^05-diseno\/contexto-visual\//i, null, 'preparar-contexto-visual', true],
  [/^05-diseno\/stitch\/(design|prompt-stitch|analisis-preview-stitch)\.md$/i, null, 'explorar-diseno', false, true],
  [/^05-diseno\/exploracion\/(estado|pantallas|decisiones)\.md$/i, null, 'explorar-diseno', false, true],
  [/^05-diseno\/referencias-visuales\/analisis-visual\.md$/, 'Referencias visuales', 'analisis-visual-referencias'],
  [/^06-framework\/motion-system\.md$/, 'Sistema de movimiento', 'crear-motion-system'],
  [/^06-framework\/(framework-ui|mapeo-componentes-datos)\.md$/, null, 'crear-framework-ui'],
  [/^06-implementacion\/setup-proyecto\.md$/, 'Setup del proyecto', 'configurar-entorno-desarrollo'],
  [/^06-implementacion\/entorno-tecnico\.md$/, 'Entorno técnico', 'preparar-entorno-wordpress'],
  [/^06-implementacion\/diagnostico-entorno-wordpress\.md$/, 'Diagnóstico WordPress', 'diagnosticar-entorno-wordpress'],
  [/^06-implementacion\/verificacion-wordpress\.md$/, 'Verificación WordPress', 'verificar-wordpress'],
  [/^06-implementacion\/entorno-n8n\.md$/, 'Entorno n8n', 'preparar-entorno-n8n'],
  [/^06-implementacion\/despliegue-ftp\.md$/, 'Despliegue FTP', 'configurar-despliegue-ftp'],
  [/^06-implementacion\/automatizaciones\.md$/, 'Automatizaciones implementadas', 'implementar-automatizacion-n8n'],
  [/^06-implementacion\/frontend\/inventario-templates-wordpress\.md$/, 'Inventario de templates', 'implementar-templates-wordpress'],
  [/^06-implementacion\/frontend\/mapeo-diseno-stack\.md$/, 'Mapeo diseño-stack', 'implementar-templates-wordpress'],
  [/^06-implementacion\/frontend\/seo-tecnico\.md$/, 'SEO implementado', 'implementar-seo-tecnico'],
  [/^06-implementacion\/mantenimiento\/(diagnostico-mantenimiento|registro-mantenimiento)\.md$/, null, 'mantenimiento-wordpress'],
  [/^06-implementacion\/informe-verificacion-final\.md$/, 'Verificación final', 'revision-final-proyecto'],
  [/^07-maquetacion\/[^/]+\.md$/, null, 'crear-maqueta-template']
];

export function artifactDescriptor(relative) {
  if (typeof relative !== 'string' || relative.length > 1000 || /[\\:\x00-\x1f\x7f]/.test(relative)) {
    throw new ProjectDataError('project_denied', 'Ruta de documento no permitida.');
  }
  const parts = relative.split('/');
  if (parts.length > 8 || parts.some((part) => !part || part === '.' || part === '..' || part.startsWith('.') ||
      /[ .]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) {
    throw new ProjectDataError('project_denied', 'Ruta de documento no permitida.');
  }
  const area = relative === 'estado-proyecto.md'
    ? artifactAreas.find((entry) => entry.id === 'estado')
    : artifactAreas.find((entry) => entry.directory === parts[0]);
  if (!area || parts[0] === '00-proyecto' && parts[1]?.toLowerCase() === 'lmb' || !/\.(md|csv)$/.test(relative)) {
    throw new ProjectDataError('project_denied', 'Este archivo no pertenece al catálogo de documentos del proyecto.');
  }
  const family = families.find(([pattern]) => pattern.test(relative));
  return {
    path: relative,
    title: family?.[1] ?? parts.at(-1).replace(/\.(md|csv)$/, '').replace(/[-_]/g, ' '),
    area: area.id,
    format: relative.endsWith('.csv') ? 'csv' : 'md',
    editable: !family?.[3] && !family?.[4],
    derived: Boolean(family?.[3]),
    historical: Boolean(family?.[4]),
    producer: family?.[2] ?? null
  };
}
