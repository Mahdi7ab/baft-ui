import {Component} from '@angular/core';
import {BaftHistogramChartComponent} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-histogram-chart-example', standalone: true, imports: [BaftHistogramChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-histogram-chart label="توزیع زمان تحویل" locale="fa" [values]="values" [binCount]="5" />`})
export default class HistogramChartExampleComponent {
  readonly values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
}
