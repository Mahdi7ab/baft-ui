import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPinInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({
  selector: 'app-pin-input-example-en', standalone: true,
  imports: [BaftPinInputComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <baft-pin-input label="Verification code" locale="en" [formControl]="control" />
    <p role="status">Digits entered: {{control.value.length}}</p>
  `,
})
export class PinInputEnglishExampleComponent {
  readonly control = new FormControl('12', {nonNullable: true});
}
