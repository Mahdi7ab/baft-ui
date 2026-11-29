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
    .shipment-label, .shipment-row { display: block; margin: 0; padding: var(--ui-space-2) var(--ui-space-3); }
    .progress-slot { min-block-size: .25rem; background: var(--ui-surface-muted); }
    .loading-status { margin: 0; color: var(--ui-text-muted); font-size: 0.875rem; }
  `,
  template: `
    <div lang="fa" dir="rtl" data-example="loading-bar" data-demo="loading-bar" [attr.data-state]="loading() ? 'loading' : 'idle'">
      <button app-button variant="secondary" size="lg" data-action="toggle" (click)="toggle()">
        {{ loading() ? 'پایان تازه‌سازی نمونه' : 'تازه‌سازی فهرست نمونه' }}
      </button>
      <div data-panel>
        <strong class="shipment-label">مرسوله‌های نوبت بعدازظهر</strong>
        <div class="progress-slot">@if (loading()) { <baft-loading-bar [label]="label" /> }</div>
        <p class="shipment-row" [attr.aria-busy]="loading()">سفارش <bdi>۱۰۴۲</bdi> · سه بسته آمادهٔ ارسال</p>
      </div>
      <p class="loading-status" role="status">{{ loading() ? label + '…' : 'فهرست مرسوله‌ها آماده است.' }}</p>
    </div>
  `,
})
export class LoadingBarDemoComponent {
  readonly loading = signal(false);
  readonly label = 'در حال تازه‌سازی فهرست مرسوله‌ها';

  toggle() {
    this.loading.update(value => !value);
  }
}
