import {Component, signal} from '@angular/core';
import {BaftAlertComponent} from '../../angular';

// Load styles/tokens.css and styles/extra-components.css globally.
@Component({selector: 'app-docs-alert-demo', standalone: true, imports: [BaftAlertComponent],
  template: `<div lang="en" dir="ltr" data-example="alert">
    @if (visible()) { <baft-alert title="Shipping delayed" message="The carrier will update the estimate." tone="warning" [dismissible]="true" dismissLabel="Close" (dismiss)="visible.set(false)"/> }
  </div>`})
export class AlertDemo {
  readonly visible = signal(true);
}
