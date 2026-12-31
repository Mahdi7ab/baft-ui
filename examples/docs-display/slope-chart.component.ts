import {Component} from '@angular/core';
import {BaftSlopeChartComponent, type BaftSlopeSeries} from '../../angular';

@Component({selector: 'app-docs-slope-chart-fa', standalone: true, imports: [BaftSlopeChartComponent],
  template: `<div lang="fa" dir="rtl"><baft-slope-chart label="سفارش‌ها به تفکیک منطقه" locale="fa" [periods]="periods" [series]="series"/></div>`})
export class SlopeChartDemoComponent {
  readonly periods = ["ماه قبل","این ماه"] as const;
  readonly series: readonly BaftSlopeSeries[] = [
    {
      "label": "شمال",
      "start": 32,
      "end": 48
    },
    {
      "label": "جنوب",
      "start": 42,
      "end": 35
    },
    {
      "label": "غرب",
      "start": 25,
      "end": 37
    }
  ];
}
