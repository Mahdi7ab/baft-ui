import React from 'react';
import {bulletModel, type BaftBulletOptions} from '../shared/bullet-chart';
export type {BaftBulletBand, BaftBulletOptions} from '../shared/bullet-chart';

export interface BaftBulletChartProps extends BaftBulletOptions {label: string; description?: string; dir?: 'rtl' | 'ltr'}
export function BaftBulletChart({label, description, dir, ...options}: BaftBulletChartProps) {
  const m = bulletModel(options);
  return <figure className="bf-bullet" lang={options.locale ?? 'fa'} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <>
      <div className="bf-bullet__track" aria-hidden="true">
        {m.ranges?.map((range, i) => <i key={i} className="bf-bullet__band" data-tone={range.tone}
          style={{insetInlineStart: `${range.offset}%`, inlineSize: `${range.width}%`}}/>)}
        <i className="bf-bullet__actual" style={{inlineSize: `${m.actualPosition}%`}}/>
        <i className="bf-bullet__target" style={{insetInlineStart: `${m.targetPosition}%`}}/>
      </div>
      <dl className="bf-bullet__values">
        <div><dt>{m.text.actual}</dt><dd><bdi>{m.actual}</bdi>{m.actualStatus && <span> · {m.actualStatus}</span>}</dd></div>
        <div><dt>{m.text.target}</dt><dd><bdi>{m.target}</bdi>{m.targetStatus && <span> · {m.targetStatus}</span>}</dd></div>
        <div><dt>{m.text.scale}</dt><dd><bdi>{m.min} – {m.max}</bdi></dd></div>
      </dl>
      {!!m.ranges?.length && <ul className="bf-bullet__legend" aria-label={m.text.bands} role="list">
        {m.ranges.map((range, i) => <li key={i}><i data-tone={range.tone} aria-hidden="true"/>
          <span><bdi>{range.label}</bdi> <bdi>{range.from} – {range.to}</bdi></span></li>)}
      </ul>}
    </>}
  </figure>;
}
