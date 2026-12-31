import {Component} from '@angular/core';
import {BaftDumbbellChartComponent, type BaftDumbbellPoint} from '../../angular';

@Component({selector: 'app-docs-dumbbell-chart-en', standalone: true, imports: [BaftDumbbellChartComponent],
  template: `<div lang="en" dir="ltr"><baft-dumbbell-chart label="Orders by region" locale="en"
    fromLabel="Last month" toLabel="This month" [points]="points"/></div>`})
export class DumbbellChartDemoComponent {
  readonly points: readonly BaftDumbbellPoint[] = [
  {
    "label": "North",
    "from": 32,
    "to": 48
  },
  {
    "label": "South",
    "from": 42,
    "to": 35
  },
  {
    "label": "West",
    "from": 25,
    "to": 37
  }
];
}
