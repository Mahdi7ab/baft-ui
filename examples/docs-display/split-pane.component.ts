import {Component, signal} from '@angular/core';
import {BaftSplitPaneComponent} from '../../angular';

// Load styles/tokens.css and styles/split-pane.css globally.
@Component({selector: 'app-docs-split-pane-demo', standalone: true, imports: [BaftSplitPaneComponent],
  template: `
    <div lang="fa" dir="rtl" data-example="split-pane">
      <baft-split-pane label="تغییر اندازهٔ بخش‌ها" [value]="size()" (valueChange)="size.set($event)">
        <p splitPrimary style="padding: 1rem">فهرست سفارش‌ها</p>
        <p splitSecondary style="padding: 1rem">جزئیات سفارش ۱۰۴۲</p>
      </baft-split-pane>
    </div>`,
})
export class SplitPaneDemo {
  readonly size = signal(40);
}
