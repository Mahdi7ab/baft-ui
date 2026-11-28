import {useEffect, useMemo, useReducer, useState} from 'react';
import {columnValue, compareValues, queryRows, type BaftGridKey, type BaftGridQuery} from '../../grid/core';
import {buildTreePage, LazyChildren} from '../../grid/tree';
import type {DataGridProps} from './types';

/** Page roots before flattening their descendants; never query or page server rows twice. */
export function useGridRows<T extends object>(props: DataGridProps<T>, query: BaftGridQuery) {
  const {rows, columns, tree, rowKey, paginated, totalRows, mode} = props;
  const remote = mode === 'server';
  const cache = useMemo(() => new LazyChildren<T>(), [rows, tree?.loadChildren]);
  useEffect(() => () => cache.reset(), [cache]);
  const [revision, refresh] = useReducer(n => n + 1, 0);
  const [expansion, setExpansion] = useState<{cache: LazyChildren<T>; keys: Set<BaftGridKey>}>();
  const expandedKeys = props.expandedKeys ?? (expansion?.cache === cache ? expansion.keys : undefined);
  const source = useMemo(() => tree?.loadChildren ? [...rows, ...cache.loadedRows()] : rows, [rows, cache, revision, tree?.loadChildren]);
  const matches = useMemo(() => remote ? source : queryRows(source, columns, query), [remote, source, columns, query]);
  const hierarchy = useMemo(() => {
    if (!tree) return;
    const filtering = !remote && Object.values(query.filters).some(v => v.trim());
    const included = filtering ? new Set(matches) : null;
    const sort = !remote && query.sort ? columns.find(c => c.field === query.sort!.field) : undefined;
    return buildTreePage(source, {rowKey, parentKey: tree.parentKey, expandedKeys,
      hasChildren: row => cache.state(rowKey(row)).status !== 'loaded' && !!tree.hasChildren?.(row),
      filter: included ? r => included.has(r) : undefined,
      compare: sort ? (a,b) => (query.sort!.direction === 'asc' ? 1 : -1) * compareValues(columnValue(a, sort), columnValue(b, sort)) : undefined,
      pageIndex: !remote && paginated ? query.page : 0, pageSize: !remote && paginated ? query.pageSize : undefined});
  }, [tree, columns, matches, source, rowKey, expandedKeys, cache, remote, query, paginated]);
  const count = (remote ? totalRows : undefined) ?? hierarchy?.rootCount ?? matches.length;
  const pages = Math.max(1, Math.ceil(count / query.pageSize));
  const page = Math.max(0, Math.min(query.page, pages - 1));
  const items = useMemo(() => hierarchy?.rows ?? (paginated && !remote ? matches.slice(page * query.pageSize, (page + 1) * query.pageSize) : matches)
    .map(row => ({row, key: rowKey(row), depth: 0, hasChildren: false, expanded: false})), [hierarchy, paginated, remote, matches, page, query.pageSize, rowKey]);
  function load(row: T) {
    if (!tree?.loadChildren) return;
    const pending = cache.request(rowKey(row), () => tree.loadChildren!(row));
    refresh();
    void pending.then(published => { if (published) refresh(); });
  }
  // Load only expanded, materialized parents. A controlled parent may veto a toggle.
  useEffect(() => {
    if (!tree?.loadChildren) return;
    const parents = new Set(source.map(tree.parentKey));
    for (const item of items) if (item.expanded && !parents.has(item.key) && cache.state(item.key).status === 'idle') load(item.row);
    for (const row of source) {
      const key = rowKey(row);
      if (!expandedKeys?.has(key) && cache.state(key).status === 'loading') cache.invalidate(key);
    }
  }, [items, tree, source, rowKey, cache, expandedKeys]);
  function toggle(row: T, open: boolean) {
    const key = rowKey(row), keys = new Set(expandedKeys);
    if (open) keys.delete(key); else keys.add(key);
    if (!props.expandedKeys) setExpansion({cache, keys});
    props.onExpandedKeysChange?.(keys);
  }
  return {items, matches, page, pages, count, cache, load, toggle};
}
