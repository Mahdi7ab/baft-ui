import {Component} from '@angular/core';
import {BaftRangeBandChartComponent, type BaftRangeBandPoint} from '../../angular';

@Component({selector: 'app-docs-range-band-chart-en', standalone: true, imports: [BaftRangeBandChartComponent],
  template: `<div lang="en" dir="ltr"><baft-range-band-chart label="Demand forecast" locale="en" [points]="points"/></div>`})
export class RangeBandChartDemoComponent {
  readonly points: readonly BaftRangeBandPoint[] = [
  {
    "label": "Mon",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "Tue",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "Wed",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "Thu",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "Fri",
    "low": 32,
    "high": 46,
    "value": 40
  }
];
}
