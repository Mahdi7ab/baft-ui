import {Component} from '@angular/core';
import {UiStatCardComponent} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-stat-card-demo',
  standalone: true,
  imports: [UiStatCardComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-stat-card
        title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"
        [value]="readyOrders"
        unit="سفارش"
        description="این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند. سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند."
      />
    </div>
  `,
})
export class StatCardDemo {
  readonly readyOrders = new Intl.NumberFormat('fa-IR').format(24);
}
