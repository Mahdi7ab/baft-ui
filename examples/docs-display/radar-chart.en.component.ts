import {Component} from '@angular/core';
import {BaftRadarChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-radar-chart-example', standalone: true, imports: [BaftRadarChartComponent],
  template: `<baft-radar-chart label="Skill comparison" locale="en" dir="ltr" [axes]="axes" [series]="series" />`})
export class RadarChartExampleComponent {
  readonly axes = [
    "Design",
    "Accuracy",
    "Speed",
    "Collaboration"
  ];
  readonly series = [
    {
      "label": "Team A",
      "values": [
        85,
        70,
        80,
        75
      ]
    },
    {
      "label": "Team B",
      "values": [
        65,
        90,
        70,
        85
      ]
    }
  ];
}
