import {Component, signal} from '@angular/core';
import {UiSelectDirective} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally for app-select.
// In a shared host, styles/react.css styles the React examples, not app-select.
@Component({
  selector: 'app-docs-select-example-en',
  standalone: true,
  imports: [UiSelectDirective],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <label>
      Shipping method
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">
        <option value="normal">Standard shipping</option>
        <option value="express">Express shipping</option>
      </select>
    </label>
    <p role="status">Selected method: {{ method() === 'express' ? 'Express shipping' : 'Standard shipping' }}</p>
  `,
})
export class SelectEnglishExampleComponent {
  readonly method = signal('normal');
}
