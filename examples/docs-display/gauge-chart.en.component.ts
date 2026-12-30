import {Component} from '@angular/core';
import {BaftGaugeChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gauge-chart-demo', standalone: true, imports: [BaftGaugeChartComponent],
  template: `<baft-gauge-chart label="Delivery performance" locale="en" dir="ltr" [value]="72" [target]="80" unit="%" />`})
export class GaugeChartExampleComponent {}
