import type {BaftGridQuery} from './core';

type FilterColumn = {field: string; filterable?: boolean};

export function activeGridFilterCount(query: BaftGridQuery, columns: readonly FilterColumn[]) {
  return columns.filter(c => Object.hasOwn(query.filters, c.field) && query.filters[c.field].trim()).length;
}

/** Do not clear the host's own filters for other fields. */
export function clearGridFilters(query: BaftGridQuery, columns: readonly FilterColumn[]): BaftGridQuery {
  const filters = {...query.filters};
  for (const {field} of columns) delete filters[field];
  return {...query, filters, page: 0};
}

export function closeGridDisclosureOnEscape(event: Pick<KeyboardEvent, 'key' | 'currentTarget' | 'defaultPrevented' | 'preventDefault' | 'stopPropagation'>) {
  const details = event.currentTarget as HTMLDetailsElement;
  if (event.key !== 'Escape' || event.defaultPrevented || !details.open) return;
  event.preventDefault();
  event.stopPropagation();
  details.open = false;
  details.querySelector('summary')?.focus();
}
