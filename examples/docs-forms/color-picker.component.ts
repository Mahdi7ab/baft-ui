import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftColorPickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({
  selector: 'app-color-picker-example', standalone: true,
  imports: [BaftColorPickerComponent, ReactiveFormsModule],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <baft-color-picker label="رنگ برند" locale="fa" [formControl]="control" />
    <p role="status">رنگ انتخاب‌شده: <bdi dir="ltr">{{control.value}}</bdi></p>
  `,
})
export class ColorPickerExampleComponent {
  readonly control = new FormControl('#2563EB', {nonNullable: true});
}
