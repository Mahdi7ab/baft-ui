import {useState} from 'react';
import {BaftSyncStatus} from '../../react';

export function SyncStatusDemo() {
  const now = Date.parse('2026-03-25T12:00:00Z'), [last, setLast] = useState(now - 7200000);
  return <div lang="en" dir="ltr"><BaftSyncStatus label="Order data" locale="en" state="synced" now={now}
    lastSyncedAt={last} staleAfterMs={3600000} announce retryable onRetry={() => setLast(now)}/></div>;
}
