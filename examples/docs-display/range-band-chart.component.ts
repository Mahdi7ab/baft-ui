import {Component} from '@angular/core';
import {BaftRangeBandChartComponent, type BaftRangeBandPoint} from '../../angular';

@Component({selector: 'app-docs-range-band-chart-fa', standalone: true, imports: [BaftRangeBandChartComponent],
  template: `<div lang="fa" dir="rtl"><baft-range-band-chart label="پیش‌بینی تقاضا" locale="fa" [points]="points"/></div>`})
export class RangeBandChartDemoComponent {
  readonly points: readonly BaftRangeBandPoint[] = [
  {
    "label": "شنبه",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "یکشنبه",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "دوشنبه",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "سه‌شنبه",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "چهارشنبه",
    "low": 32,
    "high": 46,
    "value": 40
  }
];
}
