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

/** Restore focus to the nearest remaining ancestor when a controlled update removes the focused item. */
export function observeTreeFocus(root: HTMLElement) {
  const doc = root.ownerDocument, Observer = doc.defaultView?.MutationObserver;
  if (!Observer) return () => {};
  let focused: HTMLElement | null = null, ancestors: string[] = [];
  const remember = (event: FocusEvent) => {
    const item = event.target as HTMLElement;
    if (item.getAttribute('role') !== 'treeitem') return;
    focused = item;
    ancestors = [];
    for (let parent = item.parentElement?.closest<HTMLElement>('[role="treeitem"]'); parent && root.contains(parent);
      parent = parent.parentElement?.closest<HTMLElement>('[role="treeitem"]')) {
      if (parent.dataset.treeId !== undefined) ancestors.push(parent.dataset.treeId);
    }
  };
  const leave = (event: FocusEvent) => {
    if (event.relatedTarget && !root.contains(event.relatedTarget as Node)) {focused = null; ancestors = []; return;}
    if (!event.relatedTarget) {
      const previous = focused;
      queueMicrotask(() => {
        if (focused === previous && previous?.isConnected && !root.contains(doc.activeElement)) {focused = null; ancestors = [];}
      });
    }
  };
  const observer = new Observer(records => {
    if (!focused || !root.isConnected || (doc.activeElement !== doc.body && doc.activeElement !== doc.documentElement)) return;
    const removed = records.some(record => Array.from(record.removedNodes).some(node => node === focused || node.contains(focused)));
    if (!removed) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[role="treeitem"]'));
    const target = (root.contains(focused) ? focused : null) ??
      ancestors.map(id => items.find(item => item.dataset.treeId === id)).find(Boolean) ??
      items.find(item => item.tabIndex === 0);
    target?.focus();
  });
  root.addEventListener('focusin', remember);
  root.addEventListener('focusout', leave);
  observer.observe(root, {childList: true, subtree: true});
  return () => {
    observer.disconnect(); root.removeEventListener('focusin', remember); root.removeEventListener('focusout', leave);
  };
}

export function handleTreeKey(event: KeyboardEvent, root: HTMLElement, entries: readonly TreeEntry[],
  toggle: (id: string) => void, select: (id: string) => void) {
  // Leave composition and browser or assistive-technology shortcuts untouched.
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const item = (event.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
  if (!item || !root.contains(item)) return;
  const action = treeKeyAction(entries, item.dataset.treeId!, event.key, getComputedStyle(root).direction === 'rtl');
  if (!action.handled) return;
  event.preventDefault();
  if (action.focus) focusTreeItem(root, action.focus);
  if (action.toggle) toggle(action.toggle);
  if (action.select) select(action.select);
}
