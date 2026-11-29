import {Component, signal} from '@angular/core';
import {UiButtonComponent, UiChoiceDirective} from '../angular';

@Component({
  selector: 'app-order-alerts',
  standalone: true,
  imports: [UiButtonComponent, UiChoiceDirective],
  template: `
    <form (submit)="save($event, alerts.checked)">
      <label>
        <input #alerts app-choice type="checkbox" name="orderAlerts" />
        دریافت اعلان تغییر وضعیت سفارش
      </label>
      <button app-button type="submit">ثبت انتخاب</button>
      <p role="status">{{ confirmation() }}</p>
    </form>
  `,
  styles: `
    form { display: grid; justify-items: start; gap: var(--ui-space-3); }
    label { display: flex; align-items: center; gap: var(--ui-space-2); }
    p { margin: 0; }
  `,
})
export class OrderAlertsComponent {
  readonly confirmation = signal('');

  save(event: Event, checked: boolean) {
    event.preventDefault();
    this.confirmation.set(checked ? 'اعلان‌ها روشن‌اند.' : 'اعلان‌ها خاموش‌اند.');
  }
}
