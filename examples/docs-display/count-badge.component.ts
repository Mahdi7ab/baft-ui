import {Component} from '@angular/core';
import {BaftCountBadgeComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-count-badge-demo',
  standalone: true,
  imports: [BaftCountBadgeComponent],
  styles: `
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `,
  template: `
    <div lang="fa" dir="rtl" data-example="count-badge">
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>
      <dl>
        @for (item of counts; track item.label) {
          <div>
            <dt>{{ item.label }}</dt>
            <dd>
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />
              {{ item.empty }}
            </dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class CountBadgeDemo {
  readonly counts = [
    {label: 'سفارش‌های آمادهٔ ارسال', count: 12},
    {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},
    {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},
    {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},
  ];
}
