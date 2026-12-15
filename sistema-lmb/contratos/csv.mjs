function invalid(message) {
  throw Object.assign(new Error(message), { code: 'validation_error' });
}

function parse(text, delimiter) {
  const rows = [];
  let row = [], cell = '', quoted = false, closed = false;
  const finishCell = () => {
    row.push(cell);
    if (row.length > 512) invalid('El CSV supera 512 columnas.');
    cell = ''; closed = false;
  };
  const finishRow = () => {
    finishCell(); rows.push(row); row = [];
    if (rows.length > 20000) invalid('El CSV supera 20.000 filas.');
  };
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (text[index + 1] === '"') { cell += '"'; index++; }
      else { quoted = false; closed = true; }
    } else if (char === delimiter) finishCell();
    else if (char === '\r' || char === '\n') {
      finishRow();
      if (char === '\r' && text[index + 1] === '\n') index++;
    } else if (char === '"' && !cell && !closed) quoted = true;
    else {
      if (char === '"' || closed) invalid('Comillas mal cerradas en el CSV.');
      cell += char;
    }
  }
  if (quoted) invalid('El CSV tiene un campo entre comillas sin cerrar.');
  if (cell || row.length || closed) finishRow();
  return rows;
}

export function parseCsv(content) {
  if (typeof content !== 'string') invalid('Se esperaba texto CSV.');
  const bom = content.startsWith('\uFEFF');
  const text = bom ? content.slice(1) : content;
  const eol = text.match(/\r\n|\r|\n/)?.[0] ?? '\n';
  const candidates = [',', ';', '\t'].map((delimiter) => {
    try {
      const rows = parse(text, delimiter);
      const width = rows[0]?.length ?? 0;
      const consistent = rows.every((row) => row.length === width);
      return { rows, delimiter, width, consistent };
    } catch (error) { return { error, delimiter }; }
  });
  const valid = candidates.filter((candidate) => !candidate.error);
  if (!valid.length) throw candidates[0].error;
  const regularTables = valid.filter((candidate) => candidate.width > 1 && candidate.consistent);
  const choices = regularTables.length ? regularTables : valid;
  choices.sort((a, b) => b.width - a.width || Number(b.consistent) - Number(a.consistent));
  const selected = choices[0];
  const alternatives = choices.filter((candidate) => candidate.width === selected.width &&
    candidate.consistent === selected.consistent).map((candidate) => candidate.delimiter);
  return { rows: selected.rows, delimiter: selected.delimiter, bom, eol, ambiguous: alternatives.length > 1 && selected.width > 1 };
}
