import {Component} from '@angular/core';
import {BaftDivergingBarChartComponent, type BaftDivergingBar} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-diverging-bar-chart-example', standalone: true, imports: [BaftDivergingBarChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-diverging-bar-chart label="تغییر سفارش‌ها" locale="fa" dir="rtl" [values]="data"/>`})
export class DivergingBarChartDemoComponent {
  readonly data: BaftDivergingBar[] = [
  {
    "label": "وب",
    "value": 24
  },
  {
    "label": "فروشگاه",
    "value": -12
  },
  {
    "label": "تلفن",
    "value": 0
  }
];
}
