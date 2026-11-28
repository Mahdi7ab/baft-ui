import { columnValue, compareValues, queryRows, type BaftGridColumn, type BaftGridKey, type BaftGridQuery, type BaftGridSelection } from '../../grid/core';
import { buildTreePage, type TreeRow } from '../../grid/tree';

export interface UiGridTree<T> {
  parentKey: (row: T) => BaftGridKey | null | undefined;
  hasChildren?: (row: T) => boolean;
  loadChildren?: (row: T) => Promise<readonly T[]>;
}
export interface GridPageOptions<T> {
  rows: readonly T[]; columns: readonly BaftGridColumn<T>[]; rowKey: (row: T) => BaftGridKey;
  query: BaftGridQuery; server: boolean; paginated: boolean; totalRows?: number;
  tree?: UiGridTree<T>; expandedKeys: ReadonlySet<BaftGridKey>;
}

/** Page roots in tree mode. A server page already has its filtering, ordering and paging applied. */
export function gridPage<T>(o: GridPageOptions<T>) {
  const {rows, columns, query, tree, server, paginated} = o;
  const size = Math.max(1, Math.floor(query.pageSize) || 1);
  const requested = paginated ? Math.max(0, Math.floor(query.page) || 0) : 0;
  const matching = server || (!query.sort && !Object.values(query.filters).some(v => v.trim())) ? rows : queryRows(rows, columns, query);
  const total = (n: number) => server ? o.totalRows ?? n : n;
  const index = (n: number) => Math.min(requested, Math.max(0, Math.ceil(n / size) - 1));
  if (tree) {
    const filter = !server && Object.values(query.filters).some(v => v.trim()) ? new Set(matching) : null;
    const sort = !server && query.sort ? columns.find(c => c.field === query.sort!.field) : null;
    const p = buildTreePage(rows, {...tree, rowKey: o.rowKey, expandedKeys: o.expandedKeys,
      pageIndex: server ? 0 : requested, pageSize: paginated && !server ? size : undefined,
      filter: filter ? r => filter.has(r) : undefined,
      compare: sort ? (a,b) => (query.sort!.direction === 'asc' ? 1 : -1) * compareValues(columnValue(a, sort), columnValue(b, sort)) : undefined});
    return {matching, items: p.rows, total: total(p.rootCount), index: server ? requested : p.pageIndex};
  }
  const count = total(matching.length), pageIndex = server ? requested : index(count);
  const page = paginated && !server ? matching.slice(pageIndex * size, (pageIndex + 1) * size) : matching;
  const items: TreeRow<T>[] = page.map(row => ({row, key: o.rowKey(row), parentKey:null, depth:0, expanded:false, hasChildren:false}));
  return {matching, items, total:count, index:pageIndex};
}

/** Bulk updates preserve off-page keys, including exclusions in an all-results selection. */
export function selectPage(selection: BaftGridSelection, page: readonly BaftGridKey[], checked: boolean): BaftGridSelection {
  const keys = new Set(selection.keys);
  for (const key of page) { if (checked !== selection.all) keys.add(key); else keys.delete(key); }
  return {...selection, keys:[...keys]};
}
