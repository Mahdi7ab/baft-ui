import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftSwitchComponent} from '../../angular';

// Load styles/tokens.css and styles/controls-extra.css globally.
@Component({selector: 'app-docs-switch-demo', standalone: true, imports: [BaftSwitchComponent, ReactiveFormsModule],
  template: `<div lang="en" dir="ltr" data-example="switch">
    <baft-switch label="Status notifications" [formControl]="control"/>

  </div>`})
export class SwitchDemo { readonly control = new FormControl(false, {nonNullable: true}); }
