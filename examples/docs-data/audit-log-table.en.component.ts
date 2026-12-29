import {Component, signal, ViewEncapsulation} from '@angular/core';
import {AuditLogTableComponent, type AuditLogEntry} from '../../angular';

// Load styles/tokens.css and styles/pattern-audit.css globally in the host application.
@Component({
  selector: 'app-audit-log-table-example',
  standalone: true,
  imports: [AuditLogTableComponent],
  host: {style: 'display: block; min-inline-size: 0'},
  // The example-specific selectors also reach the audit table's own scroll wrapper.
  encapsulation: ViewEncapsulation.None,
  styles: [`
    .docs-audit-options { display: flex; flex-wrap: wrap; gap: 0 var(--ui-space-4); margin-block-end: var(--ui-space-3); }
    .docs-audit-options label { display: inline-flex; align-items: center; gap: var(--ui-space-2); min-inline-size: 0; max-inline-size: 100%; overflow-wrap: anywhere; min-block-size: var(--ui-control-touch); cursor: pointer; }
    .docs-audit-options input { margin: 0; accent-color: var(--ui-primary); }
    .docs-audit-options input:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: 2px; }
    .docs-audit-scroll { max-inline-size: 100%; max-block-size: min(32rem, 65vh); overflow: auto; }
    .docs-audit-scroll:focus-visible { outline: 2px solid var(--ui-primary); outline-offset: -2px; }
    .docs-audit-scroll .baft-pattern-audit { overflow: visible; max-block-size: none; }
    .docs-audit-scroll table { min-inline-size: 23rem; }
    .docs-audit-scroll[data-management='true'] table { min-inline-size: 38rem; }
  `],
  template: `
    <div lang="en" dir="ltr" style="min-inline-size: 0">
      <p>Use the options below to show the event level or the workspace, outcome, and duration of each request.</p>
      <div class="docs-audit-options">
        <label><input type="checkbox" #level [checked]="showLevel()" (change)="showLevel.set(level.checked)" />Show event level</label>
        <label><input type="checkbox" #management [checked]="managementMode()" (change)="managementMode.set(management.checked)" />Show management details</label>
      </div>
      <div class="docs-audit-scroll" role="region" aria-label="Scrollable audit log" tabindex="0" [attr.data-management]="managementMode()">
        <app-audit-log-table locale="en" [entries]="entries" [showLevel]="showLevel()" [managementMode]="managementMode()" />
      </div>
    </div>
  `,
})
export class AuditLogTableExampleComponent {
  readonly showLevel = signal(false);
  readonly managementMode = signal(false);
  readonly entries: readonly AuditLogEntry[] = [
    {
      id: 3, actorDisplayName: '', action: 'Sync shipment status',
      httpMethod: 'POST', route: '/shipments/sync', occurredAt: '2025-04-09T07:25:00Z',
      level: 'error', workspaceName: 'Shipping operations', statusCode: 503, durationMilliseconds: 1240,
    },
    {
      id: 2, actorDisplayName: 'Narges Ahmadi', action: 'Request shipment cancellation',
      httpMethod: 'PATCH', route: '/shipments/1028', occurredAt: '2025-04-09T07:05:00Z',
      level: 'warning', workshopName: 'Thread and Pattern', statusCode: 409, durationMilliseconds: 180,
    },
    {
      id: 1, actorDisplayName: 'Saman Karimi', action: 'Create order',
      httpMethod: 'POST', route: '/orders', occurredAt: '2025-04-09T06:40:00Z',
      level: 'info', storeName: 'Baft House', statusCode: 201, durationMilliseconds: 240,
    },
  ];
}
