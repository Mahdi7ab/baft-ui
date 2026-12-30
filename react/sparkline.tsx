import React from 'react';
import {sparklineModel, sparklineText, type BaftSparklineValue} from '../shared/sparkline';

export interface BaftSparklineProps {label: string; values: readonly BaftSparklineValue[]; locale?: string}
export function BaftSparkline({label, values, locale = 'fa'}: BaftSparklineProps) {
  const model = sparklineModel(values), text = sparklineText(model, locale);
  return <figure className="bf-sparkline">
    <figcaption><span>{label}</span><span className="bf-sparkline-value" aria-hidden="true">{text.value}</span></figcaption>
    {model.count > 0 && <svg viewBox="0 0 160 44" preserveAspectRatio="none" aria-hidden="true">
      <path d={model.path}/>{model.dots.map((dot, i) => <circle key={i} cx={dot.x} cy={dot.y} r="2"/>)}
    </svg>}
    <span className="bf-compact-sr">{text.summary}</span>
  </figure>;
}
