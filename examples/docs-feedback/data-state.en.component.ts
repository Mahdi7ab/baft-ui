import {afterNextRender, Component, inject, Injector, signal, ViewEncapsulation} from '@angular/core';
import {UiButtonComponent, UiDataStateComponent, type UiDataState} from '../../angular';

// Load styles/tokens.css globally in the host application. This example does not need an icon font.
@Component({
  selector: 'app-docs-data-state-demo',
  standalone: true,
  imports: [UiButtonComponent, UiDataStateComponent],
  encapsulation: ViewEncapsulation.None,
  styles: `
    [data-demo="data-state"] .state-options { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); }
    [data-demo="data-state"] [data-panel] { min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere; }
    [data-demo="data-state"] ul {
      list-style: none; margin: 0; padding: 0;
    }
    [data-demo="data-state"] li { padding-block: var(--ui-space-2); text-wrap: pretty; }
    [data-demo="data-state"] li + li { border-block-start: 1px solid var(--ui-border); }
    /* The public component's icon is decorative; keep this standalone example text-only. */
    [data-demo="data-state"] app-data-state .material-icons { display: none; }
    [data-demo="data-state"] .report-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">
      <div #options class="state-options" role="group" aria-label="Sample report state">
        @for (option of states; track option.value) {
          <button app-button size="lg" [variant]="state() === option.value ? 'primary' : 'secondary'"
            [attr.aria-pressed]="state() === option.value" [attr.data-action]="option.value" (click)="state.set(option.value)">
            {{ option.label }}
          </button>
        }
      </div>
      <div data-panel>
        @let active = state();
        @if (active === 'ready') {
          <ul role="list" aria-label="Afternoon shipments">
            <li>Order <bdi>1042</bdi> · 3 packages, delivery 14:00–16:00</li>
            <li>Order <bdi>1043</bdi> · 1 package, awaiting address confirmation</li>
          </ul>
        } @else {
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description" />
          @if (active === 'error') {
            <button app-button variant="secondary" (click)="retry(options)">Retry</button>
          }
        }
      </div>
      <p class="report-status" role="status">{{ state() === 'ready' ? 'The sample report is ready.' :
        state() === 'loading' ? 'The sample report is loading.' : '' }}</p>
    </div>
  `,
})
export class DataStateDemoComponent {
  private readonly injector = inject(Injector);
  readonly state = signal<UiDataState>('ready');
  readonly states = [
    {value: 'ready', label: 'Ready'},
    {value: 'loading', label: 'Loading'},
    {value: 'empty', label: 'No results'},
    {value: 'error', label: 'Error'},
  ] as const;
  readonly messages = {
    loading: {title: 'Loading shipment report', description: 'Getting delivery times and package counts from the warehouse.'},
    empty: {title: 'No shipments are scheduled for this shift', description: 'Check another day or shift in the full report.'},
    error: {title: 'Shipment report unavailable', description: 'The warehouse connection was lost. Select Retry to load the report again.'},
  };

  retry(options: HTMLElement) {
    // Simulate a successful retry; move focus because the retry button no longer exists.
    this.state.set('ready');
    afterNextRender(() => options.querySelector<HTMLButtonElement>('[data-action="ready"]')?.focus(), {injector: this.injector});
  }
}
