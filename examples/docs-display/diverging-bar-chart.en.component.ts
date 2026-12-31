import {Component} from '@angular/core';
import {BaftDivergingBarChartComponent, type BaftDivergingBar} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-diverging-bar-chart-example', standalone: true, imports: [BaftDivergingBarChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-diverging-bar-chart label="Change in orders" locale="en" dir="ltr" [values]="data"/>`})
export class DivergingBarChartDemoComponent {
  readonly data: BaftDivergingBar[] = [
  {
    "label": "Web",
    "value": 24
  },
  {
    "label": "Store",
    "value": -12
  },
  {
    "label": "Phone",
    "value": 0
  }
];
}
