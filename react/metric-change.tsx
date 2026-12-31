import React from 'react';
import {metricChangeModel, type BaftMetricChangeFormat, type BaftMetricBetter} from '../shared/metric-change';
export type {BaftMetricChangeFormat, BaftMetricBetter} from '../shared/metric-change';

export interface BaftMetricChangeProps {
  value: number | null | undefined; previous: number | null | undefined; format?: BaftMetricChangeFormat;
  better?: BaftMetricBetter; locale?: string; caption?: string;
}
export function BaftMetricChange({value, previous, format, better, locale = 'fa', caption}: BaftMetricChangeProps) {
  const m = metricChangeModel(value, previous, format, better, locale);
  return <span className="bf-metric-change" data-tone={m.tone} data-direction={m.direction} lang={locale}>
    <span className="bf-metric-change__badge">
      {m.direction !== 'unknown' && <span aria-hidden="true">{m.direction === 'up' ? '↑' : m.direction === 'down' ? '↓' : '→'}</span>}
      {m.tone !== 'neutral' && <span aria-hidden="true">{m.tone === 'positive' ? '✓' : '!'}</span>}
      <span className="bf-display-sr-only">{m.description}</span><bdi>{m.display}</bdi>
    </span>{caption && <span className="bf-metric-change__caption">{caption}</span>}
  </span>;
}
