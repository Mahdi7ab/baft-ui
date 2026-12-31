import React from 'react';
import {syncStatusModel, syncStatusMark, type BaftSyncState} from '../shared/sync-status';
import type {BaftTimeValue} from '../shared/text-display';
export type {BaftSyncState} from '../shared/sync-status';

export interface BaftSyncStatusProps {
  label: string; state: BaftSyncState; now: number; lastSyncedAt?: BaftTimeValue; staleAfterMs?: number;
  locale?: string; announce?: boolean; retryable?: boolean; onRetry?: () => void;
}
export function BaftSyncStatus({label, state, now, lastSyncedAt, staleAfterMs, locale = 'fa',
  announce = false, retryable = false, onRetry}: BaftSyncStatusProps) {
  const m = syncStatusModel(state, lastSyncedAt, now, staleAfterMs, locale);
  return <div className="bf-sync-status" lang={locale} data-state={m.status}>
    <div className="bf-sync-status__heading" role={announce ? 'status' : undefined} aria-atomic={announce || undefined}>
      <strong><bdi>{label}</bdi></strong><span className="bf-sync-status__badge">
        <span aria-hidden="true">{syncStatusMark[m.status]}</span> {m.label}
      </span>
    </div>
    {m.showTime && <p className="bf-sync-status__time">{m.text.last} {m.time
      ? <><time dateTime={m.time.iso} title={m.time.absolute}>{m.time.relative}</time>
        <span className="bf-visually-hidden"> · {m.time.absolute}</span></> : m.text.unavailable}</p>}
    {retryable && onRetry && <button type="button" className="bf-sync-status__retry"
      aria-label={m.text.retry + ' · ' + label} aria-disabled={!m.canRetry || undefined} tabIndex={m.canRetry ? 0 : -1}
      onClick={() => {if (m.canRetry) onRetry();}}>{m.text.retry}</button>}
  </div>;
}
