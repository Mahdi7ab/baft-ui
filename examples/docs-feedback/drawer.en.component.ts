import {Component, signal} from '@angular/core';
import {BaftDrawerComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/feedback.css globally.
@Component({
  selector: 'app-drawer-demo-en', standalone: true, imports: [BaftDrawerComponent, UiButtonComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: `<button app-button type="button" aria-haspopup="dialog" (click)="open.set(true)">View order details</button>
    @if (open()) {
      <baft-drawer heading="Order details" locale="en" (dismissed)="open.set(false)">
        <p>Order 1042 is ready for delivery.</p>
      </baft-drawer>
    }`,
})
export class DrawerEnglishDemo {
  readonly open = signal(false);
}
