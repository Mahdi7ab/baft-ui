import React from 'react';
import {slopeChartModel, type BaftSlopeSeries} from '../shared/slope-chart';
export type {BaftSlopeSeries} from '../shared/slope-chart';

export interface BaftSlopeChartProps {
  label: string; periods: readonly [string, string]; series: readonly BaftSlopeSeries[]; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftSlopeChart({label, periods, series, locale = 'fa', dir}: BaftSlopeChartProps) {
  const m = slopeChartModel(periods, series, locale, dir);
  return <figure className="bf-slope" lang={locale} dir={m.direction}>
    <figcaption>{label}</figcaption>
    {m.error !== null ? <p className="bf-slope__message">{m.error}</p> : <>
      <div className="bf-slope__periods" aria-hidden="true">{m.periods.map(period => <bdi key={period}>{period}</bdi>)}</div>
      <div className="bf-slope__plot" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
          {m.rows.map(row => row.path && <path key={row.index} className="bf-slope__line" data-series={row.index} d={row.path}/>)}
        </svg>
        {m.rows.flatMap(row => [[m.startX, row.startY], [m.endX, row.endY]].map(([x, y], i) => y !== null &&
          <i key={row.index + '-' + i} className="bf-slope__point" data-series={row.index} style={{left: x + '%', top: y + '%'}}/>))}
      </div>
      <p className="bf-slope__scale">{m.text.scale} <bdi>{m.min} – {m.max}</bdi></p>
      <table className="bf-slope__table"><caption className="bf-visually-hidden">{label}</caption>
        <thead><tr><th scope="col">{m.text.series}</th>{m.periods.map(period => <th key={period} scope="col"><bdi>{period}</bdi></th>)}</tr></thead>
        <tbody>{m.rows.map(row => <tr key={row.index}>
          <th scope="row"><i className="bf-slope__key" data-series={row.index} aria-hidden="true"/><bdi>{row.label}</bdi></th>
          <td><bdi>{row.start}</bdi></td><td><bdi>{row.end}</bdi></td>
        </tr>)}</tbody>
      </table>
    </>}
  </figure>;
}
