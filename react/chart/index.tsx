import React, {useMemo, type CSSProperties} from 'react';
import {buildChart, chartBarMin, chartPosition, type BaftChartOptions} from '../../shared/chart';

export type {BaftChartOptions, BaftChartSeries, BaftChartType} from '../../shared/chart';

export function BaftChart({dir, ...options}: BaftChartOptions) {
  const {label, description, categories, series, type, locale, emptyMessage} = options;
  const chart = useMemo(() => buildChart({label, categories, series, type, locale, emptyMessage}),
    [label, categories, series, type, locale, emptyMessage]);
  return <figure className="bf-chart" data-type={chart.type} dir={dir}>
    <figcaption className="bf-chart-caption">
      <strong>{label}</strong>
      {description && <span>{description}</span>}
    </figcaption>
    {chart.empty !== null ? <p className="bf-chart-empty">{chart.empty}</p> : <>
      <div className="bf-chart-layout" aria-hidden="true"
        style={chart.horizontal ? {'--bf-chart-min-height': chartBarMin(chart.categoryTicks.length)} as CSSProperties : undefined}>
        {!chart.radial && <div className="bf-chart-axis-y">
          {(chart.horizontal ? chart.categoryTicks : chart.ticks).map(({text, position}, i) =>
            <span key={i} title={text} style={{insetBlockStart: chartPosition(chart.horizontal ? position : 100 - position)}}>{text}</span>)}
        </div>}
        <div className="bf-chart-plot">
          {chart.ticks.map(({position}, i) => <i className="bf-chart-gridline" key={i} style={chart.horizontal
            ? {insetInlineStart: chartPosition(position)} : {insetBlockEnd: chartPosition(position)}} />)}
          {!chart.radial && <i className="bf-chart-baseline" style={chart.horizontal
            ? {insetInlineStart: chartPosition(chart.zero)} : {insetBlockEnd: chartPosition(chart.zero)}} />}
          <svg viewBox={chart.viewBox} preserveAspectRatio={chart.radial ? 'xMidYMid meet' : 'none'} focusable="false">
            {chart.marks.map(({kind, color, path, title}, i) => <path key={i} data-mark={kind} data-color={color} d={path}>
              {title && <title>{title}</title>}
            </path>)}
          </svg>
        </div>
        {!chart.radial && <div className="bf-chart-axis-x">
          {(chart.horizontal ? chart.ticks : chart.categoryTicks).map(({text, position}, i) =>
            <span key={i} title={text} style={{insetInlineStart: chartPosition(position),
              maxInlineSize: chart.horizontal ? undefined : chartPosition(100 / chart.categoryTicks.length)}}>{text}</span>)}
        </div>}
      </div>
      <ul className="bf-chart-legend" role="list">
        {chart.legend.map(({label, color, detail, dashed}, i) => <li key={i}>
          <i aria-hidden="true" data-color={color} data-dashed={dashed || undefined} /> <bdi>{label}</bdi>
          {detail && <bdi className="bf-chart-share">{detail}</bdi>}
        </li>)}
      </ul>
    </>}
    {chart.columns.length > 0 && chart.rows.length > 0 && <details className="bf-chart-data">
      <summary>{chart.text.table}</summary>
      <div className="bf-chart-table-wrap">
        <table>
          <caption>{label}</caption>
          <thead><tr><th scope="col">{chart.text.category}</th>{chart.columns.map((column, i) =>
            <th scope="col" key={i}><bdi>{column}</bdi></th>)}</tr></thead>
          <tbody>{chart.rows.map(({label, cells}, i) => <tr key={i}><th scope="row"><bdi>{label}</bdi></th>
            {cells.map(({text}, j) => <td key={j}><bdi>{text}</bdi></td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>}
  </figure>;
}
