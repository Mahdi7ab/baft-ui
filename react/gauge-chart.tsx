import React from 'react';
import {gaugeModel, type BaftGaugeOptions} from '../shared/gauge-chart';
export type {BaftGaugeOptions} from '../shared/gauge-chart';

export interface BaftGaugeChartProps extends BaftGaugeOptions {label: string; description?: string; dir?: 'rtl' | 'ltr'}
export function BaftGaugeChart({label, description, dir, ...options}: BaftGaugeChartProps) {
  const m = gaugeModel(options);
  return <figure className="bf-gauge" lang={options.locale ?? 'fa'} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error !== null ? <p>{m.error}</p> : <>
      <svg className="bf-gauge__dial" viewBox="0 0 220 125" aria-hidden="true" focusable="false">
        <path className="bf-gauge__track" d="M20 110 A90 90 0 0 1 200 110" pathLength="100"/>
        <path className="bf-gauge__fill" d="M20 110 A90 90 0 0 1 200 110" pathLength="100" strokeDasharray={m.percent + ' 100'}/>
        <circle className="bf-gauge__end" cx={m.end.x} cy={m.end.y} r="4"/>
        {m.targetInner && m.targetOuter && <line className="bf-gauge__target" x1={m.targetInner.x} y1={m.targetInner.y}
          x2={m.targetOuter.x} y2={m.targetOuter.y}/>}
      </svg>
      <dl className="bf-gauge__values">
        <div><dt>{m.text.value}</dt><dd><bdi>{m.value}</bdi></dd></div>
        {m.target && <div><dt>{m.text.target}</dt><dd><bdi>{m.target}</bdi></dd></div>}
        <div><dt>{m.text.scale}</dt><dd><bdi>{m.min} – {m.max}</bdi></dd></div>
      </dl>
    </>}
  </figure>;
}
