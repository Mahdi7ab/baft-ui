import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTimePicker, UiSelectDirective, type BaftDatePickerPresentation} from '../../angular';

// Load styles/tokens.css and styles/calendar.css globally in the host application.
@Component({
  selector: 'app-time-picker-example-en',
  standalone: true,
  imports: [BaftTimePicker, ReactiveFormsModule, UiSelectDirective],
  template: `
    <div lang="en" dir="ltr">
      <p>Choose the hour and minute, then select Apply.</p>
      <div class="ref-docs-calendar-setting">
        <label>Calendar presentation
          <select app-select #mode [value]="presentation()" (change)="setPresentation(mode.value)">
            <option value="responsive">Responsive</option>
            <option value="dropdown">Dropdown</option>
            <option value="modal">Modal</option>
            <option value="inline">Inline</option>
          </select>
        </label>
      </div>
      <baft-time-picker clearable [presentation]="presentation()" locale="en" label="Delivery time" [formControl]="time" />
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
  readonly presentation = signal<BaftDatePickerPresentation>('responsive');

  setPresentation(value: string) {
    if (value === 'responsive' || value === 'dropdown' || value === 'modal' || value === 'inline') this.presentation.set(value);
  }

  readonly time = new FormControl<string | null>('09:30');
}
