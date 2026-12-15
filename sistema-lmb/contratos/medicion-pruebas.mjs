import { parseCsv } from './csv.mjs';
import { ProjectDataError } from './registros-proyecto.mjs';

const metricColumns = ['id', 'tipo', 'numerador', 'denominador', 'modo', 'entidad', 'cohorte', 'desde', 'hasta', 'naturaleza', 'cobertura', 'fuente'];
const eventColumns = ['id', 'fecha', 'tipo', 'unidad_id', 'entidad', 'cohorte', 'naturaleza', 'fuente'];
const identifier = /^[a-z0-9][a-z0-9_-]{0,79}$/i;
const trialStates = ['propuesta', 'acordada', 'no_realizada', 'detenida', 'ejecutada'];

function invalid(field, row = 0) {
  throw new ProjectDataError('validation_error', `Medicion no valida: ${field}, fila ${row}. Revisa la fuente local; no se devuelven sus valores.`);
}
function text(value, field) {
  if (typeof value !== 'string' || Buffer.byteLength(value) > 1024 * 1024 || value.includes('\0')) invalid(field);
  return value;
}
function calendar(value) {
  const stamp = /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  return Number.isFinite(stamp) && new Date(stamp).toISOString().slice(0, 10) === value;
}
function table(content, columns, field) {
  let csv;
  try { csv = parseCsv(text(content, field)); } catch { invalid(field); }
  if (csv.ambiguous || csv.rows[0]?.length !== columns.length || !columns.every((name, index) => csv.rows[0][index] === name)) invalid(`${field}: cabecera`, 1);
  const ids = new Set();
  return csv.rows.slice(1).map((values, index) => {
    const row = index + 2;
    if (values.length !== columns.length) invalid(`${field}: columnas`, row);
    for (const value of values) if (value !== value.trim() || value.length > 1000 || /[\x00-\x1f\x7f]/.test(value) || /^[=+@-]/.test(value)) invalid(`${field}: formato`, row);
    const record = Object.fromEntries(columns.map((name, column) => [name, values[column]]));
    if (!identifier.test(record.id) || ids.has(record.id)) invalid(`${field}: id`, row);
    ids.add(record.id);
    for (const name of ['entidad', 'cohorte']) if (!identifier.test(record[name])) invalid(`${field}: ${name}`, row);
    if (!['observado', 'simulado'].includes(record.naturaleza)) invalid(`${field}: naturaleza`, row);
    return record;
  });
}

export function leerDefinicionPrueba(content) {
  const source = text(content, 'prueba').replace(/^\uFEFF/, '');
  const get = (field) => {
    const matches = [...source.matchAll(new RegExp(`^${field}: ([^\\r\\n]+)$`, 'gm'))];
    if (matches.length !== 1) invalid(`prueba: ${field}`);
    return matches[0][1];
  };
  const id = get('ID'), versionText = get('Version'), estado = get('Estado');
  if (!identifier.test(id) || !/^[1-9]\d{0,8}$/.test(versionText) || !trialStates.includes(estado)) invalid('prueba: metadata');
  return { id, version: Number(versionText), estado };
}

function percentage(numerator, denominator) {
  const divisor = BigInt(denominator);
  const hundredths = (BigInt(numerator) * 10000n + divisor / 2n) / divisor;
  return `${hundredths / 100n}.${String(hundredths % 100n).padStart(2, '0')}`;
}

// Derive results from declared records, not market truth, causality or forecasts.
export function calcularMedicion({ prueba, metricas, observaciones }) {
  const trial = leerDefinicionPrueba(prueba);
  const definitions = table(metricas, metricColumns, 'metricas');
  if (!definitions.length || definitions.length > 100) invalid('metricas: cantidad');
  for (const [index, metric] of definitions.entries()) {
    if (!['conteo', 'proporcion'].includes(metric.tipo) || !['eventos', 'unidades_unicas'].includes(metric.modo)) invalid('metricas: tipo o modo', index + 2);
    if (!identifier.test(metric.numerador) || !calendar(metric.desde) || !calendar(metric.hasta) || metric.desde > metric.hasta) invalid('metricas: evento o periodo', index + 2);
    if (metric.tipo === 'conteo' ? metric.denominador !== '' : !identifier.test(metric.denominador) || metric.denominador === metric.numerador || metric.modo !== 'unidades_unicas') invalid('metricas: denominador', index + 2);
    if (!['completa', 'parcial', 'desconocida'].includes(metric.cobertura) || metric.cobertura !== 'desconocida' && !metric.fuente) invalid('metricas: cobertura o fuente', index + 2);
  }
  const events = table(observaciones, eventColumns, 'observaciones');
  for (const [index, event] of events.entries()) {
    if (!calendar(event.fecha) || !identifier.test(event.tipo) || !identifier.test(event.unidad_id) || !event.fuente) invalid('observaciones: fecha, evento, unidad o fuente', index + 2);
  }
  const measured = definitions.map((metric) => {
    const included = events.filter((event) => event.entidad === metric.entidad && event.cohorte === metric.cohorte && event.naturaleza === metric.naturaleza && event.fecha >= metric.desde && event.fecha <= metric.hasta);
    const numeratorRows = included.filter((event) => event.tipo === metric.numerador);
    const denominatorRows = included.filter((event) => event.tipo === metric.denominador);
    const numeratorUnits = new Set(numeratorRows.map((event) => event.unidad_id));
    const denominatorUnits = new Set(denominatorRows.map((event) => event.unidad_id));
    const numerator = metric.modo === 'eventos' ? numeratorRows.length : numeratorUnits.size;
    const denominator = metric.tipo === 'proporcion' ? denominatorUnits.size : null;
    const outsideBase = metric.tipo === 'proporcion' && [...numeratorUnits].some((unit) => !denominatorUnits.has(unit));
    const reasons = [];
    let state = 'calculado', result = null;
    if (!['ejecutada', 'detenida'].includes(trial.estado)) {
      state = included.length ? 'inconsistente' : 'no_ejecutada';
      reasons.push(included.length ? 'registros_con_prueba_no_ejecutada' : 'prueba_no_ejecutada');
    } else if (metric.cobertura !== 'completa') {
      state = 'insuficiente'; reasons.push(`cobertura_${metric.cobertura}`);
      if (outsideBase) reasons.push('unidades_sin_base_registrada');
    } else if (outsideBase) {
      state = 'inconsistente'; reasons.push('numerador_fuera_de_base');
    } else if (metric.tipo === 'proporcion' && denominator === 0) {
      state = 'sin_base'; reasons.push('denominador_cero');
    } else result = metric.tipo === 'conteo' ? { conteo: numerator } : { fraccion: { numerador: numerator, denominador: denominator }, porcentaje: percentage(numerator, denominator) };
    return {
      id: metric.id, tipo: metric.tipo, modo: metric.modo, entidad: metric.entidad, cohorte: metric.cohorte,
      periodo: { desde: metric.desde, hasta: metric.hasta, zona: 'UTC', extremos: 'inclusivos' }, naturaleza: metric.naturaleza,
      coberturaDeclarada: { estado: metric.cobertura, fuente: metric.fuente || null }, estado: state, motivos: reasons,
      registrosDisponibles: { numerador: numerator, denominador: denominator }, resultado: result
    };
  });
  return { schemaVersion: 1, prueba: trial, metricas: measured, alcance: 'registros_declarados_sin_validacion_de_mercado', redondeoPorcentaje: 'dos_decimales_mitad_hacia_arriba' };
}
