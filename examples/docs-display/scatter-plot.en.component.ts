import {Component} from '@angular/core';
import {BaftScatterPlotComponent, type BaftScatterPoint} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-scatter-plot-example-en', standalone: true, imports: [BaftScatterPlotComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-scatter-plot label="Delivery time and distance" locale="en" xLabel="Distance (km)" yLabel="Time (minutes)" [points]="points" />`})
export default class ScatterPlotEnglishExampleComponent {
  readonly points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
}
