import {Component} from '@angular/core';
import {BaftHistogramChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-histogram-chart-example-en', standalone: true, imports: [BaftHistogramChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-histogram-chart label="Delivery time distribution" locale="en" [values]="values" [binCount]="5" />`})
export default class HistogramChartEnglishExampleComponent {
  readonly values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
}
