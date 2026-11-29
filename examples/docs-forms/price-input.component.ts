import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {PriceInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally in the host application.
@Component({
  selector: 'app-price-input-example',
  standalone: true,
  imports: [FormsModule, PriceInputDirective, UiFormFieldComponent, UiInputComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <app-form-field label="مبلغ سفارش" controlId="example-price"
      hint="مبلغ را به تومان و بدون علامت منفی وارد کنید.">
      <input app-input id="example-price" aria-describedby="example-price-hint"
        dir="ltr" appPriceInput [(ngModel)]="amount" />
    </app-form-field>
    <p role="status">مقدار مدل: <code dir="ltr">{{ amount ?? 'null' }}</code></p>
  `,
  styles: `input { box-sizing: border-box; }`,
})
export class PriceInputExampleComponent {
  amount: number | null = 1250000;
}
