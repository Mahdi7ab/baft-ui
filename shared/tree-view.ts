/** Disabling a branch also disables its descendants. IDs must be unique across the tree. */
export interface BaftTreeNode {id: string; label: string; children?: readonly BaftTreeNode[]; disabled?: boolean}
export interface TreeEntry {node: BaftTreeNode; parentId?: string; level: number; disabled: boolean}

/** Node IDs must be unique across the tree. Only expanded branches enter the keyboard order. */
export function visibleTree(nodes: readonly BaftTreeNode[], expandedIds: readonly string[], parentId?: string, level = 1): TreeEntry[] {
  const expanded = new Set(expandedIds);
  function visit(items: readonly BaftTreeNode[], parent: string | undefined, depth: number, disabled: boolean): TreeEntry[] {
    return items.flatMap(node => [{node, parentId: parent, level: depth, disabled: disabled || !!node.disabled},
      ...(expanded.has(node.id) && node.children?.length ? visit(node.children, node.id, depth + 1, disabled || !!node.disabled) : [])]);
  }
  return visit(nodes, parentId, level, false);
}

export function toggleTreeId(expanded: readonly string[], id: string): string[] {
  return expanded.includes(id) ? expanded.filter(value => value !== id) : [...expanded, id];
}

export function treeKeyAction(entries: readonly TreeEntry[], id: string, key: string, rtl = false):
  {focus?: string; toggle?: string; select?: string; handled: boolean} {
  const index = entries.findIndex(entry => entry.node.id === id), entry = entries[index];
  if (!entry) return {handled: false};
  const branch = !!entry.node.children?.length;
  if (key === 'ArrowDown') return {handled: true, focus: entries[Math.min(index + 1, entries.length - 1)].node.id};
  if (key === 'ArrowUp') return {handled: true, focus: entries[Math.max(index - 1, 0)].node.id};
  if (key === 'Home') return {handled: true, focus: entries[0].node.id};
  if (key === 'End') return {handled: true, focus: entries[entries.length - 1].node.id};
  if (key === 'Enter' || key === ' ') return {handled: true, select: entry.disabled ? undefined : id};
  if (key === (rtl ? 'ArrowLeft' : 'ArrowRight')) {
    const child = entries[index + 1];
    return {handled: true, ...(branch && !entry.disabled
      ? child?.parentId === id ? {focus: child.node.id} : {toggle: id} : {})};
  }
  if (key === (rtl ? 'ArrowRight' : 'ArrowLeft')) {
    const expanded = branch && entries[index + 1]?.parentId === id;
    return {handled: true, ...(expanded && !entry.disabled ? {toggle: id} : entry.parentId ? {focus: entry.parentId} : {})};
  }
  return {handled: false};
}

export function focusTreeItem(root: HTMLElement | null, id: string) {
  const item = [...(root?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? [])].find(el => el.dataset.treeId === id);
  item?.focus();
}

export function handleTreeKey(event: KeyboardEvent, root: HTMLElement, entries: readonly TreeEntry[],
  toggle: (id: string) => void, select: (id: string) => void) {
  const item = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
  if (!item || !root.contains(item)) return;
  const action = treeKeyAction(entries, item.dataset.treeId!, event.key, getComputedStyle(root).direction === 'rtl');
  if (!action.handled) return;
  event.preventDefault();
  if (action.focus) focusTreeItem(root, action.focus);
  if (action.toggle) toggle(action.toggle);
  if (action.select) select(action.select);
}
