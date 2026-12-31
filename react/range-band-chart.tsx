import React from 'react';
import {rangeBandModel, type BaftRangeBandPoint} from '../shared/range-band-chart';
export type {BaftRangeBandPoint} from '../shared/range-band-chart';

export interface BaftRangeBandChartProps {
  label: string; points: readonly BaftRangeBandPoint[]; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftRangeBandChart({label, points, locale = 'fa', dir}: BaftRangeBandChartProps) {
  const direction = dir ?? (locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr');
  const m = rangeBandModel(points, locale, direction === 'rtl');
  return <figure className="bf-range-band" lang={locale} dir={direction}>
    <figcaption>{label}</figcaption>
    {m.error !== null ? <p className="bf-range-band__empty">{m.error}</p> : <>
      <div className="bf-range-band__legend">
        <span><i data-key="range" aria-hidden="true"/>{m.text.range}</span>
        {m.hasValue && <span><i data-key="value" aria-hidden="true"/>{m.text.value}</span>}
      </div>
      <div className="bf-range-band__plot" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {[8, 29, 50, 71, 92].map(y => <line key={y} className="bf-range-band__grid" x1="5" x2="95" y1={y} y2={y}/>)}
          {m.bands.map((band, i) => <g key={i}><path className="bf-range-band__area" d={band.area}/>
            <path className="bf-range-band__edge" d={band.lower}/><path className="bf-range-band__edge" d={band.upper}/></g>)}
          {m.rows.map(r => r.lowY !== null && <g key={r.label} className="bf-range-band__interval">
            <line x1={r.x} x2={r.x} y1={r.lowY} y2={r.highY!}/>
            <line x1={r.x - 1.2} x2={r.x + 1.2} y1={r.lowY} y2={r.lowY}/>
            {r.lowY !== r.highY && <line x1={r.x - 1.2} x2={r.x + 1.2} y1={r.highY!} y2={r.highY!}/>}
          </g>)}
          {m.values.map((path, i) => <path key={i} className="bf-range-band__line" d={path}/>)}
        </svg>
        {m.rows.map(r => r.valueY !== null && <i key={r.label} className="bf-range-band__point" style={{left: r.x + '%', top: r.valueY + '%'}}/>)}
      </div>
      <p className="bf-range-band__scale">{m.text.scale} <bdi>{m.min} – {m.max}</bdi></p>
      <div className="bf-range-band__ends" aria-hidden="true"><bdi>{m.rows[0].label}</bdi>
        {m.rows.length > 1 && <bdi>{m.rows[m.rows.length - 1].label}</bdi>}</div>
      <details className="bf-range-band__data"><summary>{m.text.data}</summary>
        <table><caption className="bf-range-band__caption">{label}</caption>
          <thead><tr><th scope="col">{m.text.category}</th><th scope="col">{m.text.low}</th><th scope="col">{m.text.high}</th>
            {m.hasValue && <th scope="col">{m.text.value}</th>}</tr></thead>
          <tbody>{m.rows.map(r => <tr key={r.label}><th scope="row"><bdi>{r.label}</bdi></th>
            <td><bdi>{r.low}</bdi></td><td><bdi>{r.high}</bdi></td>{m.hasValue && <td><bdi>{r.value}</bdi></td>}</tr>)}</tbody>
        </table>
      </details>
    </>}
  </figure>;
}
