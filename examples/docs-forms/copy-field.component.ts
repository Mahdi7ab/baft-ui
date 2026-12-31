import {Component} from '@angular/core';
import {BaftCopyFieldComponent} from '../../angular';

// Load styles/tokens.css and styles/copy-field.css globally.
@Component({
  selector: 'app-docs-copy-field-demo', standalone: true, imports: [BaftCopyFieldComponent],
  template: `<div lang="fa" dir="rtl" data-example="copy-field">
    <baft-copy-field label="شناسهٔ سفارش" value="ORD-1042" locale="fa"/>
  </div>`,
})
export class CopyFieldDemo {}
