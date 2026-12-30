import {Component} from '@angular/core';
import {BaftCodeBlockComponent} from '../../angular';

// Load styles/tokens.css and styles/code-block.css globally.
@Component({selector: 'app-docs-code-block-demo', standalone: true, imports: [BaftCodeBlockComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="code-block">
      <baft-code-block label="نمونهٔ پاسخ" language="TypeScript" locale="fa" [code]="code"/>
    </div>`,
})
export class CodeBlockDemo {
  readonly code = "const shipment = {\n  id: 1042,\n  status: \"ready\"\n};";
}
