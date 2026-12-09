import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-date-time-picker-example',
  standalone: true,
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],
  template: `
    <div lang="fa" dir="rtl">
      <div class="ref-docs-calendar-setting">
        <label>تقویم نمایشی
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">هجری شمسی</option>
            <option value="gregorian">میلادی</option>
            <option value="islamic-civil">هجری قمری (محاسباتی)</option>
          </select>
        </label>
        <label>نحوهٔ باز شدن
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <baft-date-time-picker [presentation]="presentation()" [clearable]="true" label="تاریخ و ساعت تحویل" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ و ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DateTimePickerExampleComponent {
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  readonly calendar = signal<BaftCalendar>('jalali');
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');

  setCalendar(value: string) {
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);
  }
}
