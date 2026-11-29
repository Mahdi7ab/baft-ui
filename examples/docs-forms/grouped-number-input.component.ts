import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally in the host application.
@Component({
  selector: 'app-grouped-number-input-example',
  standalone: true,
  imports: [FormsModule, GroupedNumberInputDirective, UiFormFieldComponent, UiInputComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <app-form-field label="تغییر موجودی" controlId="example-stock-adjustment"
      hint="برای کاهش موجودی، عدد منفی وارد کنید.">
      <input app-input id="example-stock-adjustment" aria-describedby="example-stock-adjustment-hint"
        dir="ltr" appGroupedNumber [(ngModel)]="adjustment" />
    </app-form-field>
    <p role="status">مقدار مدل: <code dir="ltr">{{ adjustment ?? 'null' }}</code></p>
  `,
  styles: `input { box-sizing: border-box; }`,
})
export class GroupedNumberInputExampleComponent {
  adjustment: number | null = -2400;
}
