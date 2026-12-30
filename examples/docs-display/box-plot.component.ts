import {Component} from '@angular/core';
import {BaftBoxPlotComponent, type BaftBoxSummary} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-box-plot-example', standalone: true, imports: [BaftBoxPlotComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-box-plot label="توزیع زمان تحویل" locale="fa" [summary]="summary" />`})
export default class BoxPlotExampleComponent {
  readonly summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
}
