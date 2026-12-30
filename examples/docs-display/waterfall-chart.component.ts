import {Component} from '@angular/core';
import {BaftWaterfallChartComponent, type BaftWaterfallItem} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-waterfall-chart-demo', standalone: true, imports: [BaftWaterfallChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-waterfall-chart label="تغییر موجودی" [items]="items" />`})
export class WaterfallChartDemoComponent {
  readonly items: BaftWaterfallItem[] = [
    {label: 'موجودی آغاز', value: 100, kind: 'total'}, {label: 'دریافت', value: 35},
    {label: 'ارسال', value: -20}, {label: 'موجودی پایان', value: 115, kind: 'total'},
  ];
}
