import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimePicker} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-time-picker-example',
  standalone: true,
  imports: [BaftTimePicker, ReactiveFormsModule],
  template: `
    <div lang="fa" dir="rtl">
      <p>ساعت و دقیقهٔ تحویل را در قالب ۲۴ ساعته انتخاب کنید. برای پاک‌کردن، گزینهٔ خالی یکی از فهرست‌ها را انتخاب کنید.</p>
      <baft-time-picker label="ساعت تحویل" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          مقدار مدل: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          ساعتی انتخاب نشده است (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class TimePickerExampleComponent {
  readonly time = new FormControl<string | null>('09:30');
}
