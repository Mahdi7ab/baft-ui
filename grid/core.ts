import {searchMatcher} from '../shared/search-text';

export interface BaftGridQuery {
  page: number;
  pageSize: number;
  sort: { field: string; direction: 'asc' | 'desc' } | null;
  filters: Record<string, string>;
}

export interface BaftGridColumn<T> { field: string; value?: (row: T) => unknown }
export type BaftGridKey = string | number;
/** With all=true, keys exclude rows from the current matching set. Reset on filter/dataset changes. */
export type BaftGridSelection = { all: boolean; keys: readonly BaftGridKey[] };

export function defaultQuery(pageSize = 30): BaftGridQuery {
  if (!Number.isSafeInteger(pageSize) || pageSize < 1) throw new RangeError('Expected a positive page size');
  return { page: 0, pageSize, sort: null, filters: {} };
}

export function nextSort(query: BaftGridQuery, field: string): BaftGridQuery {
  const current = query.sort;
  return { ...query, page: 0, sort: current?.field !== field ? { field, direction: 'asc' }
    : current.direction === 'asc' ? { field, direction: 'desc' } : null };
}

export function normalizeText(value: unknown): string {
  return String(value ?? '').toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک')
    .replace(/[۰-۹٠-٩]/g, d => String(d.charCodeAt(0) & 15));
}

const collator = new Intl.Collator(undefined, { numeric: true });
export function compareValues(a: unknown, b: unknown): number {
  return typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(normalizeText(a), normalizeText(b));
}

export function columnValue<T>(row: T, column: BaftGridColumn<T>): unknown {
  return column.value ? column.value(row) : Object.hasOwn(row as object, column.field) ? row[column.field as keyof T] : undefined;
}

function activeFilters(query: BaftGridQuery) {
  return Object.entries(query.filters).map(([field, value]) => ({ field, value: value.trim() })).filter(f => f.value);
}

/** Applies declared column filters (AND) and stable sorting, never pagination. */
export function queryRows<T>(rows: readonly T[], columns: readonly BaftGridColumn<T>[], query: BaftGridQuery): T[] {
  const byField = new Map(columns.map(c => [c.field, c]));
  const filters = activeFilters(query).flatMap(({field, value}) => {
    const column = byField.get(field);
    return column ? [{column, matches: searchMatcher(value)}] : [];
  });
  const result = rows.filter(row => filters.every(({column, matches}) => matches(columnValue(row, column))));
  const sort = query.sort, column = sort && byField.get(sort.field);
  if (sort && column) {
    const direction = sort.direction === 'desc' ? -1 : 1;
    result.sort((a, b) => direction * compareValues(columnValue(a, column), columnValue(b, column)));
  }
  return result;
}

export function toRrgRequest(query: BaftGridQuery) {
  return { p: query.page, t: query.pageSize, se: activeFilters(query),
    so: query.sort ? [{ sortBy: query.sort.field, sortDirection: query.sort.direction }] : [] };
}

export function isSelected(selection: BaftGridSelection, key: BaftGridKey): boolean {
  return selection.all !== selection.keys.includes(key);
}

export function toggleKey(selection: BaftGridSelection, key: BaftGridKey): BaftGridSelection {
  const keys = new Set(selection.keys);
  if (!keys.delete(key)) keys.add(key);
  return { all: selection.all, keys: [...keys] };
}
