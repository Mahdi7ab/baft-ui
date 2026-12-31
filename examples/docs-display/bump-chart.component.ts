import {Component} from '@angular/core';
import {BaftBumpChartComponent, type BaftRankSeries} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bump-chart-example', standalone: true, imports: [BaftBumpChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-bump-chart label="تغییر رتبهٔ کانال‌ها" locale="fa" dir="rtl" [periods]="periods" [series]="series"/>`})
export class BumpChartDemoComponent {
  readonly periods = [
  "فصل ۱",
  "فصل ۲",
  "فصل ۳",
  "فصل ۴"
];
  readonly series: BaftRankSeries[] = [
  {
    "label": "وب",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "فروشگاه",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "تلفن",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
}
