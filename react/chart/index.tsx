import React, {useEffect, useMemo, useRef, useState, type CSSProperties} from 'react';
import {buildChart, chartBarMin, chartPlotMin, chartPosition, chartPointLabel, type BaftChartOptions, type BaftChartPoint} from '../../shared/chart';
import {observeScrollOverflow} from '../../shared/scroll';

import {chartInteraction, handleChartInput, type ChartInteraction, type ChartInput} from '../../shared/chart/interaction';

export type {BaftChartOptions, BaftChartPoint, BaftChartSeries, BaftChartType} from '../../shared/chart';

export interface BaftChartProps extends BaftChartOptions {
  onPointClick?: (point: BaftChartPoint) => void;
}

export function BaftChart({dir, showTooltip = false, interactive = false, animated = false, onPointClick, ...options}: BaftChartProps) {
  const {label, description, categories, series, type, locale, emptyMessage} = options;
  const chart = useMemo(() => buildChart({label, categories, series, type, locale, emptyMessage}),
    [label, categories, series, type, locale, emptyMessage]);
  const [state, setState] = useState<ChartInteraction>();
  const scroll = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  const tableScroll = useRef<HTMLDivElement>(null);
  const [tableScrollable, setTableScrollable] = useState(false);
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setScrollable);
    setScrollable(false);
  }, [chart.empty]);
  useEffect(() => {
    if (tableScroll.current) return observeScrollOverflow(tableScroll.current, setTableScrollable);
    setTableScrollable(false);
  }, [chart.columns.length, chart.rows.length]);
  useEffect(() => setState(undefined), [interactive]);
  const {active, selected, tabStop, tooltip} = chartInteraction(chart, state, interactive, showTooltip);
  const enabled = interactive || showTooltip;
  function handle(input: ChartInput, event: Event) {
    const next = handleChartInput(chart, state, interactive, showTooltip, input, event);
    if (!next) return;
    setState(next.state);
    if (next.point) onPointClick?.(next.point);
  }
  return <figure className="bf-chart" data-type={chart.type} data-animated={animated || undefined} lang={locale ?? 'fa'} dir={dir}>
    <figcaption className="bf-chart-caption">
      <strong>{label}</strong>
      {description && <span>{description}</span>}
    </figcaption>
    {chart.empty !== null ? <p className="bf-chart-empty">{chart.empty}</p> : <>
      {scrollable && <p className="bf-chart-scroll-hint">{chart.text.scroll}</p>}
      <div ref={scroll} className="bf-chart-scroll" tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? 'region' : undefined} aria-label={scrollable ? chart.text.plot : undefined}>
      <div className="bf-chart-layout" aria-hidden={interactive ? undefined : true}
        style={{'--bf-chart-min-width': chartPlotMin(chart), '--bf-chart-min-height': chart.horizontal
          ? chartBarMin(chart.categoryTicks.length, chart.type === 'stacked-bar' ? 1 : chart.columns.length) : undefined} as CSSProperties}>
        {!chart.radial && <div className="bf-chart-axis-y" aria-hidden="true">
          {(chart.horizontal ? chart.categoryTicks : chart.ticks).map(({text, position}, i) =>
            <span key={i} title={text} style={{insetBlockStart: chartPosition(chart.horizontal ? position : 100 - position)}}>{text}</span>)}
        </div>}
        <div className="bf-chart-plot">
          {chart.ticks.map(({position}, i) => <i className="bf-chart-gridline" key={i} style={chart.horizontal
            ? {insetInlineStart: chartPosition(position)} : {insetBlockEnd: chartPosition(position)}} />)}
          {!chart.radial && <i className="bf-chart-baseline" style={chart.horizontal
            ? {insetInlineStart: chartPosition(chart.zero)} : {insetBlockEnd: chartPosition(chart.zero)}} />}
          <svg key={chart.type} viewBox={chart.viewBox} preserveAspectRatio={chart.radial ? 'xMidYMid meet' : 'none'}
            focusable={interactive ? undefined : 'false'} role={interactive ? 'group' : undefined} aria-hidden={interactive ? undefined : true} aria-label={interactive ? label : undefined}
            onPointerOver={enabled ? event => handle('over', event.nativeEvent) : undefined}
            onPointerOut={enabled ? event => handle('out', event.nativeEvent) : undefined}
            onFocus={interactive ? event => handle('focus', event.nativeEvent) : undefined}
            onBlur={interactive ? event => handle('blur', event.nativeEvent) : undefined}
            onClick={interactive ? event => handle('click', event.nativeEvent) : undefined}
            onKeyDown={interactive ? event => handle('key', event.nativeEvent) : undefined}>
            {chart.marks.map(({kind, color, path, datum}, i) => {
              const hit = enabled && datum && (datum.hitPath ?? (kind === 'dot' ? path : undefined));
              const target = enabled && datum ? {
                'data-chart-point': datum.key, role: interactive ? 'button' : undefined,
                tabIndex: interactive ? (tabStop === datum.key ? 0 : -1) : undefined, 'aria-hidden': interactive ? undefined : true,
                'aria-label': interactive ? chartPointLabel(datum.point) : undefined,
                'aria-pressed': interactive ? selected === datum.key : undefined,
              } : {'aria-hidden': true as const};
              return <React.Fragment key={datum?.key ?? `decor-${i}`}>
                <path data-mark={kind} data-color={color} data-active={datum && active === datum.key || undefined}
                  data-selected={datum && selected === datum.key || undefined} d={path}
                  {...(hit ? {'aria-hidden': true as const, 'data-has-hit': true} : target)}>
                  {!hit && !showTooltip && datum && <title>{chartPointLabel(datum.point)}</title>}
                </path>
                {hit && <path className="bf-chart-hit" d={hit} {...target}>
                  {!showTooltip && <title>{chartPointLabel(datum.point)}</title>}
                </path>}
              </React.Fragment>;
            })}
          </svg>
          {tooltip && <div className="bf-chart-tooltip" aria-hidden="true" data-below={tooltip.y < 30 || undefined}
            style={{'--bf-chart-tooltip-x': chartPosition(tooltip.x), '--bf-chart-tooltip-y': chartPosition(tooltip.y)} as CSSProperties}>
            <strong><bdi>{tooltip.point.category}</bdi></strong>
            <span><bdi>{tooltip.point.series}</bdi><bdi>{tooltip.point.formattedValue}{tooltip.point.share ? ` · ${tooltip.point.share}` : ''}</bdi></span>
          </div>}
        </div>
        {!chart.radial && <div className="bf-chart-axis-x" aria-hidden="true"
          style={{'--bf-chart-category-count': chart.categoryTicks.length} as CSSProperties}>
          {(chart.horizontal ? chart.ticks : chart.categoryTicks).map(({text, position}, i) =>
            <span key={i} title={text} style={chart.horizontal ? {insetInlineStart: chartPosition(position)} : undefined}>{text}</span>)}
        </div>}
      </div>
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
      {tableScrollable && <p className="bf-chart-scroll-hint">{chart.text.tableScroll}</p>}
      <div ref={tableScroll} className="bf-chart-table-wrap" tabIndex={tableScrollable ? 0 : undefined}
        role={tableScrollable ? 'region' : undefined} aria-label={tableScrollable ? `${label} · ${chart.text.table}` : undefined}>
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
