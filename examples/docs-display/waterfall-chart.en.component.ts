import {Component} from '@angular/core';
import {BaftWaterfallChartComponent, type BaftWaterfallItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-waterfall-chart-demo', standalone: true, imports: [BaftWaterfallChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-waterfall-chart label="Stock changes" locale="en" [items]="items" />`})
export class WaterfallChartDemoComponent {
  readonly items: BaftWaterfallItem[] = [
    {label: 'Opening stock', value: 100, kind: 'total'}, {label: 'Received', value: 35},
    {label: 'Shipped', value: -20}, {label: 'Closing stock', value: 115, kind: 'total'},
  ];
}
