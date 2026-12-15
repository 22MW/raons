import { createHash } from 'node:crypto';
import { parseCsv } from './csv.mjs';
import { ProjectDataError } from './registros-proyecto.mjs';

export const trackingCategories = Object.freeze(['decisiones', 'tareas', 'objetivos']);
const common = {
  id: ['id', 'codigo'], estado: ['estado', 'estadodeacuerdo', 'estadoacuerdo', 'estadodeclarado'],
  motivo: ['motivo', 'razon'], responsable: ['responsable'], dependencias: ['dependencia', 'dependencias'],
  criterio: ['criterio', 'criteriodesalida', 'salida', 'salidayrevision', 'criteriodesalidarevision'],
  evidencia: ['evidencia', 'fuente', 'fuentes', 'fuentedeacuerdo'], fecha: ['fecha'], impacto: ['impacto']
};
const descriptions = {
  decisiones: { decision: ['decision', 'acuerdo'] },
  tareas: { tarea: ['tarea', 'frente', 'referencia', 'canaltarea'] },
  objetivos: { objetivo: ['objetivo', 'resultadoesperado'] }
};
const identifier = /^[a-z0-9][a-z0-9_.-]{0,79}$/i;
const digest = (value) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
function invalid(message) { throw new ProjectDataError('validation_error', message); }
function columnsFor(headers, category) {
  const aliases = { ...common, ...descriptions[category] }, fields = headers.map((header) => Object.keys(aliases).find((key) => aliases[key].includes(normalize(header))) ?? null);
  const known = fields.filter(Boolean);
  if (!known.includes('id') || !Object.keys(descriptions[category]).some((key) => known.includes(key))) return null;
  return { fields, ambiguous: new Set(known).size !== known.length };
}
function mdCells(line, start) {
  if (!/^ {0,3}\|.*\|\s*$/.test(line) || /[`\\]/.test(line)) return null;
  const pipes = [...line.matchAll(/\|/g)].map((match) => match.index);
  return pipes.slice(0, -1).map((position, index) => ({ start: start + position + 1, end: start + pipes[index + 1], raw: line.slice(position + 1, pipes[index + 1]), value: line.slice(position + 1, pipes[index + 1]).trim() }));
}
function markdownTables(content, category) {
  const lines = []; let offset = 0;
  for (const match of content.matchAll(/([^\r\n]*)(\r\n|\n|\r|$)/g)) {
    if (!match[0]) break;
    lines.push({ text: match[1].replace(/^\uFEFF/, ''), start: offset + (match[1].startsWith('\uFEFF') ? 1 : 0), end: offset + match[1].length, ending: match[2] }); offset += match[0].length;
  }
  const tables = []; let fence = null, comment = false;
  for (let index = 0; index < lines.length - 1; index++) {
    const line = lines[index], fenced = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line.text);
    if (fence) { if (fenced && fenced[1][0] === fence.char && fenced[1].length >= fence.length && !fenced[2].trim()) fence = null; continue; }
    if (comment || line.text.includes('<!--')) { comment = !line.text.includes('-->'); continue; }
    if (fenced) { fence = { char: fenced[1][0], length: fenced[1].length }; continue; }
    const headers = mdCells(line.text, line.start), separator = mdCells(lines[index + 1].text, lines[index + 1].start);
    if (!headers || !separator || headers.length !== separator.length || !separator.every((cell) => /^:?-{3,}:?$/.test(cell.value))) continue;
    const names = headers.map((cell) => cell.value), mapping = columnsFor(names, category);
    if (!mapping) continue;
    const fields = mapping.fields;
    const table = { id: `md-${index}`, format: 'md', headers: names, fields, headerSignature: digest(names), rows: [], end: lines[index + 1].end, ending: line.ending || '\n', valid: !mapping.ambiguous };
    let rowIndex = index + 2;
    while (rowIndex < lines.length && /^ {0,3}\|/.test(lines[rowIndex].text)) {
      const row = lines[rowIndex], cells = mdCells(row.text, row.start);
      if (!cells || cells.length !== names.length) table.valid = false;
      else table.rows.push({ index: rowIndex, cells });
      table.end = row.end; rowIndex++;
    }
    tables.push(table); index = rowIndex - 1;
  }
  return tables;
}
function csvTables(content, category) {
  let parsed;
  try { parsed = parseCsv(content); } catch { return []; }
  if (parsed.ambiguous || !parsed.rows.length) return [];
  const headers = parsed.rows[0].map((cell) => cell.trim()), mapping = columnsFor(headers, category);
  if (!mapping) return [];
  const fields = mapping.fields;
  const rows = []; let row = [], start = content.startsWith('\uFEFF') ? 1 : 0, quoted = false, ending = '\n';
  for (let index = start; index < content.length; index++) {
    const char = content[index];
    if (char === '"') {
      if (quoted && content[index + 1] === '"') { index++; continue; }
      quoted = !quoted;
    }
    if (!quoted && (char === parsed.delimiter || char === '\r' || char === '\n')) {
      row.push({ start, end: index, raw: content.slice(start, index) });
      if (char !== parsed.delimiter) {
        if (char === '\r' && content[index + 1] === '\n') { ending = '\r\n'; index++; } else ending = char;
        rows.push(row); row = [];
      }
      start = index + 1;
    }
  }
  if (row.length || start < content.length) { row.push({ start, end: content.length, raw: content.slice(start) }); rows.push(row); }
  const table = { id: 'csv-0', format: 'csv', headers, fields, headerSignature: digest(headers), delimiter: parsed.delimiter, rows: [], ending, end: content.length, valid: !mapping.ambiguous && rows.length === parsed.rows.length };
  for (let index = 1; index < rows.length; index++) {
    if (rows[index].length !== headers.length || parsed.rows[index]?.length !== headers.length) { table.valid = false; continue; }
    table.rows.push({ index, cells: rows[index].map((cell, column) => ({ ...cell, value: parsed.rows[index][column] })) });
  }
  return [table];
}

export function proyectarSeguimiento({ content, format, category }) {
  if (!trackingCategories.includes(category) || !['md', 'csv'].includes(format) || typeof content !== 'string' || Buffer.byteLength(content) > 1024 * 1024) invalid('Fuente de seguimiento no valida.');
  const tables = format === 'md' ? markdownTables(content, category) : csvTables(content, category), records = [], ids = new Set(), issues = [];
  for (const table of tables) {
    if (!table.valid) { issues.push('sintaxis_o_cabecera_ambigua'); continue; }
    for (const row of table.rows) {
      const values = Object.fromEntries(table.fields.map((field, index) => [field, row.cells[index].value]).filter(([field]) => field));
      if (!identifier.test(values.id) || ids.has(values.id)) issues.push('identidad_ambigua');
      ids.add(values.id);
      records.push({ id: values.id, values, locator: { table: table.id, row: row.index, id: values.id, headerSignature: table.headerSignature }, editableFields: table.fields.filter((field) => field && field !== 'id'), editable: true });
    }
  }
  const ambiguous = issues.length > 0;
  return {
    category, status: ambiguous ? 'ambigua' : tables.length ? 'tabular' : 'sin_registros_reconocibles',
    records: ambiguous ? records.map((record) => ({ ...record, editable: false })) : records,
    issues: [...new Set(issues)], tables: tables.map(({ id, headers, fields, headerSignature, valid }) => ({ id, headers, fields, headerSignature, valid })),
    statesAreDeclared: true, progress: null
  };
}

export function prepararCambioTabla({ content, format, category, locator, changes }) {
  const projection = proyectarSeguimiento({ content, format, category });
  const record = projection.records.find((item) => item.locator.table === locator?.table && item.locator.row === locator?.row && item.id === locator?.id && item.locator.headerSignature === locator?.headerSignature);
  if (projection.status !== 'tabular' || !record?.editable) invalid('La fila no puede editarse con seguridad. Usa su fuente documental.');
  if (!changes || typeof changes !== 'object' || Array.isArray(changes) || !Object.keys(changes).length || Object.keys(changes).some((key) => !record.editableFields.includes(key))) invalid('Campos de seguimiento no editables.');
  for (const value of Object.values(changes)) if (typeof value !== 'string' || value.length > 4000 || /\0/.test(value) || /^[=+@]/.test(value) || format === 'md' && /[|`\\\r\n]/.test(value)) invalid('El valor requiere el editor documental o un formato distinto.');
  const next = { ...record.values, ...changes }, state = normalize(next.estado ?? '');
  if (['acordado', 'acordada', 'validado', 'validada', 'completado', 'completada', 'alcanzado', 'alcanzada'].includes(state) && !next.evidencia?.trim()) invalid('Para declarar acuerdo o logro registra su evidencia en la fuente; el sistema no la verifica por inferencia.');
  const tables = format === 'md' ? markdownTables(content, category) : csvTables(content, category), table = tables.find((entry) => entry.id === locator.table), row = table.rows.find((entry) => entry.index === locator.row);
  const replacements = Object.entries(changes).map(([field, value]) => {
    const cell = row.cells[table.fields.indexOf(field)];
    if (format === 'csv') return { ...cell, text: new RegExp(`["\\r\\n${table.delimiter === '\t' ? '\\t' : table.delimiter}]`).test(value) ? `"${value.replaceAll('"', '""')}"` : value };
    const leading = cell.raw.match(/^\s*/)[0], trailing = cell.raw.slice(leading.length).match(/\s*$/)[0];
    return { ...cell, text: `${leading}${value}${trailing}` };
  }).sort((a, b) => b.start - a.start);
  let result = content;
  for (const replacement of replacements) result = result.slice(0, replacement.start) + replacement.text + result.slice(replacement.end);
  const checked = proyectarSeguimiento({ content: result, format, category });
  if (checked.status !== 'tabular') invalid('El cambio produciria una tabla ambigua. No se guarda.');
  return result;
}

