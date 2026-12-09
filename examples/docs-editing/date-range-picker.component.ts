import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePicker, UiButtonComponent, type BaftDateRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-range-picker-example',
  standalone: true,
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent],
  styles: `.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }`,
  template: `
    <div lang="fa" dir="rtl">
      <p>تاریخ آغاز و پایان گزارش را به شمسی انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند. برای پاک‌کردن بازه، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>
      </div>
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" [formControl]="range"
        [error]="range.hasError('dateRange') ? 'هر دو تاریخ باید معتبر باشند و تاریخ آغاز نباید بعد از تاریخ پایان باشد.' : undefined" />
      <p role="status">
        @if (range.hasError('dateRange')) {
          بازهٔ نامعتبری بارگذاری شد.
        } @else if (range.value; as value) {
          مقدار مدل: آغاز <bdi dir="ltr">{{ value.from }}</bdi>؛ پایان <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          بازهٔ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DateRangePickerExampleComponent {
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});

  loadInvalidRange() {
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});
  }
}
