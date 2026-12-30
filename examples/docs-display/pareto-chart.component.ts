import {Component} from '@angular/core';
import {BaftParetoChartComponent, type BaftParetoItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pareto-chart-example', standalone: true, imports: [BaftParetoChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: '<baft-pareto-chart label="علت‌های تأخیر سفارش" locale="fa" [items]="items" />'})
export default class ParetoChartExampleComponent {
  readonly items: readonly BaftParetoItem[] = [
  {
    "label": "آماده‌سازی",
    "value": 42
  },
  {
    "label": "ارسال",
    "value": 28
  },
  {
    "label": "پرداخت",
    "value": 16
  },
  {
    "label": "سایر",
    "value": 9
  }
];
}
