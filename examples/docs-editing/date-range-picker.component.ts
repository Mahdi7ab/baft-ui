import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePicker, UiButtonComponent, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation, type BaftDateRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-range-picker-example',
  standalone: true,
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent, UiSelectDirective],
  styles: `.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }`,
  template: `
    <div lang="fa" dir="rtl">
      <p>تقویم آغاز یا پایان گزارش را باز کنید. با کلیدهای جهت‌نما بین روزها جابه‌جا شوید و با Enter روز را انتخاب کنید. تا هر دو تاریخ کامل نشوند، مدل تغییر نمی‌کند.</p>
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
        <label>نحوهٔ باز شدن تقویم
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">بارگذاری نمونهٔ نامعتبر</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">بازنشانی بازه</button>
      </div>
      <baft-date-range-picker label="بازهٔ تاریخ گزارش" firstControlId="report-range-start" showCalendar clearable [formControl]="range"
        [calendar]="calendar()" [presentation]="presentation()"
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
  readonly calendar = signal<BaftCalendar>('jalali');
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setCalendar(value: string) {
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);
  }

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  loadInvalidRange() {
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});
  }
}
