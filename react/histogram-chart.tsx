import React from 'react';
import {histogramModel} from '../shared/histogram-chart';

export interface BaftHistogramChartProps {
  label: string; values: readonly number[]; binCount?: number; description?: string; locale?: string; dir?: 'rtl' | 'ltr';
}
export function BaftHistogramChart({label, values, binCount, description, locale = 'fa', dir}: BaftHistogramChartProps) {
  const m = histogramModel(values, binCount, locale);
  return <figure className="bf-histogram" lang={locale} dir={dir}>
    <figcaption><strong>{label}</strong>{description && <span>{description}</span>}</figcaption>
    {m.error ? <p className="bf-comparison-empty">{m.error}</p> : <>
      <div className="bf-histogram__graphic" aria-hidden="true">
        <div className="bf-histogram__bars">{m.bins!.map((bin, i) => <i key={i} style={{blockSize: `${bin.height}%`}}/>)}</div>
        <div className="bf-histogram__axis"><bdi>{m.min}</bdi><bdi>{m.max}</bdi></div>
      </div>
      <details className="bf-histogram__data"><summary>{m.text.details}</summary>
        <p>{m.text.note}</p><div className="bf-histogram__table-wrap"><table>
          <thead><tr><th scope="col">{m.text.lower}</th><th scope="col">{m.text.upper}</th><th scope="col">{m.text.count}</th></tr></thead>
          <tbody>{m.bins!.map((bin, i) => <tr key={i}><td><bdi>{bin.lower}</bdi></td><td><bdi>{bin.upper}</bdi></td><td><bdi>{bin.count}</bdi></td></tr>)}</tbody>
        </table></div>
      </details>
    </>}
  </figure>;
}
