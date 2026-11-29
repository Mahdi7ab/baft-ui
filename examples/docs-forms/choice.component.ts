import {Component, signal} from '@angular/core';
import {UiChoiceDirective} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally for app-choice.
// styles/react.css also supplies its accent color in a shared host.
@Component({
  selector: 'app-docs-choice-example',
  standalone: true,
  imports: [UiChoiceDirective],
  host: {lang: 'fa', dir: 'rtl'},
  template: `
    <label>
      <input #alerts app-choice type="checkbox" [checked]="checked()" (change)="checked.set(alerts.checked)" />
      دریافت اعلان سفارش
    </label>
    <p role="status">{{ checked() ? 'اعلان سفارش روشن است.' : 'اعلان سفارش خاموش است.' }}</p>
  `,
})
export class ChoiceExampleComponent {
  readonly checked = signal(false);
}
