import {Component, signal} from '@angular/core';
import {BaftSyncStatusComponent} from '../../angular';

@Component({selector: 'app-docs-sync-status-en', standalone: true, imports: [BaftSyncStatusComponent],
  template: `<div lang="en" dir="ltr"><baft-sync-status label="Order data" locale="en" state="synced" [now]="now"
    [lastSyncedAt]="last()" [staleAfterMs]="3600000" announce retryable (retry)="last.set(now)"/></div>`})
export class SyncStatusDemoComponent {
  readonly now = Date.parse('2026-03-25T12:00:00Z');
  readonly last = signal(this.now - 7200000);
}
