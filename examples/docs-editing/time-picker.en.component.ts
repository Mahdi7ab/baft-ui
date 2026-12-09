import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimePicker} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-time-picker-example-en',
  standalone: true,
  imports: [BaftTimePicker, ReactiveFormsModule],
  template: `
    <div lang="en" dir="ltr">
      <p>Choose the delivery hour and minute in 24-hour format. To clear the time, select the blank option in either list.</p>
      <baft-time-picker locale="en" label="Delivery time" [formControl]="time" />
      <p role="status">
        @if (time.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class TimePickerEnglishExampleComponent {
  readonly time = new FormControl<string | null>('09:30');
}
