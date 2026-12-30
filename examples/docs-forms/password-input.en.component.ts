import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-input-demo', standalone: true, imports: [BaftPasswordInputComponent, ReactiveFormsModule],
  host: {lang: 'en', dir: 'ltr'}, template: `
    <baft-password-input fieldId="demo-password" label="Password" hint="Use the button to show or hide your password." locale="en"
      autoComplete="new-password" [formControl]="control" />`})
export class PasswordInputDemoComponent {
  readonly control = new FormControl('', {nonNullable: true});
}
