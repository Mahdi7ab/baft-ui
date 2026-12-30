import {Component} from '@angular/core';
import {BaftScatterPlotComponent, type BaftScatterPoint} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-scatter-plot-example', standalone: true, imports: [BaftScatterPlotComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-scatter-plot label="نمودار زمان و مسافت تحویل" locale="fa" xLabel="مسافت (کیلومتر)" yLabel="زمان (دقیقه)" [points]="points" />`})
export default class ScatterPlotExampleComponent {
  readonly points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
}
