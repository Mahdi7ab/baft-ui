import React from 'react';
import {dumbbellModel, type BaftDumbbellPoint} from '../shared/dumbbell-chart';
export type {BaftDumbbellPoint} from '../shared/dumbbell-chart';

export interface BaftDumbbellChartProps {
  label: string; fromLabel: string; toLabel: string; points: readonly BaftDumbbellPoint[]; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftDumbbellChart({label, fromLabel, toLabel, points, locale = 'fa', dir}: BaftDumbbellChartProps) {
  const m = dumbbellModel(points, locale);
  return <figure className="bf-dumbbell" lang={locale} dir={dir ?? (locale.toLowerCase().startsWith('fa') ? 'rtl' : 'ltr')}>
    <figcaption>{label}</figcaption>
    {m.error !== null ? <p className="bf-dumbbell__empty">{m.error}</p> : <>
      <div className="bf-dumbbell__legend" aria-hidden="true">
        <span><i className="bf-dumbbell__key" data-end="from"/><bdi>{fromLabel}</bdi></span>
        <span><i className="bf-dumbbell__key" data-end="to"/><bdi>{toLabel}</bdi></span>
      </div>
      <ul className="bf-dumbbell__rows" role="list">{m.rows.map(row => <li key={row.label}>
        <strong className="bf-dumbbell__label"><bdi>{row.label}</bdi></strong>
        <span className="bf-dumbbell__track" aria-hidden="true"><span className="bf-dumbbell__axis">
          {row.start !== null && <i className="bf-dumbbell__link" style={{insetInlineStart: row.start + '%', inlineSize: row.width + '%'}}/>}
          {row.a !== null && <i className="bf-dumbbell__point" data-end="from" style={{insetInlineStart: row.a + '%'}}/>}
          {row.b !== null && <i className="bf-dumbbell__point" data-end="to" style={{insetInlineStart: row.b + '%'}}/>}
        </span></span>
        <dl className="bf-dumbbell__values"><div><dt><bdi>{fromLabel}</bdi></dt><dd><bdi>{row.from}</bdi></dd></div>
          <div><dt><bdi>{toLabel}</bdi></dt><dd><bdi>{row.to}</bdi></dd></div></dl>
      </li>)}</ul>
      <p className="bf-dumbbell__scale">{m.text.scale} <bdi>{m.min} – {m.max}</bdi></p>
    </>}
  </figure>;
}
