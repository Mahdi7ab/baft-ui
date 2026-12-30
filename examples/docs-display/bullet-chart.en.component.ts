import {Component} from '@angular/core';
import {BaftBulletChartComponent, type BaftBulletBand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bullet-chart-demo', standalone: true, imports: [BaftBulletChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-bullet-chart label="Delivery performance" locale="en" [bands]="data" [value]="72" [target]="80" />`})
export class BulletChartDemoComponent {
  readonly data: BaftBulletBand[] = [
  {
    "label": "Low",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "Fair",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "Good",
    "end": 100,
    "tone": "high"
  }
];
}
