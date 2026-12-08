import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally in the host application.
@Component({
  selector: 'app-grouped-number-input-example-en',
  standalone: true,
  imports: [FormsModule, GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <app-form-field label="Stock adjustment" controlId="example-stock-adjustment"
      hint="Enter a negative number to reduce stock.">
      <input app-input id="example-stock-adjustment" aria-describedby="example-stock-adjustment-hint"
        dir="ltr" appGroupedNumber [(ngModel)]="adjustment" />
    </app-form-field>
    <p role="status">Model value: <code dir="ltr">{{ adjustment ?? 'null' }}</code></p>
  `,
  styles: `input { box-sizing: border-box; }`,
})
export class GroupedNumberInputEnglishExampleComponent {
  adjustment: number | null = -2400;
}
