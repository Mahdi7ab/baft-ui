import React from 'react';
import {waterfallModel, type BaftWaterfallItem} from '../shared/waterfall-chart';
export type {BaftWaterfallItem} from '../shared/waterfall-chart';

export interface BaftWaterfallChartProps {label: string; items: readonly BaftWaterfallItem[]; description?: string; locale?: string; dir?: 'rtl' | 'ltr'}
export function BaftWaterfallChart({label, items, description, locale = 'fa', dir}: BaftWaterfallChartProps) {
  const m = waterfallModel(items, locale);
  return <figure className="bf-waterfall" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error ? <p className="bf-waterfall__empty">{m.error}</p> : <ol className="bf-waterfall__rows" role="list">
      {m.rows.map((row, i) => <li key={i} className="bf-waterfall__row" data-kind={row.kind}>
        <div className="bf-waterfall__heading"><strong><bdi>{row.label}</bdi></strong><span>{m.text[row.kind]} <bdi>{row.value}</bdi></span></div>
        <div className="bf-waterfall__track" aria-hidden="true"><i className="bf-waterfall__zero" style={{insetInlineStart: `${m.zero}%`}}/>
          <i className="bf-waterfall__bar" style={{insetInlineStart: `${row.offset}%`, inlineSize: `${row.width}%`}}/></div>
        <span className="bf-waterfall__balance">{m.text.balance} <bdi>{row.balance}</bdi></span>
      </li>)}
    </ol>}
  </figure>;
}
