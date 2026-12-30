import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-input-demo', standalone: true, imports: [BaftPasswordInputComponent, ReactiveFormsModule],
  host: {lang: 'fa', dir: 'rtl'}, template: `
    <baft-password-input fieldId="demo-password" label="رمز عبور" hint="برای نمایش یا پنهان کردن رمز از دکمه استفاده کنید." locale="fa"
      autoComplete="new-password" [formControl]="control" />`})
export class PasswordInputDemoComponent {
  readonly control = new FormControl('', {nonNullable: true});
}
