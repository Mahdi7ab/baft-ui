import { compareValues, normalizeText } from '../../grid/core';

export interface CrudColumn<T> {
  key: keyof T & string;
  header?: string;
  showOnTable?: boolean;
  format?: (row: T) => string;
}
export interface CrudAction<T> {
  id: string;
  label: string;
  visible?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
}
export interface CrudSort { key: string; descending: boolean; }
export function cycleSort(current: CrudSort | null, key: string): CrudSort | null {
  return current?.key !== key ? {key, descending:false} : current.descending ? null : {key, descending:true};
}
export function cellText<T>(row: T, column: CrudColumn<T>) { return column.format?.(row) ?? String(row[column.key] ?? ''); }
export function tableRows<T>(rows: readonly T[], columns: readonly CrudColumn<T>[], search: string, sort: CrudSort | null) {
  const visible = columns.filter(c => c.showOnTable !== false), term = normalizeText(search.trim());
  const result = rows.filter(r => !term || visible.some(c => normalizeText(cellText(r,c)).includes(term)));
  const col = visible.find(c => c.key === sort?.key);
  if (col && sort) result.sort((a,b) => {
    const x = a[col.key], y = b[col.key];
    const cmp = typeof x === 'number' && typeof y === 'number' ? compareValues(x, y) : compareValues(cellText(a,col), cellText(b,col));
    return sort.descending ? -cmp : cmp;
  });
  return result;
}
