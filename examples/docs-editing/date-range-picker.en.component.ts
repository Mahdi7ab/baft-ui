import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateRangePicker, UiButtonComponent, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation, type BaftDateRange} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-range-picker-example-en',
  standalone: true,
  imports: [BaftDateRangePicker, ReactiveFormsModule, UiButtonComponent, UiSelectDirective],
  styles: `.range-example-actions { display: flex; flex-wrap: wrap; gap: var(--ui-space-2); margin-block-end: var(--ui-space-3); }`,
  template: `
    <div lang="en" dir="ltr">
      <p>Open the start or end calendar. Use the arrow keys to move between days and Enter to select a day. The model updates once both dates are complete.</p>
      <div class="ref-docs-calendar-setting">
        <label>Display calendar
          <select app-select #display [value]="calendar()" (change)="setCalendar(display.value)">
            <option value="jalali">Solar Hijri</option>
            <option value="gregorian">Gregorian</option>
            <option value="islamic-civil">Islamic (civil)</option>
          </select>
        </label>
        <label>Calendar presentation
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">Responsive</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <div class="range-example-actions">
        <button app-button type="button" variant="secondary" size="lg" (click)="loadInvalidRange()">Load invalid example</button>
        <button app-button type="button" variant="secondary" size="lg" (click)="range.reset()">Reset range</button>
      </div>
      <baft-date-range-picker locale="en" label="Report date range" firstControlId="report-range-start" showCalendar clearable [formControl]="range"
        [calendar]="calendar()" [presentation]="presentation()"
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
  readonly calendar = signal<BaftCalendar>('jalali');
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setCalendar(value: string) {
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);
  }

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  loadInvalidRange() {
    this.range.setValue({from: '2025-03-25', to: '2025-03-21'});
  }
}
