import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftAvailabilityPickerComponent, type BaftAvailabilitySlot} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-availability-picker-example', standalone: true,
  imports: [BaftAvailabilityPickerComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr">
    <baft-availability-picker label="Available appointments" locale="en" timeZoneLabel="Tehran" name="appointment"
      [slots]="slots" [formControl]="control" />
  </div>`})
export default class AvailabilityPickerExampleComponent {
  readonly control = new FormControl<string | null>(null);
  readonly slots: BaftAvailabilitySlot[] = [
    {id: 'morning', date: '2026-04-06', time: '09:00'},
    {id: 'noon', date: '2026-04-06', time: '11:30', disabled: true},
    {id: 'next', date: '2026-04-07', time: '14:00'},
  ];
}
