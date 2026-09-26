// Spreadsheet-compatible UTF-8 CSV, with formula injection protection; no workbook parser dependency.
type Sheet = { rows: Record<string, unknown>[]; '!cols'?: unknown[] };
type Book = { sheet?: Sheet };
export const utils = {
  json_to_sheet: (rows: Record<string, unknown>[]): Sheet => ({ rows }),
  book_new: (): Book => ({}),
  book_append_sheet: (book: Book, sheet: Sheet, _name: string) => { book.sheet = sheet; },
};
export function csvCell(value: unknown) {
  let text = String(value ?? '');
  if (/^[\s\u0000-\u001f]*[=+@-]/.test(text)) text = "'" + text;
  return '"' + text.replace(/"/g, '""') + '"';
}
export function writeFile(book: Book, filename: string) {
  const rows = book.sheet?.rows || []; const columns = [...new Set(rows.flatMap(row => Object.keys(row)))];
  const csv = [columns.map(csvCell).join(','), ...rows.map(row => columns.map(key => csvCell(row[key])).join(','))].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = filename.replace(/\.xlsx$/i, '.csv');
  document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}
