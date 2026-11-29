import {Component, computed, signal} from '@angular/core';
import {UiActionCardComponent} from '../../angular';

const number = new Intl.NumberFormat('fa-IR');

// Load styles/tokens.css globally in the host application. This example uses no icon font.
@Component({
  selector: 'app-docs-action-card-demo',
  standalone: true,
  imports: [UiActionCardComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="action-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-action-card
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."
        icon=""
        (activated)="activate()"
      />
      <p role="status" style="margin: var(--ui-space-3) 0 0; color: var(--ui-text-muted)">{{ status() }}</p>
    </div>
  `,
})
export class ActionCardDemo {
  private readonly checks = signal(0);
  readonly status = computed(() => this.checks() === 0 ? 'هنوز بررسی انجام نشده است.' :
    `هر سه بسته آماده‌اند. تعداد بررسی‌ها: ${number.format(this.checks())}`);

  activate() {
    this.checks.update(count => count + 1);
  }
}
