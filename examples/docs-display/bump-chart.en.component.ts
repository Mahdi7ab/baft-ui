import {Component} from '@angular/core';
import {BaftBumpChartComponent, type BaftRankSeries} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bump-chart-example', standalone: true, imports: [BaftBumpChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-bump-chart label="Channel rankings over time" locale="en" dir="ltr" [periods]="periods" [series]="series"/>`})
export class BumpChartDemoComponent {
  readonly periods = [
  "Q1",
  "Q2",
  "Q3",
  "Q4"
];
  readonly series: BaftRankSeries[] = [
  {
    "label": "Web",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "Store",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "Phone",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
}
