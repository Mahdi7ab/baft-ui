import {Component, signal} from '@angular/core';
import {BaftDrawerComponent, UiButtonComponent} from '../../angular';

// Load styles/tokens.css, styles/angular-controls.css and styles/feedback.css globally.
@Component({
  selector: 'app-drawer-demo', standalone: true, imports: [BaftDrawerComponent, UiButtonComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: `<button app-button type="button" aria-haspopup="dialog" (click)="open.set(true)">مشاهدهٔ جزئیات سفارش</button>
    @if (open()) {
      <baft-drawer heading="جزئیات سفارش" locale="fa" (dismissed)="open.set(false)">
        <p>سفارش ۱۰۴۲ آمادهٔ ارسال است.</p>
      </baft-drawer>
    }`,
})
export class DrawerDemo {
  readonly open = signal(false);
}
