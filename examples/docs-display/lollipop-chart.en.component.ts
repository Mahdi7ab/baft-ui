import {Component} from '@angular/core';
import {BaftLollipopChartComponent, type BaftLollipopPoint} from '../../angular';

@Component({selector: 'app-docs-lollipop-chart-en', standalone: true, imports: [BaftLollipopChartComponent],
  template: `<div lang="en" dir="ltr"><baft-lollipop-chart label="Sales change by region" locale="en" [points]="points"/></div>`})
export class LollipopChartDemoComponent {
  readonly points: readonly BaftLollipopPoint[] = [
    {
      "label": "North",
      "value": 24
    },
    {
      "label": "South",
      "value": -12
    },
    {
      "label": "West",
      "value": 0
    },
    {
      "label": "East",
      "value": 38
    }
  ];
 }
