import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDateTimePicker, UiSelectDirective, type BaftCalendar, type BaftDatePickerPresentation} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/calendar.css globally.
@Component({
  selector: 'app-date-time-picker-example-en',
  standalone: true,
  imports: [BaftDateTimePicker, ReactiveFormsModule, UiSelectDirective],
  template: `
    <div lang="en" dir="ltr">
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
      <baft-date-time-picker [presentation]="presentation()" locale="en" [clearable]="true" label="Delivery date and time" [calendar]="calendar()" [formControl]="dateTime" />
      <p role="status">
        @if (dateTime.value; as value) {
          Model value: <bdi dir="ltr">{{ value }}</bdi>
        } @else {
          No date and time selected (<code dir="ltr">null</code>).
        }
      </p>
    </div>
  `,
})
export class DateTimePickerEnglishExampleComponent {
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  readonly calendar = signal<BaftCalendar>('jalali');
  readonly dateTime = new FormControl<string | null>('2025-03-21T09:30');

  setCalendar(value: string) {
    if (value === 'jalali' || value === 'gregorian' || value === 'islamic-civil') this.calendar.set(value);
  }
}
