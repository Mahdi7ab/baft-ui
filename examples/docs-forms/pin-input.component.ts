import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPinInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({
  selector: 'app-pin-input-example', standalone: true,
  imports: [BaftPinInputComponent, ReactiveFormsModule],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <baft-pin-input label="کد تأیید" locale="fa" [formControl]="control" />
    <p role="status">تعداد رقم‌های واردشده: {{control.value.length}}</p>
  `,
})
export class PinInputExampleComponent {
  readonly control = new FormControl('12', {nonNullable: true});
}
