import {Component, signal} from '@angular/core';
import {BaftTabsComponent, type BaftTabItem} from '../../angular';

let nextDemoId = 0;

// Load styles/tokens.css and styles/presentation.css globally in the host application.
@Component({
  selector: 'app-docs-tabs-demo',
  standalone: true,
  imports: [BaftTabsComponent],
  template: `
    <div lang="en" dir="ltr" data-example="tabs">
      <p>Use the tabs to see details for order 1042. The Payment tab is unavailable in this example.</p>
      <baft-tabs [idPrefix]="idPrefix" label="Sections for order 1042" [tabs]="tabs"
        [(selectedIndex)]="selectedIndex" />
    </div>
  `,
})
export class TabsDemoComponent {
  readonly idPrefix = `docs-tabs-demo-${++nextDemoId}`;
  readonly selectedIndex = signal(0);
  readonly tabs: readonly BaftTabItem[] = [
    {label: 'Summary', content: 'Order 1042 contains 3 packs of paper and is ready to ship from the Tehran warehouse.'},
    {label: 'Payment', disabled: true, content: 'Payment information is not available in this example.'},
    {label: 'Shipping', content: 'The courier will pick up the order from the warehouse today between 14:00 and 16:00.'},
    {label: 'Notes', content: 'The recipient asked the courier to call before delivery.'},
  ];
}
