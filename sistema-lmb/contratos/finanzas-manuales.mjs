import { parseCsv } from './csv.mjs';

const columns = ['id', 'fecha', 'tipo', 'concepto', 'importe', 'moneda', 'naturaleza', 'fuente'];
function invalid(row, field) {
  const error = new Error(`Registro financiero manual no valido: fila ${row}, campo ${field}. Revisa la fuente local sin copiar sus valores.`);
  error.code = 'validation_error';
  throw error;
}

// Validate syntax only; do not derive accounting conclusions or expose values.
export function validarFinanzasManuales(content) {
  if (typeof content !== 'string' || Buffer.byteLength(content) > 1024 * 1024) invalid(0, 'documento');
  let csv;
  try { csv = parseCsv(content); } catch { invalid(0, 'CSV'); }
  if (csv.ambiguous || csv.rows[0]?.length !== columns.length || !columns.every((name, index) => csv.rows[0][index] === name)) invalid(1, 'cabecera');
  const ids = new Set();
  for (const [index, row] of csv.rows.slice(1).entries()) {
    const number = index + 2;
    if (row.length !== columns.length) invalid(number, 'columnas');
    for (const [column, value] of row.entries()) {
      if (!value.trim() || value !== value.trim() || value.length > 1000 || /[\x00-\x1f\x7f]/.test(value) || /^[=+@-]/.test(value)) invalid(number, columns[column]);
    }
    const [id, date, type, , amount, currency, nature] = row;
    if (!/^[a-z0-9][a-z0-9_-]{0,79}$/i.test(id) || ids.has(id.toLowerCase())) invalid(number, 'id');
    ids.add(id.toLowerCase());
    const stamp = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(`${date}T00:00:00Z`) : NaN;
    if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== date) invalid(number, 'fecha');
    if (!['entrada', 'salida'].includes(type)) invalid(number, 'tipo');
    if (!/^(?:0|[1-9]\d{0,11})(?:\.\d{1,6})?$/.test(amount) || !/[1-9]/.test(amount)) invalid(number, 'importe');
    if (!/^[A-Z]{3}$/.test(currency)) invalid(number, 'moneda');
    if (!['observado', 'previsto', 'simulado'].includes(nature)) invalid(number, 'naturaleza');
  }
  return true;
}
