import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PriceInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally in the host application.
@Component({
  selector: 'app-price-input-example-en',
  standalone: true,
  imports: [FormsModule, PriceInputDirective, UiFormFieldComponent, UiInputComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <app-form-field label="Order amount (tomans)" controlId="example-price"
      hint="Enter a nonnegative amount in tomans.">
      <input app-input id="example-price" aria-describedby="example-price-hint"
        dir="ltr" appPriceInput [(ngModel)]="amount" />
    </app-form-field>
    <p role="status">Model value: <code dir="ltr">{{ amount ?? 'null' }}</code></p>
  `,
  styles: `input { box-sizing: border-box; }`,
})
export class PriceInputEnglishExampleComponent {
  amount: number | null = 1250000;
}
