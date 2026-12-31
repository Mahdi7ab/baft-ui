import React from 'react';
import {durationDisplayModel, type BaftDurationFormat} from '../shared/duration-display';
export type {BaftDurationFormat} from '../shared/duration-display';

export interface BaftDurationDisplayProps {seconds: number | null | undefined; format?: BaftDurationFormat; locale?: string}
export function BaftDurationDisplay({seconds, format = 'clock', locale = 'fa'}: BaftDurationDisplayProps) {
  const m = durationDisplayModel(seconds, locale);
  return <span className="bf-duration-display" lang={locale}>
    {m.available ? <time dateTime={m.dateTime}>
      {format === 'clock' ? <><bdi dir="ltr" aria-hidden="true">{m.clock}</bdi><span className="bf-display-sr-only">{m.units}</span></> : m.units}
    </time> : <><span aria-hidden="true">—</span><span className="bf-display-sr-only">{m.units}</span></>}
  </span>;
}
