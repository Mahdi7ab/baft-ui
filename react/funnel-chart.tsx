import React from 'react';
import {funnelModel, type BaftFunnelStage} from '../shared/funnel-chart';
export type {BaftFunnelStage} from '../shared/funnel-chart';

export interface BaftFunnelChartProps {
  label: string; stages: readonly BaftFunnelStage[]; description?: string; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftFunnelChart({label, stages, description, locale = 'fa', dir}: BaftFunnelChartProps) {
  const m = funnelModel(stages, locale);
  return <figure className="bf-funnel" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <ol className="bf-funnel__rows" role="list">
      {m.rows.map((row, i) => <li className="bf-funnel__row" key={i}>
        <div className="bf-funnel__heading"><strong><bdi>{row.label}</bdi></strong><bdi>{row.value}</bdi></div>
        <div className="bf-funnel__track" aria-hidden="true"><i style={{inlineSize: `${row.width}%`}}/></div>
        <div className="bf-funnel__details"><span>{m.text.share} <bdi>{row.share}</bdi></span>
          {row.previous !== null && <span>{m.text.previous} <bdi>{row.previous}</bdi></span>}</div>
      </li>)}
    </ol>}
  </figure>;
}
