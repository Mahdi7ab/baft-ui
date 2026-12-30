import {Component} from '@angular/core';
import {BaftCodeBlockComponent} from '../../angular';

// Load styles/tokens.css and styles/code-block.css globally.
@Component({selector: 'app-docs-code-block-demo', standalone: true, imports: [BaftCodeBlockComponent],
  template: `
    <div lang="en" dir="ltr" data-example="code-block">
      <baft-code-block label="Sample response" language="TypeScript" locale="en" [code]="code"/>
    </div>`,
})
export class CodeBlockDemo {
  readonly code = "const shipment = {\n  id: 1042,\n  status: \"ready\"\n};";
}
