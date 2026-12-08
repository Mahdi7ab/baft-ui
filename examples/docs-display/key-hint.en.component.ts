import {Component} from '@angular/core';
import {BaftKeyHintComponent} from '../../angular';

// Load styles/tokens.css and styles/indicators.css globally in the host application.
@Component({
  selector: 'app-docs-key-hint-demo',
  standalone: true,
  imports: [BaftKeyHintComponent],
  template: `
    <div lang="en" dir="ltr" data-example="key-hint">
      <p>These shortcuts are for working with orders. Pressing them in this example does not run a command.</p>
      <ul style="display: grid; gap: var(--ui-space-2); padding-inline-start: var(--ui-space-6)">
        @for (shortcut of shortcuts; track shortcut.label) {
          <li><baft-key-hint [label]="shortcut.label" [keys]="shortcut.keys" /></li>
        }
      </ul>
    </div>
  `,
})
export class KeyHintDemoComponent {
  readonly shortcuts = [
    {label: 'Save order draft', keys: ['Ctrl', 'S']},
    {label: 'Search archived orders and shipments', keys: ['Ctrl', 'Shift', 'F']},
    {label: 'Close the search window', keys: ['Esc']},
  ];
}
