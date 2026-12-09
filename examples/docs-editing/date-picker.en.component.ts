import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDatePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-date-picker-example-en',
  standalone: true,
  imports: [BaftDatePicker, ReactiveFormsModule, UiSelectDirective],
  template: `
    <div lang="en" dir="ltr">
      <p>Choose a delivery date. Switching the display calendar keeps the selected Gregorian date.</p>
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
            <option value="responsive">Responsive (modal on narrow screens)</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <baft-date-picker [presentation]="presentation()" label="Delivery date" locale="en" clearable [calendar]="calendar()" [formControl]="date" />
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  readonly calendar = signal<BaftCalendar>('jalali');

  setCalendar(value: string) {
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);
  }

  readonly date = new FormControl<string | null>('2025-03-21');
}
