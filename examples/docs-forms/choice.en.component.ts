import {Component, signal} from '@angular/core';
import {UiChoiceDirective} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally for app-choice.
// styles/react.css also supplies its accent color in a shared host.
@Component({
  selector: 'app-docs-choice-example-en',
  standalone: true,
  imports: [UiChoiceDirective],
  host: {lang: 'en', dir: 'ltr'},
  template: `
    <label>
      <input #alerts app-choice type="checkbox" [checked]="checked()" (change)="checked.set(alerts.checked)" />
      Receive order notifications
    </label>
    <p role="status">{{ checked() ? 'Order notifications are on.' : 'Order notifications are off.' }}</p>
  `,
})
export class ChoiceEnglishExampleComponent {
  readonly checked = signal(false);
}
