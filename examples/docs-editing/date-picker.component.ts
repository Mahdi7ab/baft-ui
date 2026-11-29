import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDatePicker} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-picker-example',
  standalone: true,
  imports: [BaftDatePicker, ReactiveFormsModule],
  template: `
    <div lang="fa" dir="rtl">
      <p>تاریخ تحویل را به شمسی انتخاب کنید. مدل، تاریخ کامل را به میلادی نگه می‌دارد. برای پاک‌کردن تاریخ، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <baft-date-picker label="تاریخ تحویل" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          تاریخ کاملی ثبت نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DatePickerExampleComponent {
  readonly date = new FormControl<string | null>('2025-03-21');
}
