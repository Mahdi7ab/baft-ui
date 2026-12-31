import React, {useRef, useState} from 'react';
import {BaftTreeView} from './tree-view';
import type {BaftTreeNode} from '../shared/tree-view';
import {closeTreeSelect, treeSelectModel} from '../shared/tree-select';

export interface BaftTreeSelectProps {
  label: string; nodes: readonly BaftTreeNode[]; selectedId?: string; placeholder?: string; locale?: string;
  dir?: 'rtl' | 'ltr'; onSelect?: (id: string) => void;
}
export function BaftTreeSelect({label, nodes, selectedId, placeholder, locale = 'fa', dir, onSelect}: BaftTreeSelectProps) {
  const details = useRef<HTMLDetailsElement>(null), [query, setQuery] = useState(''), [expanded, setExpanded] = useState<string[]>([]);
  const model = treeSelectModel(nodes, selectedId, query, locale);
  const changeQuery = (next: string) => {
    const view = treeSelectModel(nodes, selectedId, next, locale);
    setQuery(next); setExpanded(view.error !== null ? [] : next.trim() ? view.branches : view.selectedPath);
  };
  const toggle = (id: string) => setExpanded(current => current.includes(id) ? current.filter(v => v !== id) : [...current, id]);
  const select = (id: string) => {
    if (model.error !== null || !model.canSelect(id)) {toggle(id); return;}
    closeTreeSelect(details.current); onSelect?.(id);
  };
  return <section className="bf-tree-select" lang={locale} dir={dir} aria-label={label}>
    {model.error !== null ? <p role="status">{model.error}</p> : <details ref={details} onToggle={event => {
      if (!event.currentTarget.open) {setQuery(''); setExpanded([]);}
      else setExpanded(query.trim() ? model.branches : model.selectedPath);
    }} onKeyDown={event => {if (event.key === 'Escape') {event.preventDefault(); closeTreeSelect(details.current);}}}>
      <summary><strong>{label}</strong><span>{model.selectedLabel ?? placeholder ?? model.text.placeholder}</span></summary>
      <div className="bf-tree-select__panel">
        <label>{model.text.search}<input type="search" value={query} onChange={event => changeQuery(event.target.value)}/></label>
        {model.nodes.length ? <BaftTreeView label={label} nodes={model.nodes} expandedIds={expanded} selectedId={selectedId}
          onExpandedChange={setExpanded} onSelectedChange={select}/> : <p role="status">{model.text.empty}</p>}
      </div>
    </details>}
  </section>;
}
