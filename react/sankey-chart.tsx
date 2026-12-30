import React from 'react';
import {sankeyModel, type BaftFlowNode, type BaftFlowLink} from '../shared/sankey-chart';
export type {BaftFlowNode, BaftFlowLink} from '../shared/sankey-chart';

export interface BaftSankeyChartProps {
  label: string; sources: readonly BaftFlowNode[]; targets: readonly BaftFlowNode[]; links: readonly BaftFlowLink[];
  locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftSankeyChart({label, sources, targets, links, locale = 'fa', dir}: BaftSankeyChartProps) {
  const m = sankeyModel(sources, targets, links, locale);
  return <figure className="bf-flow" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error !== null ? <p className="bf-chart-empty">{m.error}</p> : <>
      <p className="bf-flow__total">{m.text.total} <bdi>{m.total}</bdi></p>
      <div className="bf-flow__scroll" role="region" aria-label={label} tabIndex={0}>
        <div className="bf-flow__diagram" style={{blockSize: m.height / 16 + 'rem'}}>
          <div className="bf-flow__labels">{m.left.map(n => <div key={n.id} className="bf-flow__label" title={n.label}
            style={{insetBlockStart: n.top + '%', blockSize: n.band + '%'}}><span><bdi>{n.label}</bdi></span></div>)}</div>
          <svg className="bf-flow__plot" viewBox={'0 0 100 ' + m.height} preserveAspectRatio="none" aria-hidden="true" focusable="false">
            {m.ribbons.map((r, i) => <path key={i} className="bf-flow__ribbon" data-series={r.sourceIndex % 6} d={r.path}/>)}
            {m.left.map(n => <rect key={n.id} className="bf-flow__node" data-series={n.index % 6} x="0" y={n.start} width="1.5" height={n.size}/>)}
            {m.right.map(n => <rect key={n.id} className="bf-flow__target" x="98.5" y={n.start} width="1.5" height={n.size}/>)}
          </svg>
          <div className="bf-flow__labels">{m.right.map(n => <div key={n.id} className="bf-flow__label" title={n.label}
            style={{insetBlockStart: n.top + '%', blockSize: n.band + '%'}}><span><bdi>{n.label}</bdi></span></div>)}</div>
        </div>
      </div>
      <p className="bf-flow__hint">{m.text.scroll}</p>
      <details><summary>{m.text.details}</summary><div className="bf-flow__table" role="region" aria-label={m.text.details} tabIndex={0}>
        <table><thead><tr>{[m.text.source, m.text.target, m.text.value].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>{m.rows.map((r, i) => <tr key={i}><th scope="row"><bdi>{r.source}</bdi></th><td><bdi>{r.target}</bdi></td><td><bdi>{r.value}</bdi></td></tr>)}</tbody>
        </table></div></details>
    </>}
  </figure>;
}
