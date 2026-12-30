import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftColorPickerComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({
  selector: 'app-color-picker-example-en', standalone: true,
  imports: [BaftColorPickerComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <baft-color-picker label="Brand color" locale="en" [formControl]="control" />
    <p role="status">Selected color: <bdi dir="ltr">{{control.value}}</bdi></p>
  `,
})
export class ColorPickerEnglishExampleComponent {
  readonly control = new FormControl('#2563EB', {nonNullable: true});
}
