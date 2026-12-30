import React from 'react';
import {radarModel, type BaftRadarSeries} from '../shared/radar-chart';
export type {BaftRadarSeries} from '../shared/radar-chart';

export interface BaftRadarChartProps {
  label: string; axes: readonly string[]; series: readonly BaftRadarSeries[]; max?: number; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftRadarChart({label, axes, series, max = 100, locale = 'fa', dir}: BaftRadarChartProps) {
  const m = radarModel(axes, series, max, locale);
  return <figure className="bf-radar" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error !== null ? <p className="bf-chart-empty">{m.error}</p> : <>
      <p className="bf-radar__scale">{m.text.scale} <bdi>{m.zero}–{m.scale}</bdi></p>
      <svg className="bf-radar__plot" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
        {m.rings.map((ring, i) => <polygon key={i} className="bf-radar__grid" points={ring}/>)}
        {m.spokes.map((s, i) => <g key={i}><line className="bf-radar__grid" x1="120" y1="120" x2={s.end.x} y2={s.end.y}/>
          <text x={s.labelAt.x} y={s.labelAt.y} textAnchor="middle" dominantBaseline="central">{s.index}</text></g>)}
        {m.plots.map((plot, i) => <polygon key={i} className="bf-radar__series" data-series={i} points={plot.points}/>)}
      </svg>
      <ul className="bf-radar__legend">{m.plots.map((plot, i) => <li key={i} data-series={i}>
        <i aria-hidden="true"/><bdi>{plot.label}</bdi></li>)}</ul>
      <div className="bf-radar__axes"><strong>{m.text.axes}</strong>
        <ol>{m.spokes.map((s, i) => <li key={i}><bdi>{s.index}</bdi><span>{s.label}</span></li>)}</ol></div>
      <details><summary>{m.text.details}</summary><div className="bf-radar__table" role="region" aria-label={m.text.details} tabIndex={0}>
        <table><thead><tr><th scope="col">{m.text.axis}</th>{m.plots.map((p, i) => <th key={i} scope="col"><bdi>{p.label}</bdi></th>)}</tr></thead>
          <tbody>{m.spokes.map((s, i) => <tr key={i}><th scope="row">{s.label}</th>
            {m.plots.map((p, j) => <td key={j}><bdi>{p.values[i]}</bdi></td>)}</tr>)}</tbody></table>
      </div><p className="bf-radar__scale">{m.text.scroll}</p></details>
    </>}
  </figure>;
}
