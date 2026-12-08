import {Component} from '@angular/core';
import {UiStatusBadgeComponent, type UiStatusTone} from '../../angular';

// Load styles/tokens.css globally in the host application.
@Component({
  selector: 'app-docs-status-badge-demo',
  standalone: true,
  imports: [UiStatusBadgeComponent],
  styles: `
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: var(--ui-space-1) var(--ui-space-3); padding-block: var(--ui-space-2);
      border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="status-badge">
      <p>Shipping status for today’s orders</p>
      <dl>
        @for (order of orders; track order.number) {
          <div>
            <dt>Order <bdi>{{ order.number }}</bdi></dt>
            <dd><app-status-badge [label]="order.label" [tone]="order.tone" /></dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class StatusBadgeDemo {
  readonly orders: readonly {number: string; label: string; tone: UiStatusTone}[] = [
    {number: '1042', label: 'Delivered', tone: 'success'},
    {number: '1043', label: 'Ready to ship', tone: 'info'},
    {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},
    {number: '1045', label: 'Delivery failed', tone: 'danger'},
    {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},
  ];
}
