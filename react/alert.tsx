import React, {type ReactNode} from 'react';
import type {BaftAlertTone} from '../shared/alert';
export type {BaftAlertTone} from '../shared/alert';

export interface BaftAlertProps {
  title: string; message?: string; tone?: BaftAlertTone; urgent?: boolean;
  dismissLabel?: string; onDismiss?: () => void; children?: ReactNode;
}
export function BaftAlert({title, message, tone = 'info', urgent = false, dismissLabel = 'بستن', onDismiss, children}: BaftAlertProps) {
  return <section className="bf-alert" data-tone={tone} role={urgent ? 'alert' : 'status'}>
    <span className="bf-alert-symbol" aria-hidden="true">{tone === 'success' ? '✓' : tone === 'info' ? 'i' : '!'}</span>
    <div className="bf-alert-content"><strong>{title}</strong>{message && <p>{message}</p>}{children}</div>
    {onDismiss && <button type="button" className="bf-alert-close" aria-label={dismissLabel} onClick={onDismiss}>
      <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
    </button>}
  </section>;
}
