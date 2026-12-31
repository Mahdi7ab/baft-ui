import {Component, signal} from '@angular/core';
import {BaftSyncStatusComponent} from '../../angular';

@Component({selector: 'app-docs-sync-status-fa', standalone: true, imports: [BaftSyncStatusComponent],
  template: `<div lang="fa" dir="rtl"><baft-sync-status label="داده‌های سفارش" locale="fa" state="synced" [now]="now"
    [lastSyncedAt]="last()" [staleAfterMs]="3600000" announce retryable (retry)="last.set(now)"/></div>`})
export class SyncStatusDemoComponent {
  readonly now = Date.parse('2026-03-25T12:00:00Z');
  readonly last = signal(this.now - 7200000);
}
