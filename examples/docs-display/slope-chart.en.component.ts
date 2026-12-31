import {Component} from '@angular/core';
import {BaftSlopeChartComponent, type BaftSlopeSeries} from '../../angular';

@Component({selector: 'app-docs-slope-chart-en', standalone: true, imports: [BaftSlopeChartComponent],
  template: `<div lang="en" dir="ltr"><baft-slope-chart label="Orders by region" locale="en" [periods]="periods" [series]="series"/></div>`})
export class SlopeChartDemoComponent {
  readonly periods = ["Last month","This month"] as const;
  readonly series: readonly BaftSlopeSeries[] = [
    {
      "label": "North",
      "start": 32,
      "end": 48
    },
    {
      "label": "South",
      "start": 42,
      "end": 35
    },
    {
      "label": "West",
      "start": 25,
      "end": 37
    }
  ];
}
