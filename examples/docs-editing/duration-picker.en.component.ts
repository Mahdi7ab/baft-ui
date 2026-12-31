import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftDurationPickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-duration-picker-example', standalone: true, imports: [BaftDurationPickerComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr">
    <baft-duration-picker label="Session duration" locale="en" [formControl]="value"/>
  </div>`})
export default class DurationPickerExampleComponent {
  readonly value = new FormControl<number | null>(1800, {nonNullable: false});
}
