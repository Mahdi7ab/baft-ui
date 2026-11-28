import { columnValue, queryRows, type BaftGridColumn, type BaftGridKey, type BaftGridQuery, type BaftGridSelection } from './core';

export type ExportScope<T> = { scope: 'all' } | {
  scope: 'selected'; selection: BaftGridSelection; rowKey: (row: T) => BaftGridKey;
};
export interface ExportColumn<T> extends BaftGridColumn<T> { header?: string }

function scopePredicate<T>(options: ExportScope<T>): (row: T) => boolean {
  if (options.scope === 'all') return () => true;
  const {rowKey, selection: {all, keys}} = options;
  const set = new Set(keys);
  return row => all !== set.has(rowKey(row));
}

/** Client source must be the full dataset, not the visible page. */
export function exportRows<T>(rows: readonly T[], columns: readonly BaftGridColumn<T>[], query: BaftGridQuery, options: ExportScope<T>): T[] {
  return queryRows(rows, columns, query).filter(scopePredicate(options));
}

/** Source owns stable ordering and server-side filters. Short pages are not an end marker. */
export type ExportPageSource<T> = (query: BaftGridQuery, signal: AbortSignal) => Promise<{
  rows: readonly T[]; hasMore: boolean;
}>;

/** Starts at page zero. Rejects rather than exporting partial data on cancellation or source failure. */
export async function fetchExportRows<T>(source: ExportPageSource<T>, query: BaftGridQuery, options: ExportScope<T>, signal: AbortSignal): Promise<T[]> {
  signal.throwIfAborted();
  if (!Number.isSafeInteger(query.pageSize) || query.pageSize < 1) throw new RangeError('Expected a positive page size');
  const include = scopePredicate(options), result: T[] = [];
  if (options.scope === 'selected' && !options.selection.all && !options.selection.keys.length) return result;
  const snapshot = {...query, filters: {...query.filters}, sort: query.sort && {...query.sort}};
  for (let page = 0; ; page++) {
    const batch = await source({...snapshot, page}, signal);
    signal.throwIfAborted();
    if (!Array.isArray(batch.rows) || typeof batch.hasMore !== 'boolean' || (batch.hasMore && !batch.rows.length)) {
      throw new Error('Invalid export page: expected rows and an explicit continuation flag');
    }
    for (const row of batch.rows) if (include(row)) result.push(row);
    if (!batch.hasMore) return result;
  }
}

function cell(value: unknown): string | number | boolean {
  if (typeof value === 'boolean' || (typeof value === 'number' && Number.isFinite(value))) return value;
  return String(value ?? '');
}

function csvCell(value: unknown): string {
  const v = cell(value);
  // Quoting alone does not stop spreadsheet formula interpretation. Protect headers too.
  const text = typeof v === 'string' && /^(?:[\t\r\n]|[\s\u0000-\u001f]*[=+@\-＝＋＠－])/.test(v) ? `'${v}` : String(v);
  return `"${text.replace(/"/g, '""')}"`;
}

/** UTF-8 BOM and CRLF for Excel; only explicitly supplied columns are serialized. */
export function toCsv<T>(rows: readonly T[], columns: readonly ExportColumn<T>[]): string {
  const lines = [columns.map(c => csvCell(c.header ?? c.field)).join(',')];
  for (const row of rows) lines.push(columns.map(c => csvCell(columnValue(row, c))).join(','));
  return '\uFEFF' + lines.join('\r\n');
}

/** Structural subset of SheetJS. Pass the module from an optional application-side import. */
export interface XlsxWriter<Sheet, Book> {
  utils: {
    aoa_to_sheet(data: (string | number | boolean)[][]): Sheet;
    book_new(): Book;
    book_append_sheet(book: Book, sheet: Sheet, name: string): void;
  };
  write(book: Book, options: {type: 'array'; bookType: 'xlsx'}): ArrayBuffer | Uint8Array;
}

export function toXlsx<T, Sheet, Book>(rows: readonly T[], columns: readonly ExportColumn<T>[], writer: XlsxWriter<Sheet, Book>): Uint8Array {
  if (!columns.length || columns.length > 16384 || rows.length >= 1048576) throw new RangeError('Data does not fit one Excel worksheet');
  const cells = [columns.map(c => cell(c.header ?? c.field))];
  for (const row of rows) cells.push(columns.map(c => cell(columnValue(row, c))));
  // Primitive strings become text cells, never SheetJS formula objects (including formula-like headers).
  const workbook = writer.utils.book_new();
  writer.utils.book_append_sheet(workbook, writer.utils.aoa_to_sheet(cells), 'Export');
  return new Uint8Array(writer.write(workbook, {type:'array', bookType:'xlsx'}));
}
