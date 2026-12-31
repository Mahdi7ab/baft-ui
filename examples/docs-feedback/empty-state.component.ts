import {Component, signal} from '@angular/core';
import {BaftEmptyStateComponent} from '../../angular';

// Load styles/tokens.css and styles/media.css globally.
@Component({
  selector: 'app-docs-empty-state-demo', standalone: true, imports: [BaftEmptyStateComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="empty-state">
      @if (created()) { <p role="status">سفارش ساخته شد</p> }
      @else { <baft-empty-state title="هنوز سفارشی ثبت نشده" description="برای پیگیری ارسال، یک سفارش بسازید." [primary]="primary" (primaryAction)="created.set(true)"/> }
    </div>
  `,
})
export class EmptyStateDemo {
  readonly created = signal(false);
  readonly primary = {label: 'ساخت سفارش'};
}
