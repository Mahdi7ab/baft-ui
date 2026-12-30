import React from 'react';
import {treemapModel, type BaftTreemapNode} from '../shared/treemap';
export type {BaftTreemapNode} from '../shared/treemap';

export interface BaftTreemapProps {label: string; nodes: readonly BaftTreemapNode[]; locale?: string; dir?: 'rtl' | 'ltr'}
export function BaftTreemap({label, nodes, locale = 'fa', dir}: BaftTreemapProps) {
  const m = treemapModel(nodes, locale);
  return <figure className="bf-treemap" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{m.error === null && <span>{m.text.total} <bdi>{m.total}</bdi></span>}</figcaption>
    {m.error !== null ? <p>{m.error}</p> : <>
      {m.hasArea ? <div className="bf-treemap__plot" aria-hidden="true">
        {m.tiles.map(tile => <div key={tile.id} className="bf-treemap__tile" data-tone={tile.tone}
          title={tile.path + ': ' + tile.value}
          style={{left: tile.left + '%', top: tile.top + '%', width: tile.width + '%', height: tile.height + '%'}}>
          <span className="bf-treemap__label" dir="auto"><strong>{tile.label}</strong><small><bdi>{tile.value}</bdi></small></span>
        </div>)}
      </div> : <p>{m.text.empty}</p>}
      {!!m.rows.length && <details><summary>{m.text.details}</summary>
        <table><thead><tr><th scope="col">{m.text.name}</th><th scope="col">{m.text.value}</th><th scope="col">{m.text.share}</th></tr></thead>
          <tbody>{m.rows.map(row => <tr key={row.id}><th scope="row" aria-label={row.path} style={{paddingInlineStart: Math.min(row.depth, 4) * .5 + 'rem'}}>{row.label}</th>
            <td><bdi>{row.value}</bdi></td><td><bdi>{row.share}</bdi></td></tr>)}</tbody></table>
      </details>}
    </>}
  </figure>;
}
