import {Component, signal} from '@angular/core';
import {BaftLoadingBar, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/shell.css globally in the host application.
@Component({
  selector: 'app-docs-loading-bar-demo',
  standalone: true,
  imports: [BaftLoadingBar, UiButtonComponent],
  styles: `
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    fieldset[data-panel] {
      display: grid; gap: var(--ui-space-3); padding: var(--ui-space-4); margin-inline: 0;
    }
    fieldset[data-panel] legend { padding-inline: var(--ui-space-2); }
    fieldset[data-panel] button { justify-self: start; max-inline-size: 100%; }
    .shipment-label, .shipment-row { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }
    .progress-slot { min-block-size: .25rem; background: var(--ui-surface-muted); }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'Finish sample refresh' : 'Refresh sample list' }}
      </button>
      <div data-panel>
        <strong class="shipment-label">Afternoon shipments</strong>
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>
        <p class="shipment-row" [attr.aria-busy]="loading()">Order <bdi>1042</bdi> · three packages ready to ship</p>
      </div>
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'The shipment list is ready.' }}</p>
      <fieldset data-panel>
        <legend>Register three shipments and track progress</legend>
        <button type="button" app-button variant="secondary" data-action="advance" (click)="advance()">
          {{ completed() === null ? 'Start registering shipments' : completed() === total ? 'Restart registration' : 'Register one shipment' }}
        </button>
        <div class="progress-slot">@if (completed() !== null) {
          <baft-loading-bar label="Shipment registration progress" [value]="completed()" [max]="total" />
        }</div>
        <p class="loading-status" role="status">@if (completed() === null) {Registration has not started yet.} @else {
          {{ completed()?.toLocaleString('en') }} of {{ total.toLocaleString('en') }} shipments registered.
        }</p>
      </fieldset>
    </div>
  `,
})
export class LoadingBarDemoComponent {
  readonly loading = signal(false);
  readonly label = 'Refreshing shipments';

  readonly completed = signal<number | null>(null);
  readonly total = 3;

  advance() {
    this.completed.update(count => count === null || count === this.total ? 0 : count + 1);
  }

  toggle() {
    this.loading.update(value => !value);
  }
}
