import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimeRangePicker, type BaftTimeRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-time-range-picker-example-en', standalone: true,
  imports: [BaftTimeRangePicker, ReactiveFormsModule],
  template: `
    <div lang="en" dir="ltr">
      <baft-time-range-picker locale="en" label="Working hours" clearable
        min="08:00" max="20:00" [formControl]="range" />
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
export class TimeRangePickerExampleEnglishComponent {
  readonly range = new FormControl<BaftTimeRange | null>({from: '09:00',to: '17:00'});
}
