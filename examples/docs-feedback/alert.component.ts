import {Component, signal} from '@angular/core';
import {BaftAlertComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-alert-demo', standalone: true, imports: [BaftAlertComponent],
  template: `<div lang="fa" dir="rtl" data-example="alert">
    @if (visible()) { <baft-alert title="ارسال با تأخیر" message="زمان تخمینی توسط پیک به‌روز می‌شود." tone="warning" [dismissible]="true" dismissLabel="بستن" (dismiss)="visible.set(false)"/> }
  </div>`})
export class AlertDemo {
  readonly visible = signal(true);
}
