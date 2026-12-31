import {Component} from '@angular/core';
import {BaftLollipopChartComponent, type BaftLollipopPoint} from '../../angular';

@Component({selector: 'app-docs-lollipop-chart-fa', standalone: true, imports: [BaftLollipopChartComponent],
  template: `<div lang="fa" dir="rtl"><baft-lollipop-chart label="تغییر فروش به تفکیک منطقه" locale="fa" [points]="points"/></div>`})
export class LollipopChartDemoComponent {
  readonly points: readonly BaftLollipopPoint[] = [
    {
      "label": "شمال",
      "value": 24
    },
    {
      "label": "جنوب",
      "value": -12
    },
    {
      "label": "غرب",
      "value": 0
    },
    {
      "label": "شرق",
      "value": 38
    }
  ];
 }
