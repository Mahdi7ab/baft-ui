import {Component} from '@angular/core';
import {UiStatCardComponent} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-stat-card-demo',
  standalone: true,
  imports: [UiStatCardComponent],
  template: `
    <div lang="en" dir="ltr" data-example="stat-card" style="min-inline-size: 0; overflow-wrap: anywhere; line-height: 1.65">
      <app-stat-card
        title="Orders ready for afternoon pickup at the central Tehran warehouse"
        [value]="readyOrders"
        unit="orders"
        description="This sample report counts only packed orders with a destination label. It excludes orders awaiting packing or already handed to the courier."
      />
    </div>
  `,
})
export class StatCardDemo {
  readonly readyOrders = new Intl.NumberFormat('en-US').format(24);
}
