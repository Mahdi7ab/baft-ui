import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePicker, UiButtonComponent, type BaftDateRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-range-picker-example-en',
  standalone: true,
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent],
  styles: `.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }`,
  template: `
    <div lang="en" dir="ltr">
      <p>Choose a report start and end date in the Solar Hijri calendar. The model updates once both dates are complete. To clear the range, select the blank option in any list.</p>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>
      </div>
      <baft-date-range-picker locale="en" label="Report date range" [formControl]="range"
        [error]="range.hasError('dateRange') ? 'Enter two valid dates. The start date must be on or before the end date.' : undefined" />
      <p role="status">
        @if (range.hasError('dateRange')) {
          An invalid range was loaded.
        } @else if (range.value; as value) {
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

  loadInvalidRange() {
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});
  }
}
