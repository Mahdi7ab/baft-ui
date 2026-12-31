import React, {useEffect, useRef, useState} from 'react';
import {bumpChartModel, type BaftRankSeries} from '../shared/bump-chart';
import {observeScrollOverflow} from '../shared/scroll';
export type {BaftRankSeries} from '../shared/bump-chart';

export interface BaftBumpChartProps {
  label: string; periods: readonly string[]; series: readonly BaftRankSeries[]; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftBumpChart({label, periods, series, locale = 'fa', dir}: BaftBumpChartProps) {
  const m = bumpChartModel(periods, series, locale, dir), scroll = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false), ready = m.error === null;
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setOverflow);
    setOverflow(false);
  }, [ready]);
  return <figure className="bf-bump" lang={locale} dir={m.direction}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error !== null ? <p role="status">{m.error}</p> : <>
      <p className="bf-bump__hint">{m.text.rankHint}</p>
      <ul className="bf-bump__legend">{m.rows.map(row => <li key={row.index} data-series={row.index}>
        <i aria-hidden="true"/><bdi>{row.label}</bdi></li>)}</ul>
      {overflow && <p className="bf-bump__hint">{m.text.scroll}</p>}
      <div ref={scroll} className="bf-bump__scroll" tabIndex={overflow ? 0 : undefined} role={overflow ? 'region' : undefined}
        aria-label={overflow ? m.text.region : undefined}>
        <div className="bf-bump__canvas" style={{minInlineSize: m.minWidth}} aria-hidden="true">
          <div className="bf-bump__plot"><div className="bf-bump__axis"><div className="bf-bump__axis-track">
            {m.ticks.map(tick => <span key={tick.label} style={{top: tick.position + '%'}}>{tick.label}</span>)}
          </div></div><div className="bf-bump__graph"><div className="bf-bump__track">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
              {m.ticks.map(tick => <line key={tick.label} className="bf-bump__grid" x1="0" x2="100" y1={tick.position} y2={tick.position}/>)}
              {m.rows.map(row => <path key={row.index} className="bf-bump__line" data-series={row.index} d={row.path}/>)}
            </svg>
            {m.rows.flatMap(row => row.points.map((point, i) => point && <i key={row.index + '-' + i} className="bf-bump__point"
              data-series={row.index} style={{left: point.x + '%', top: point.y + '%'}}/>))}
          </div></div>
          <div className="bf-bump__periods" style={{gridTemplateColumns: `repeat(${m.periods.length}, minmax(0, 1fr))`}}>
            {m.periods.map(period => <bdi key={period}>{period}</bdi>)}
          </div></div>
        </div>
      </div>
      <details className="bf-bump__data"><summary>{m.text.details}</summary>
        <div className="bf-bump__data-scroll" tabIndex={0} role="region" aria-label={m.text.details}>
          <table><caption className="bf-visually-hidden">{label}</caption><thead><tr><th scope="col">{m.text.series}</th>
            {m.periods.map(period => <th scope="col" key={period}><bdi>{period}</bdi></th>)}</tr></thead>
            <tbody>{m.rows.map(row => <tr key={row.index}><th scope="row"><bdi>{row.label}</bdi></th>
              {row.points.map((point, i) => <td key={i}><bdi>{point?.label ?? m.text.missing}</bdi></td>)}</tr>)}</tbody>
          </table>
        </div>
      </details>
    </>}
  </figure>;
}
