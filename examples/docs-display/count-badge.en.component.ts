import {Component} from '@angular/core';
import {BaftCountBadgeComponent} from '../../angular';

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-count-badge-demo',
  standalone: true,
  imports: [BaftCountBadgeComponent],
  styles: `
    dl { margin: 0; max-inline-size: 25rem; }
    dl > div {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline;
      gap: 0 var(--ui-space-3); padding-block: var(--ui-space-2); border-block-end: 1px solid var(--ui-border);
    }
    dd { margin: 0; }
  `,
  template: `
    <div lang="en" dir="ltr" data-example="count-badge">
      <p>Order and notification counts in the operations dashboard</p>
      <dl>
        @for (item of counts; track item.label) {
          <div>
            <dt>{{ item.label }}</dt>
            <dd>
              <baft-count-badge [count]="item.count" [max]="item.max ?? 99" [showZero]="item.showZero ?? false" />
              {{ item.empty }}
            </dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class CountBadgeDemo {
  readonly counts = [
    {label: 'Orders ready to ship', count: 12},
    {label: 'Unread notifications', count: 132, max: 99},
    {label: 'Returns awaiting review', count: 0, empty: 'None'},
    {label: 'Failed shipments today', count: 0, showZero: true},
  ];
}
