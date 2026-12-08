import {Component, signal} from '@angular/core';
import {BaftBusyIndicatorComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/feedback.css globally in the host application.
@Component({
  selector: 'app-docs-busy-indicator-demo',
  standalone: true,
  imports: [BaftBusyIndicatorComponent, UiButtonComponent],
  styles: `
    [data-panel] {
      min-inline-size: 0; margin-block: var(--ui-space-3); overflow-wrap: anywhere;
      border: 1px solid var(--ui-border-strong); border-radius: var(--ui-radius-md);
      background: var(--ui-surface);
    }
    .shipment-actions { padding: var(--ui-space-3) var(--ui-space-4); }
    .shipment-actions p { margin: 0 0 var(--ui-space-2); }
    .review-result { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="busy-indicator" data-demo="busy-indicator" [attr.data-state]="busy() ? 'busy' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle($event)">
        {{ busy() ? 'Finish sample processing' : 'Start sample processing' }}
      </button>
      <div data-panel>
        <baft-busy-indicator [busy]="busy()" label="Preparing labels…">
          <div class="shipment-actions">
            <p>Packages for order <bdi>1042</bdi></p>
            <button app-button variant="secondary" size="lg" data-action="check" (click)="checked.set(true)">
              Check packages
            </button>
          </div>
        </baft-busy-indicator>
      </div>
      <p class="review-result" role="status">
        {{ checked() ? 'All three packages are ready for courier pickup.' : 'This check only runs on the sample order.' }}
      </p>
    </div>
  `,
})
export class BusyIndicatorDemoComponent {
  readonly busy = signal(false);
  readonly checked = signal(false);

  toggle(event: MouseEvent) {
    // Keep focus outside the region before it becomes inert.
    if (event.currentTarget instanceof HTMLButtonElement) event.currentTarget.focus();
    this.busy.update(value => !value);
  }
}
