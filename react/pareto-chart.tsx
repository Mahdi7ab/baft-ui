import React from 'react';
import {paretoModel, type BaftParetoItem} from '../shared/pareto-chart';
export type {BaftParetoItem} from '../shared/pareto-chart';

export interface BaftParetoChartProps {label: string; items: readonly BaftParetoItem[]; locale?: string; dir?: 'rtl' | 'ltr'}

export function BaftParetoChart({label, items, locale = 'fa', dir}: BaftParetoChartProps) {
  const m = paretoModel(items, locale);
  return <figure className="bf-pareto" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error ? <p className="bf-chart-empty">{m.error}</p> : <>
      <p className="bf-pareto__total">{m.text.total} <bdi>{m.total}</bdi></p>
      <div className="bf-pareto__legend"><span><i className="bf-pareto__key-bar"/>{m.text.bars} <bdi>{m.zero}–{m.max}</bdi></span>
        <span><i className="bf-pareto__key-line"/>{m.text.line} <bdi>{m.none}–{m.full}</bdi></span></div>
      <div className="bf-pareto__plot">
        <div className="bf-pareto__scale" aria-hidden="true"><bdi>{m.max}</bdi><bdi>{m.zero}</bdi></div>
        <div className="bf-pareto__scroll" role="region" aria-label={label} tabIndex={0}>
          <div className="bf-pareto__canvas" style={{'--bf-pareto-count': m.rows!.length} as React.CSSProperties}>
            <svg viewBox={'0 0 ' + m.width + ' 120'} preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="bf-pareto__grid" d={'M0 10H' + m.width + ' M0 60H' + m.width + ' M0 110H' + m.width}/>
              {m.rows!.map((row, i) => <rect key={i} className="bf-pareto__bar" x={8 + i * 40} y={110 - row.height * 100} width="24" height={row.height * 100}/>)}
              <path className="bf-pareto__halo" d={m.line}/><path className="bf-pareto__line" d={m.line}/><path className="bf-pareto__dots" d={m.dots}/>
            </svg>
            <div className="bf-pareto__labels" aria-hidden="true" style={{gridTemplateColumns: 'repeat(' + m.rows!.length + ', minmax(0, 1fr))'}}>
              {m.rows!.map((row, i) => <span key={i}><bdi>{row.label}</bdi><bdi>{row.value}</bdi></span>)}
            </div>
          </div>
        </div>
        <div className="bf-pareto__scale" aria-hidden="true"><bdi>{m.full}</bdi><bdi>{m.none}</bdi></div>
      </div>
      {m.rows!.length > 1 && <p className="bf-pareto__hint">{m.text.scroll}</p>}
      <details className="bf-pareto__data"><summary>{m.text.details}</summary><div className="bf-pareto__table"><table>
        <thead><tr><th scope="col">{m.text.category}</th><th scope="col">{m.text.value}</th><th scope="col">{m.text.share}</th></tr></thead>
        <tbody>{m.rows!.map((row, i) => <tr key={i}><th scope="row"><bdi>{row.label}</bdi></th><td><bdi>{row.value}</bdi></td><td><bdi>{row.share}</bdi></td></tr>)}</tbody>
      </table></div></details>
    </>}
  </figure>;
}
