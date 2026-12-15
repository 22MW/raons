export const schemaVersion = 1;

export class ProjectDataError extends Error {
  constructor(code, message, field) {
    super(message);
    this.name = 'ProjectDataError';
    this.code = code;
    if (field) this.field = field;
  }
}

function requireValue(condition, field, message) {
  if (!condition) throw new ProjectDataError('validation_error', message, field);
}

function object(value, allowed, required, field) {
  requireValue(value !== null && typeof value === 'object' && !Array.isArray(value) &&
    [Object.prototype, null].includes(Object.getPrototypeOf(value)), field, 'Expected an object.');
  requireValue(Object.keys(value).every((key) => allowed.includes(key)), field, 'Unknown field.');
  requireValue(required.every((key) => Object.hasOwn(value, key)), field, 'Required field missing.');
}

function text(value, field) {
  requireValue(typeof value === 'string' && value.trim().length > 0 && value.length <= 10000,
    field, 'Expected nonempty text (maximum 10000 characters).');
}

export function validateId(value, field = 'id') {
  requireValue(typeof value === 'string' && /^[a-z0-9][a-z0-9_-]{0,63}$/.test(value) &&
    !/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(value), field, 'Invalid portable identifier.');
  return value;
}

function version(value, field) {
  requireValue(Number.isSafeInteger(value) && value > 0, field, 'Expected a positive integer version.');
}

function choice(value, values, field) {
  requireValue(values.includes(value), field, 'Unsupported value.');
}

function strings(value, field, values) {
  requireValue(Array.isArray(value), field, 'Expected an array.');
  value.forEach((entry, index) => {
    text(entry, `${field}[${index}]`);
    if (values) choice(entry, values, `${field}[${index}]`);
  });
  requireValue(new Set(value).size === value.length, field, 'Duplicate values.');
}

function timestamp(value, field) {
  requireValue(typeof value === 'string' && Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString() === value, field, 'Expected an ISO UTC timestamp with milliseconds.');
}

function reference(value, field) {
  object(value, ['source', 'version'], ['source', 'version'], field);
  text(value.source, `${field}.source`);
  if (value.version !== null) version(value.version, `${field}.version`);
}

function envelope(value, projectId) {
  validateId(projectId, 'requestedProjectId');
  const fields = ['schemaVersion', 'projectId', 'id', 'version', 'status', 'updatedAt', 'provenance', 'data'];
  object(value, fields, fields, 'record');
  requireValue(value.schemaVersion === schemaVersion, 'schemaVersion', 'Unsupported schema version.');
  validateId(value.projectId, 'projectId');
  if (value.projectId !== projectId) throw new ProjectDataError('project_denied', 'Record belongs to another project.');
  validateId(value.id);
  version(value.version, 'version');
  choice(value.status, ['activo', 'archivado'], 'status');
  timestamp(value.updatedAt, 'updatedAt');
  requireValue(Array.isArray(value.provenance) && value.provenance.length > 0,
    'provenance', 'At least one provenance entry is required.');
  value.provenance.forEach((entry, index) => {
    const field = `provenance[${index}]`;
    object(entry, ['kind', 'source', 'recordedAt', 'note'], ['kind', 'source', 'recordedAt'], field);
    choice(entry.kind, ['observado', 'hipotesis', 'decision_usuario', 'simulacion'], `${field}.kind`);
    text(entry.source, `${field}.source`);
    timestamp(entry.recordedAt, `${field}.recordedAt`);
    if (Object.hasOwn(entry, 'note')) text(entry.note, `${field}.note`);
  });
}

export function validateContext(value, projectId) {
  envelope(value, projectId);
  requireValue(value.id === 'context', 'id', 'Context identifier must be context.');
  const required = ['intent', 'situation', 'purpose', 'nextAction'];
  object(value.data, [...required, 'constraints', 'scopeRef', 'goalRef', 'testRef', 'nextReview', 'capabilities', 'comercial'],
    required, 'data');
  choice(value.data.intent, ['explorar_idea', 'construir', 'proyecto_existente', 'por_acordar',
    'explorar', 'ejecutar', 'vender', 'mejorar', 'personal'], 'data.intent');
  choice(value.data.purpose, ['personal', 'comercial', 'por_acordar'], 'data.purpose');
  text(value.data.situation, 'data.situation');
  text(value.data.nextAction, 'data.nextAction');
  if (Object.hasOwn(value.data, 'constraints')) strings(value.data.constraints, 'data.constraints');
  for (const key of ['scopeRef', 'goalRef', 'testRef']) {
    if (Object.hasOwn(value.data, key)) reference(value.data[key], `data.${key}`);
  }
  if (Object.hasOwn(value.data, 'nextReview')) text(value.data.nextReview, 'data.nextReview');
  if (Object.hasOwn(value.data, 'comercial')) {
    object(value.data.comercial, ['oferta', 'objetivo', 'prueba', 'resultado', 'recomendacion'], [], 'data.comercial');
    for (const key of ['oferta', 'objetivo', 'prueba', 'resultado', 'recomendacion']) {
      if (Object.hasOwn(value.data.comercial, key)) text(value.data.comercial[key], `data.comercial.${key}`);
    }
  }
  if (Object.hasOwn(value.data, 'capabilities')) {
    requireValue(Array.isArray(value.data.capabilities), 'data.capabilities', 'Expected an array.');
    const ids = new Set();
    value.data.capabilities.forEach((entry, index) => {
      const field = `data.capabilities[${index}]`;
      object(entry, ['id', 'status', 'reason'], ['id', 'status'], field);
      validateId(entry.id, `${field}.id`);
      requireValue(!ids.has(entry.id), field, 'Duplicate capability identifier.');
      ids.add(entry.id);
      choice(entry.status, ['previsto', 'activo', 'diferido', 'no_aplicable', 'omitido_expresamente', 'completado'],
        `${field}.status`);
      if (['diferido', 'omitido_expresamente'].includes(entry.status) || Object.hasOwn(entry, 'reason')) {
        text(entry.reason, `${field}.reason`);
      }
    });
  }
  return value;
}

export function validateProfile(value, projectId) {
  envelope(value, projectId);
  const required = ['name', 'situation', 'needs', 'roles', 'uncertainties'];
  const arrays = ['needs', 'roles', 'uncertainties', 'alternatives', 'constraints', 'purchaseCriteria', 'groups'];
  object(value.data, [...required, ...arrays], required, 'data');
  text(value.data.name, 'data.name');
  text(value.data.situation, 'data.situation');
  for (const key of arrays) {
    if (Object.hasOwn(value.data, key)) {
      strings(value.data[key], `data.${key}`, key === 'roles' ? ['usuario', 'decisor', 'pagador'] : undefined);
    }
  }
  value.data.groups?.forEach((id, index) => validateId(id, `data.groups[${index}]`));
  return value;
}
