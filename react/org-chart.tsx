import React, {type ReactNode} from 'react';
import {orgChartModel, type BaftOrgNode, type OrgNode} from '../shared/org-chart';
export type {BaftOrgNode} from '../shared/org-chart';
export interface BaftOrgChartProps {
  label: string; nodes: readonly BaftOrgNode[]; locale?: string; dir?: 'rtl' | 'ltr';
  defaultExpandedDepth?: number; selectable?: boolean; selectedId?: string; onNodeSelect?: (id: string) => void;
}
export function BaftOrgChart({label, nodes, locale = 'fa', dir, defaultExpandedDepth = 1, selectable = false,
  selectedId, onNodeSelect}: BaftOrgChartProps) {
  const m = orgChartModel(nodes, locale, defaultExpandedDepth);
  const branch = (node: OrgNode): ReactNode => {
    const content = <><strong>{node.name}</strong>{node.role && <span>{node.role}</span>}</>;
    return <li key={node.id}>
      {selectable ? <button type="button" className="bf-org__card" disabled={node.disabled}
        aria-pressed={selectedId === node.id} onClick={() => onNodeSelect?.(node.id)}>{content}</button>
        : <div className="bf-org__card">{content}</div>}
      {!!node.children.length && <details open={node.depth < defaultExpandedDepth}>
        <summary>{node.reports}</summary><ul className="bf-org__children" role="list">{node.children.map(branch)}</ul>
      </details>}
    </li>;
  };
  return <section className="bf-org" lang={locale} dir={dir} aria-label={label}>
    <strong className="bf-org__title">{label}</strong>
    {m.error !== null ? <p>{m.error}</p> : !m.roots.length ? <p>{m.text.empty}</p> : <>
      <div className="bf-org__scroll" role="region" aria-label={label} tabIndex={0}>
        <ul className="bf-org__roots" role="list">{m.roots.map(branch)}</ul>
      </div><p className="bf-org__hint">{m.text.scroll}</p>
    </>}
  </section>;
}
