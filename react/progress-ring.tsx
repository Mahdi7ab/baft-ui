import React from 'react';
import {progressRingModel} from '../shared/progress-ring';

export interface BaftProgressRingProps {label: string; value?: number | null; max?: number; locale?: string}

export function BaftProgressRing({label, value, max, locale}: BaftProgressRingProps) {
  const m = progressRingModel(value, max, locale);
  return <div className="bf-progress-ring" data-indeterminate={m.progress === null || undefined}>
    <div className="bf-ring-graphic" role="progressbar" aria-label={label} aria-valuemin={0}
      aria-valuemax={m.progress?.max} aria-valuenow={m.progress?.value} aria-valuetext={m.text}>
      <svg viewBox="0 0 40 40" aria-hidden="true"><circle className="bf-ring-track" cx="20" cy="20" r="16"/>
        <circle className="bf-ring-fill" cx="20" cy="20" r="16" pathLength="100"
          strokeDasharray={m.fraction === null ? '25 75' : '100'} strokeDashoffset={m.fraction === null ? 0 : 100 - m.fraction * 100}/></svg>
      <span aria-hidden="true">{m.fraction === null ? '…' : m.text}</span>
    </div>
    <span className="bf-ring-label">{label}</span>
  </div>;
}
