import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally in the host application.
@Component({
  selector: 'app-masked-input-example-en',
  standalone: true,
  imports: [FormsModule, BaftInputMaskDirective, UiFormFieldComponent, UiInputComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <app-form-field label="Mobile number" controlId="example-mobile"
      hint="Start with zero and enter up to 11 digits.">
      <input app-input id="example-mobile" aria-describedby="example-mobile-hint"
        type="text" dir="ltr" baftInputMask="mobile" [(ngModel)]="mobile" />
    </app-form-field>
    <p role="status">Model value: <code dir="ltr">"{{ mobile }}"</code></p>
  `,
  styles: `input { box-sizing: border-box; } code { overflow-wrap: anywhere; }`,
})
export class MaskedInputEnglishExampleComponent {
  mobile = '09120000000';
}
