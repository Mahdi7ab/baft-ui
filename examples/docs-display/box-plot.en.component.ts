import {Component} from '@angular/core';
import {BaftBoxPlotComponent, type BaftBoxSummary} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-box-plot-example-en', standalone: true, imports: [BaftBoxPlotComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-box-plot label="Delivery time summary" locale="en" [summary]="summary" />`})
export default class BoxPlotEnglishExampleComponent {
  readonly summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
}
