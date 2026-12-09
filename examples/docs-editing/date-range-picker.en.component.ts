import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePicker, type BaftDateRange} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-range-picker-example-en',
  standalone: true,
  imports: [BaftDateRangePicker, ReactiveFormsModule],
  template: `
    <div lang="en" dir="ltr">
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>
      <baft-date-range-picker locale="en" label="Report date range" [formControl]="range" />
      <p role="status">
        @if (range.value; as value) {
          Model value: From <bdi dir="ltr">{{ value.from }}</bdi> to <bdi dir="ltr">{{ value.to }}</bdi>
        } @else {
          No complete range selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DateRangePickerEnglishExampleComponent {
  readonly range = new FormControl<BaftDateRange | null>({from: '2025-03-21', to: '2025-03-25'});
}
