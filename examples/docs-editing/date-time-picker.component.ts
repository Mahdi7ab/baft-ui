import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimePicker} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-time-picker-example',
  standalone: true,
  imports: [BaftDateTimePicker, ReactiveFormsModule],
  template: `
    <div lang="fa" dir="rtl">
      <p>تاریخ شمسی و ساعت تحویل را انتخاب کنید. مدل، تاریخ میلادی و ساعت را بدون منطقهٔ زمانی نگه می‌دارد. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <baft-date-time-picker label="تاریخ و ساعت تحویل" [formControl]="dateTime" />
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
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');
}
