import React from 'react';
import {boxPlotModel, type BaftBoxSummary} from '../shared/box-plot';
export type {BaftBoxSummary} from '../shared/box-plot';
export interface BaftBoxPlotProps {label: string; summary: BaftBoxSummary; description?: string; locale?: string; dir?: 'rtl' | 'ltr'}

export function BaftBoxPlot({label, summary, description, locale = 'fa', dir}: BaftBoxPlotProps) {
  const m = boxPlotModel(summary, locale), p = m.points;
  return <figure className="bf-box-plot" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <>
      <div className="bf-box-plot__graphic" aria-hidden="true">
        <i className="bf-box-plot__whisker" style={{insetInlineStart: `${p![0].position}%`, inlineSize: `${p![4].position - p![0].position}%`}}/>
        <i className="bf-box-plot__box" style={{insetInlineStart: `${p![1].position}%`, inlineSize: `${p![3].position - p![1].position}%`}}/>
        {[p![0], p![2], p![4]].map((point, i) => <i key={i} className="bf-box-plot__mark" style={{insetInlineStart: `${point.position}%`}}/>)}
        {m.outliers!.map((point, i) => <i key={i} className="bf-box-plot__outlier" style={{insetInlineStart: `${point.position}%`}}/>)}
      </div>
      <dl className="bf-box-plot__values">{p!.map((point, i) => <div key={i}><dt>{point.label}</dt><dd><bdi>{point.value}</bdi></dd></div>)}
        {!!m.outliers!.length && <div><dt>{m.text.outliers}</dt><dd>{m.outliers!.map((point, i) => <React.Fragment key={i}>{i > 0 && ', '}<bdi>{point.value}</bdi></React.Fragment>)}</dd></div>}
      </dl>
    </>}
  </figure>;
}
