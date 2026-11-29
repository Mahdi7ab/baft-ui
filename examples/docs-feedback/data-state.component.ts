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
    <div lang="fa" dir="rtl" data-example="data-state" data-demo="data-state" [attr.data-state]="state()">
      <div #options class="state-options" role="group" aria-label="وضعیت گزارش نمونه">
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
          <ul role="list" aria-label="مرسوله‌های نوبت بعدازظهر">
            <li>سفارش <bdi>۱۰۴۲</bdi> · ۳ بسته، تحویل ۱۴ تا ۱۶</li>
            <li>سفارش <bdi>۱۰۴۳</bdi> · ۱ بسته، در انتظار تأیید نشانی</li>
          </ul>
        } @else {
          <app-data-state [state]="active" [title]="messages[active].title" [description]="messages[active].description"
            [retryable]="active === 'error'" (retry)="retry(options)" />
        }
      </div>
      <p class="report-status" role="status">{{ state() === 'ready' ? 'گزارش نمونه آماده است.' :
        state() === 'loading' ? 'درخواست گزارش نمونه در جریان است.' : '' }}</p>
    </div>
  `,
})
export class DataStateDemoComponent {
  private readonly injector = inject(Injector);
  readonly state = signal<UiDataState>('ready');
  readonly states = [
    {value: 'ready', label: 'آماده'},
    {value: 'loading', label: 'در حال دریافت'},
    {value: 'empty', label: 'بدون نتیجه'},
    {value: 'error', label: 'خطا'},
  ] as const;
  readonly messages = {
    loading: {title: 'در حال دریافت گزارش ارسال', description: 'زمان تحویل و تعداد بسته‌ها از انبار دریافت می‌شود.'},
    empty: {title: 'مرسوله‌ای برای این نوبت ثبت نشده است', description: 'در گزارش اصلی می‌توانید روز یا نوبت دیگری را بررسی کنید.'},
    error: {title: 'گزارش ارسال در دسترس نیست', description: 'ارتباط با انبار قطع شده است. برای دریافت دوباره، تلاش مجدد را انتخاب کنید.'},
  };

  retry(options: HTMLElement) {
    // Simulate a successful retry; move focus because the retry button no longer exists.
    this.state.set('ready');
    afterNextRender(() => options.querySelector<HTMLButtonElement>('[data-action="ready"]')?.focus(), {injector: this.injector});
  }
}
