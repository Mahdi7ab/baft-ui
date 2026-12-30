import React from 'react';
import {scatterGridPath, scatterPlotModel, type BaftScatterPoint} from '../shared/scatter-plot';
export type {BaftScatterPoint} from '../shared/scatter-plot';
export interface BaftScatterPlotProps {label: string; xLabel: string; yLabel: string; points: readonly BaftScatterPoint[]; locale?: string; dir?: 'rtl' | 'ltr'}

export function BaftScatterPlot({label, xLabel, yLabel, points, locale = 'fa', dir}: BaftScatterPlotProps) {
  const m = scatterPlotModel(points, locale);
  return <figure className="bf-scatter" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong></figcaption>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <>
      <div className="bf-scatter__visual" aria-hidden="true">
        <div className="bf-scatter__axis-title">{yLabel}</div>
        <div className="bf-scatter__plot-row"><div className="bf-scatter__y-axis" data-constant={m.yConstant || undefined}>
          <bdi>{m.yMax}</bdi>{!m.yConstant && <bdi>{m.yMin}</bdi>}</div>
          <svg className="bf-scatter__plot" viewBox="0 0 100 60" focusable="false"><path d={scatterGridPath}/>
            {m.points!.map((p, i) => <circle key={i} cx={p.cx} cy={p.cy} r="2"/>)}
          </svg><div className="bf-scatter__x-axis" data-constant={m.xConstant || undefined}><bdi>{m.xMin}</bdi>{!m.xConstant && <bdi>{m.xMax}</bdi>}</div></div>
        <div className="bf-scatter__axis-title">{xLabel}</div>
      </div>
      <details className="bf-scatter__data"><summary>{m.text.details}</summary><div className="bf-scatter__table-wrap"><table>
        <thead><tr><th scope="col">{m.text.point}</th><th scope="col">{xLabel}</th><th scope="col">{yLabel}</th></tr></thead>
        <tbody>{m.points!.map((p, i) => <tr key={i}><th scope="row"><bdi>{p.label}</bdi></th><td><bdi>{p.x}</bdi></td><td><bdi>{p.y}</bdi></td></tr>)}</tbody>
      </table></div></details>
    </>}
  </figure>;
}
