import {Component} from '@angular/core';
import {BaftDumbbellChartComponent, type BaftDumbbellPoint} from '../../angular';

@Component({selector: 'app-docs-dumbbell-chart-fa', standalone: true, imports: [BaftDumbbellChartComponent],
  template: `<div lang="fa" dir="rtl"><baft-dumbbell-chart label="سفارش‌ها به تفکیک منطقه" locale="fa"
    fromLabel="ماه قبل" toLabel="این ماه" [points]="points"/></div>`})
export class DumbbellChartDemoComponent {
  readonly points: readonly BaftDumbbellPoint[] = [
  {
    "label": "شمال",
    "from": 32,
    "to": 48
  },
  {
    "label": "جنوب",
    "from": 42,
    "to": 35
  },
  {
    "label": "غرب",
    "from": 25,
    "to": 37
  }
];
}
