import {Component} from '@angular/core';
import {BaftCopyFieldComponent} from '../../angular';

// Load styles/tokens.css and styles/copy-field.css globally.
@Component({
  selector: 'app-docs-copy-field-demo', standalone: true, imports: [BaftCopyFieldComponent],
  template: `<div lang="en" dir="ltr" data-example="copy-field">
    <baft-copy-field label="Order ID" value="ORD-1042" locale="en"/>
  </div>`,
})
export class CopyFieldDemo {}
