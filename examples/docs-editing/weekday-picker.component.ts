import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftWeekdayPickerComponent, type BaftWeekday} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-weekday-picker-example', standalone: true, imports: [BaftWeekdayPickerComponent, ReactiveFormsModule],
  template: `<div lang="fa" dir="rtl">
    <baft-weekday-picker label="روزهای تکرار" locale="fa" [formControl]="value"/>
  </div>`})
export default class WeekdayPickerExampleComponent {
  readonly value = new FormControl<BaftWeekday[]>([1, 3, 5], {nonNullable: true});
}
