import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {BaftTagInputComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-tag-input-demo', standalone: true, imports: [BaftTagInputComponent, ReactiveFormsModule],
  template: `<div lang="fa" dir="rtl" data-example="tag-input">
    <baft-tag-input label="کلیدواژه‌ها" locale="fa" [formControl]="control"/>
  </div>`})
export class TagInputDemo {
  readonly control = new FormControl(['ارسال'], {nonNullable: true});
}
