import {Component} from '@angular/core';
import {BaftFunnelChartComponent, type BaftFunnelStage} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-funnel-chart-demo', standalone: true, imports: [BaftFunnelChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-funnel-chart label="Order conversion funnel" locale="en" [stages]="data" />`})
export class FunnelChartDemoComponent {
  readonly data: BaftFunnelStage[] = [
  {
    "label": "Visitors",
    "value": 1200
  },
  {
    "label": "Product views",
    "value": 820
  },
  {
    "label": "Checkout",
    "value": 310
  },
  {
    "label": "Orders",
    "value": 240
  }
];
}
