import React, {useLayoutEffect, useRef, useState} from 'react';
import {focusTreeItem, handleTreeKey, observeTreeFocus, toggleTreeId, visibleTree, type BaftTreeNode} from '../shared/tree-view';
export type {BaftTreeNode} from '../shared/tree-view';

export interface BaftTreeViewProps {
  label: string; nodes: readonly BaftTreeNode[]; selectedId?: string; expandedIds: readonly string[];
  onSelectedChange?: (id: string) => void; onExpandedChange?: (ids: string[]) => void;
}

export function BaftTreeView({label, nodes, selectedId, expandedIds, onSelectedChange, onExpandedChange}: BaftTreeViewProps) {
  const root = useRef<HTMLDivElement>(null), [active, setActive] = useState<string>();
  useLayoutEffect(() => root.current ? observeTreeFocus(root.current) : undefined, []);
  const entries = visibleTree(nodes, expandedIds);
  const tabId = [active, selectedId, entries[0]?.node.id].find(id => entries.some(entry => entry.node.id === id));
  const toggle = (id: string) => onExpandedChange?.(toggleTreeId(expandedIds, id));
  function branch(items: readonly BaftTreeNode[], level: number, parentDisabled = false): React.ReactNode {
    return items.map(node => {
      const hasChildren = !!node.children?.length, expanded = expandedIds.includes(node.id), disabled = parentDisabled || !!node.disabled;
      return <div key={node.id} role="treeitem" data-tree-id={node.id} tabIndex={tabId === node.id ? 0 : -1}
        aria-level={level} aria-selected={selectedId === node.id} aria-expanded={hasChildren ? expanded : undefined}
        aria-disabled={disabled || undefined} onFocus={event => { if (event.target === event.currentTarget) setActive(node.id); }}>
        <div className="bf-tree-row" onClick={event => { event.stopPropagation(); focusTreeItem(root.current, node.id); if (!disabled) onSelectedChange?.(node.id); }}>
          <span className="bf-tree-expander" data-branch={hasChildren || undefined} data-expanded={expanded || undefined} aria-hidden="true"
            onClick={event => { if (hasChildren) { event.stopPropagation(); focusTreeItem(root.current, node.id); if (!disabled) toggle(node.id); } }}/>
          <span className="bf-tree-label">{node.label}</span>
        </div>
        {hasChildren && expanded && <div role="group" className="bf-tree-group">{branch(node.children!, level + 1, disabled)}</div>}
      </div>;
    });
  }
  return <div className="bf-tree" role="tree" aria-label={label} ref={root}
    onKeyDown={event => handleTreeKey(event.nativeEvent, event.currentTarget, entries, toggle, id => onSelectedChange?.(id))}>
    {branch(nodes, 1)}
  </div>;
}
