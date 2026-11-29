import {Component} from '@angular/core';
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-status-badge-demo',
  standalone: true,
  imports: [UiStatusBadgeComponent],
  styles: `
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `,
  template: `
    <div lang="fa" dir="rtl" data-example="status-badge">
      <p>وضعیت ارسال سفارش‌های امروز</p>
      <dl>
        @for (order of orders; track order.number) {
          <div>
            <dt>سفارش <bdi>{{ order.number }}</bdi></dt>
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class StatusBadgeDemo {
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [
    {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},
    {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},
    {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},
    {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},
    {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},
  ];
}
