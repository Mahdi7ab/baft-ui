export type GridKey = string | number;
export interface TreeOptions<T> {
  rowKey: (row: T) => GridKey;
  parentKey: (row: T) => GridKey | null | undefined;
  hasChildren?: (row: T) => boolean;
  expandedKeys?: ReadonlySet<GridKey>;
  filter?: (row: T) => boolean;
  compare?: (a: T, b: T) => number;
  /** Zero-based, clamped to the last available root page. */
  pageIndex?: number;
  pageSize?: number;
}
export interface TreeRow<T> {
  row: T; key: GridKey; parentKey: GridKey | null; depth: number;
  hasChildren: boolean; expanded: boolean;
}
export interface TreePage<T> { rows: TreeRow<T>[]; rootCount: number; pageIndex: number; }
export function buildTreePage<T>(rows: readonly T[], options: TreeOptions<T>): TreePage<T> {
  interface Node { row: T; key: GridKey; order: number; parent?: Node; children: Node[]; done?: boolean; }
  const nodes = new Map<GridKey, Node>();
  // First occurrence wins. Resolve parents only after indexing, so input need not be topological.
  for (const row of rows) {
    const key = options.rowKey(row);
    if (!nodes.has(key)) nodes.set(key, {row, key, order: nodes.size, children: []});
  }
  for (const node of nodes.values()) {
    const key = options.parentKey(node.row);
    if (key != null) node.parent = nodes.get(key);
  }
  // Cut exactly one edge per cycle: promote its earliest input member, not a feeder.
  for (const node of nodes.values()) {
    if (node.done) continue;
    const path = new Set<Node>();
    let at: Node | undefined = node;
    while (at && !at.done && !path.has(at)) { path.add(at); at = at.parent; }
    if (at && path.has(at)) {
      let first = at;
      for (let next = at.parent!; next !== at; next = next.parent!) {
        if (next.order < first.order) first = next;
      }
      first.parent = undefined;
    }
    for (const seen of path) seen.done = true;
  }
  let roots: Node[] = [];
  for (const node of nodes.values()) (node.parent ? node.parent.children : roots).push(node);

  // A match reveals its path even if a persisted expansion key is absent.
  // Each retained ancestor is visited once; the caller's expansion state stays intact.
  const retained = new Set<Node>();
  if (options.filter) {
    for (const node of nodes.values()) {
      if (!options.filter(node.row)) continue;
      for (let at: Node | undefined = node; at && !retained.has(at); at = at.parent) retained.add(at);
    }
  }
  const siblings = (list: Node[]) => {
    const visible = options.filter ? list.filter(n => retained.has(n)) : list;
    if (options.compare) visible.sort((a,b) => options.compare!(a.row,b.row));
    return visible;
  };
  roots = siblings(roots);
  const rootCount = roots.length;
  const size = Number.isFinite(options.pageSize) && options.pageSize! >= 1 ? Math.floor(options.pageSize!) : Math.max(1, rootCount);
  const index = Number.isFinite(options.pageIndex) ? Math.floor(options.pageIndex!) : 0;
  const pageIndex = Math.max(0, Math.min(index, Math.ceil(rootCount / size) - 1));
  const stack = roots.slice(pageIndex * size, (pageIndex + 1) * size).reverse().map(node => ({node, depth: 0}));
  const visible: TreeRow<T>[] = [];
  while (stack.length) {
    const {node, depth} = stack.pop()!;
    const children = siblings(node.children);
    const hasChildren = children.length > 0 || (!node.children.length && !!options.hasChildren?.(node.row));
    const expanded = hasChildren && (!!options.expandedKeys?.has(node.key) || (!!options.filter && children.length > 0));
    visible.push({row: node.row, key: node.key, parentKey: node.parent?.key ?? null, depth, hasChildren, expanded});
    if (expanded) for (let i = children.length - 1; i >= 0; i--) stack.push({node: children[i], depth: depth + 1});
  }
  return {rows: visible, rootCount, pageIndex};
}
export type LazyChildState<T> = {status: 'idle' | 'loading'} | {status: 'loaded'; rows: readonly T[]} | {status: 'error'; error: unknown};
/** One instance per adapter. Reset on data-source replacement; invalidate a pending key on collapse. */
export class LazyChildren<T> {
  private entries = new Map<GridKey, LazyChildState<T>>();
  state(key: GridKey): LazyChildState<T> { return this.entries.get(key) ?? {status: 'idle'}; }
  /** Snapshot of currently accepted children, suitable for combining with the base flat rows. */
  loadedRows(): T[] {
    const rows: T[] = [];
    for (const entry of this.entries.values()) if (entry.status === 'loaded') for (const row of entry.rows) rows.push(row);
    return rows;
  }
  /** Returns true only if this request published its final state (success or error).
   * In-flight and already loaded keys are skipped. Errors may be retried. */
  async request(key: GridKey, load: () => Promise<readonly T[]>): Promise<boolean> {
    const status = this.state(key).status;
    if (status === 'loading' || status === 'loaded') return false;
    const ticket = {status: 'loading'} as const;
    this.entries.set(key, ticket);
    let result: LazyChildState<T>;
    try { result = {status: 'loaded', rows: await load()}; }
    catch (error) { result = {status: 'error', error}; }
    if (this.entries.get(key) !== ticket) return false;
    this.entries.set(key, result);
    return true;
  }
  invalidate(key: GridKey): void { this.entries.delete(key); }
  reset(): void { this.entries.clear(); }
}
