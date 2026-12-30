import {Component} from '@angular/core';
import {BaftCopyButtonComponent} from '../../angular';

// Load styles/tokens.css and styles/compact-components.css globally.
@Component({selector: 'app-docs-copy-button-demo', standalone: true, imports: [BaftCopyButtonComponent], template: `
  <div lang="en" dir="ltr" data-example="copy-button">
    <baft-copy-button label="Copy ID" locale="en" text="ORD-1042"/>
  </div>`})
export class CopyButtonDemo {}
