import {Component, computed, signal} from '@angular/core';
import {UiButtonComponent, UiWidgetShellComponent} from '../../angular';

const number = new Intl.NumberFormat('fa-IR');

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-widget-shell-demo',
  standalone: true,
  imports: [UiButtonComponent, UiWidgetShellComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="widget-shell" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-widget-shell
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."
      >
        <button widget-actions app-button variant="secondary" size="lg" (click)="readReport()">بازخوانی گزارش نمونه</button>
        <p style="margin: 0">۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>
        <p widget-footer role="status" style="margin: 0; color: var(--ui-text-muted); font-size: 0.875rem">
          تعداد بازخوانی‌های محلی: {{ readCount() }}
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
