import {Component, signal} from '@angular/core';
import {UiSelectDirective} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally for app-select.
// In a shared host, styles/react.css styles the React examples, not app-select.
@Component({
  selector: 'app-docs-select-example',
  standalone: true,
  imports: [UiSelectDirective],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <label>
      روش ارسال
      <select #shipping app-select [value]="method()" (change)="method.set(shipping.value)">
        <option value="normal">ارسال عادی</option>
        <option value="express">ارسال سریع</option>
      </select>
    </label>
    <p role="status">روش انتخاب‌شده: {{ method() === 'express' ? 'ارسال سریع' : 'ارسال عادی' }}</p>
  `,
})
export class SelectExampleComponent {
  readonly method = signal('normal');
}
