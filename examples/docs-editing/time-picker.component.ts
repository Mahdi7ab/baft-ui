import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-time-picker-example',
  standalone: true,
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],
  template: `
    <div lang="fa" dir="rtl">
      <p>ساعت و دقیقه را انتخاب کنید و تأیید را بزنید.</p>
      <div class="ref-docs-calendar-setting">
        <label>نحوهٔ باز شدن
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">واکنش‌گرا</option>
            <option value="dropdown">بازشو کنار فیلد</option>
            <option value="modal">مودال</option>
            <option value="inline">داخل صفحه</option>
          </select>
        </label>
      </div>
      <baft-time-picker clearable [presentation]="presentation()" label="ساعت تحویل" [formControl]="time" />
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  readonly time = new FormControl<string | null>('09:30');
}
