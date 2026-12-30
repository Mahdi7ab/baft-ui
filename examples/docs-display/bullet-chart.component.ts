import {Component} from '@angular/core';
import {BaftBulletChartComponent, type BaftBulletBand} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-bullet-chart-demo', standalone: true, imports: [BaftBulletChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-bullet-chart label="عملکرد تحویل" locale="fa" [bands]="data" [value]="72" [target]="80" />`})
export class BulletChartDemoComponent {
  readonly data: BaftBulletBand[] = [
  {
    "label": "ضعیف",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "متوسط",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "خوب",
    "end": 100,
    "tone": "high"
  }
];
}
