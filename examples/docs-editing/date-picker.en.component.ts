import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDatePicker} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-picker-example-en',
  standalone: true,
  imports: [BaftDatePicker, ReactiveFormsModule],
  template: `
    <div lang="en" dir="ltr">
      <p>Choose a delivery date in the Solar Hijri calendar. The model stores the complete date in Gregorian format. To clear it, select the blank option in any list.</p>
      <baft-date-picker label="Delivery date" [formControl]="date" />
      <p role="status">
        @if (date.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No complete date selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DatePickerEnglishExampleComponent {
  readonly date = new FormControl<string | null>('2025-03-21');
}
