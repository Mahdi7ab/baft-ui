import React from 'react';
import {divergingBarModel, type BaftDivergingBar} from '../shared/diverging-bar-chart';
export type {BaftDivergingBar} from '../shared/diverging-bar-chart';
export interface BaftDivergingBarChartProps {
  label: string; values: readonly BaftDivergingBar[]; description?: string; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftDivergingBarChart({label, values, description, locale = 'fa', dir}: BaftDivergingBarChartProps) {
  const m = divergingBarModel(values, locale);
  return <figure className="bf-diverging" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error !== null ? <p role="status">{m.error}</p> : !m.rows.length ? <p>{m.text.empty}</p> : <>
      <ul className="bf-diverging__rows" role="list">{m.rows.map((row, i) => <li key={i}>
        <div className="bf-diverging__heading"><bdi>{row.label}</bdi><bdi>{row.formatted}</bdi></div>
        <div className="bf-diverging__track" aria-hidden="true"><i data-tone={row.tone}
          style={{inlineSize: row.width + '%', insetInlineStart: (row.tone === 'negative' ? 50 - row.width : 50) + '%'}}/></div>
      </li>)}</ul>
      <div className="bf-diverging__scale" role="group" aria-label={m.text.scale}>
        {m.hasScale && <bdi>{m.min}</bdi>}<bdi>{m.zero}</bdi>{m.hasScale && <bdi>{m.max}</bdi>}
      </div>
      <div className="bf-diverging__legend"><span data-tone="negative">{m.text.negative}</span><span data-tone="positive">{m.text.positive}</span></div>
    </>}
  </figure>;
}
