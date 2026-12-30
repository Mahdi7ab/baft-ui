import {Component} from '@angular/core';
import {BaftRadarChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-radar-chart-example', standalone: true, imports: [BaftRadarChartComponent],
  template: `<baft-radar-chart label="مقایسهٔ مهارت‌ها" locale="fa" dir="rtl" [axes]="axes" [series]="series" />`})
export class RadarChartExampleComponent {
  readonly axes = [
    "طراحی",
    "دقت",
    "سرعت",
    "همکاری"
  ];
  readonly series = [
    {
      "label": "تیم الف",
      "values": [
        85,
        70,
        80,
        75
      ]
    },
    {
      "label": "تیم ب",
      "values": [
        65,
        90,
        70,
        85
      ]
    }
  ];
}
