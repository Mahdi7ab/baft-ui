import React from 'react';
import {lollipopModel, type BaftLollipopPoint} from '../shared/lollipop-chart';
export type {BaftLollipopPoint} from '../shared/lollipop-chart';

export interface BaftLollipopChartProps {
  label: string; points: readonly BaftLollipopPoint[]; locale?: string; dir?: 'rtl' | 'ltr';
}

export function BaftLollipopChart({label, points, locale = 'fa', dir}: BaftLollipopChartProps) {
  const m = lollipopModel(points, locale);
  return <figure className="bf-lollipop" lang={locale} dir={dir}>
    <figcaption>{label}</figcaption>
    {m.error ? <p className="bf-lollipop__message">{m.error}</p> : <>
      <ul className="bf-lollipop__rows" role="list">{m.rows!.map((row, i) => <li className="bf-lollipop__row" key={i}>
        <span className="bf-lollipop__label"><bdi>{row.label}</bdi></span>
        <span className="bf-lollipop__track" aria-hidden="true">
          <i className="bf-lollipop__zero" style={{insetInlineStart: `${m.zero}%`}}/>
          <i className="bf-lollipop__stem" style={{insetInlineStart: `${row.start}%`, inlineSize: `${row.width}%`}}/>
          <i className="bf-lollipop__dot" style={{insetInlineStart: `${row.end}%`}}/>
        </span>
        <strong className="bf-lollipop__value"><bdi>{row.value}</bdi></strong>
      </li>)}</ul>
      <p className="bf-lollipop__scale">{m.text.scale} <bdi>{m.min} – {m.max}</bdi> · {m.text.zero} <bdi>{m.zeroLabel}</bdi></p>
    </>}
  </figure>;
}
