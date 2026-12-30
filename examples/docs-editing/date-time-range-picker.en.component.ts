import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimeRangePicker, type BaftDateTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-date-time-range-picker-example-en', standalone: true,
  imports: [BaftDateTimeRangePicker, ReactiveFormsModule],
  template: `
    <div lang="en" dir="ltr">
      <baft-date-time-range-picker locale="en" label="Booking window" calendar="gregorian" clearable
        min="2025-03-20" max="2025-03-26" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          <bdi dir="ltr">{{ value.from }}</bdi> – <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          <code dir="ltr">null</code>
        }
      </p>
    </div>
  `,
})
export class DateTimeRangePickerExampleEnglishComponent {
  readonly range = new FormControl<BaftDateTimeRange | null>({from: '2025-03-21T09:00',to: '2025-03-21T17:00'});
}
