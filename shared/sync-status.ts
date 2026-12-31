import {controlLocale} from './control-locale';
import {baftRelativeTime, type BaftTimeValue} from './text-display';

export type BaftSyncState = 'synced' | 'syncing' | 'offline' | 'error';

/** Derive freshness from an explicit reference time for consistent server rendering. */
export function syncStatusModel(state: BaftSyncState, lastSyncedAt: BaftTimeValue, now: number,
  staleAfterMs?: number, locale = 'fa') {
  const {fa} = controlLocale(locale);
  const text = fa
    ? {synced: 'همگام‌سازی شد', syncing: 'در حال همگام‌سازی', offline: 'آفلاین', error: 'خطا در همگام‌سازی',
      stale: 'داده‌ها قدیمی‌اند', unknown: 'وضعیت نامشخص', last: 'آخرین همگام‌سازی', unavailable: 'زمان در دسترس نیست', retry: 'تلاش دوباره'}
    : {synced: 'Synced', syncing: 'Syncing', offline: 'Offline', error: 'Sync failed', stale: 'Data is stale',
      unknown: 'Status unknown', last: 'Last synced', unavailable: 'Time unavailable', retry: 'Retry'};
  const result = lastSyncedAt == null ? undefined : baftRelativeTime(lastSyncedAt, now, locale);
  const elapsed = result ? now - Date.parse(result.iso) : NaN;
  const time = Number.isFinite(elapsed) && elapsed >= 0 ? result : undefined;
  const validState: BaftSyncState | 'unknown' = ['synced', 'syncing', 'offline', 'error'].includes(state) ? state : 'unknown';
  const status: BaftSyncState | 'stale' | 'unknown' = validState === 'synced' && time && typeof staleAfterMs === 'number' &&
    Number.isFinite(staleAfterMs) && staleAfterMs >= 0 && elapsed >= staleAfterMs ? 'stale' : validState;
  return {status, label: text[status], text, time, showTime: lastSyncedAt != null,
    canRetry: status === 'offline' || status === 'error' || status === 'stale'};
}

export const syncStatusMark = {synced: '✓', syncing: '↻', offline: '○', error: '×', stale: '!', unknown: '?'} as const;
