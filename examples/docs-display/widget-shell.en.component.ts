import {Component, computed, signal} from '@angular/core';
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';

const number = new Intl.NumberFormat('en-US');

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-widget-shell-demo',
  standalone: true,
  imports: [UiButtonComponent, UiWidgetShellComponent],
  template: `
    <div lang="en" dir="ltr" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-widget-shell
        title="Afternoon pickup readiness at the central Tehran warehouse"
        subtitle="This sample report shows which parcels are ready and which still need checking before the courier arrives."
      >
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">Refresh sample report</button>
        <p style="margin: 0">3 parcels are ready for pickup and 2 still need their destination labels checked.</p>
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">
          Local refreshes: {{ readCount() }}
        </p>
      </app-widget-shell>
    </div>
  `,
})
export class WidgetShellDemo {
  private readonly reads = signal(0);
  readonly readCount = computed(() => number.format(this.reads()));

  readReport() {
    this.reads.update(count => count + 1);
  }
}
