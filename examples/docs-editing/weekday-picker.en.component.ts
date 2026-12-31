import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftWeekdayPickerComponent, type BaftWeekday} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-weekday-picker-example', standalone: true, imports: [BaftWeekdayPickerComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr">
    <baft-weekday-picker label="Recurring days" locale="en" [formControl]="value"/>
  </div>`})
export default class WeekdayPickerExampleComponent {
  readonly value = new FormControl<BaftWeekday[]>([1, 3, 5], {nonNullable: true});
}
