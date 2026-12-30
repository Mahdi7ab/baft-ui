import {Component} from '@angular/core';
import {BaftParetoChartComponent, type BaftParetoItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pareto-chart-example-en', standalone: true, imports: [BaftParetoChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: '<baft-pareto-chart label="Reasons for order delays" locale="en" [items]="items" />'})
export default class ParetoChartEnglishExampleComponent {
  readonly items: readonly BaftParetoItem[] = [
  {
    "label": "Preparation",
    "value": 42
  },
  {
    "label": "Shipping",
    "value": 28
  },
  {
    "label": "Payment",
    "value": 16
  },
  {
    "label": "Other",
    "value": 9
  }
];
}
