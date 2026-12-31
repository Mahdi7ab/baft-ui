import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftPasswordInputComponent, BaftPasswordRequirementsComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-password-requirements-example', standalone: true,
  imports: [BaftPasswordInputComponent, BaftPasswordRequirementsComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr">
    <baft-password-input fieldId="example-password" label="Password" locale="en" autoComplete="new-password"
      describedBy="example-password-policy" [formControl]="control" (valueChange)="password = $event" />
    <baft-password-requirements [value]="password" [policy]="policy" descriptionId="example-password-policy" locale="en" />
  </div>`})
export default class PasswordRequirementsExampleComponent {
  readonly control = new FormControl('', {nonNullable: true});
  readonly policy = {minLength: 10, requireNumber: true};
  password = '';
}