export function prepararAltaTabla({ content, format, category, tableId, values }) {
  const projection = proyectarSeguimiento({ content, format, category });
  if (projection.status !== 'tabular') invalid('No hay una tabla inequivoca para agregar el registro. Prepara o edita su fuente con el agente.');
  const tables = format === 'md' ? markdownTables(content, category) : csvTables(content, category), table = tables.find((entry) => entry.id === tableId);
  if (!table || table.fields.some((field) => field === null)) invalid('La tabla contiene columnas no interpretadas; agregar requiere el editor documental.');
  if (!values || typeof values !== 'object' || Array.isArray(values) || Object.keys(values).some((field) => !table.fields.includes(field))) invalid('Campos de alta no validos.');
  const id = values.id;
  if (typeof id !== 'string' || !identifier.test(id) || projection.records.some((entry) => entry.id === id)) invalid('Identificador ausente o ya registrado en esta fuente.');
  const name = Object.keys(descriptions[category])[0];
  if (typeof values[name] !== 'string' || !values[name].trim()) invalid('El registro necesita una descripcion explicita.');
  for (const value of Object.values(values)) if (typeof value !== 'string' || value.length > 4000 || /\0/.test(value) || /^[=+@]/.test(value) || format === 'md' && /[|`\\\r\n]/.test(value)) invalid('Valor de alta no representable con seguridad.');
  if (['acordado', 'acordada', 'validado', 'validada', 'completado', 'completada', 'alcanzado', 'alcanzada'].includes(normalize(values.estado ?? '')) && !values.evidencia?.trim()) invalid('Declarar acuerdo o logro requiere referencia de evidencia en la fuente.');
  const encoded = table.fields.map((field) => {
    const value = values[field] ?? '';
    return format === 'csv' && (value.includes(table.delimiter) || /["\r\n]/.test(value)) ? `"${value.replaceAll('"', '""')}"` : value;
  });
  const line = format === 'md' ? `| ${encoded.join(' | ')} |` : encoded.join(table.delimiter);
  const result = format === 'md' ? content.slice(0, table.end) + table.ending + line + content.slice(table.end) : content + (/\r?\n$|\r$/.test(content) ? '' : table.ending) + line + table.ending;
  const checked = proyectarSeguimiento({ content: result, format, category });
  if (checked.status !== 'tabular' || !checked.records.some((record) => record.id === id)) invalid('El alta produciria una tabla ambigua.');
  return result;
}
