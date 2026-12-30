import {Component} from '@angular/core';
import {BaftFunnelChartComponent, type BaftFunnelStage} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-funnel-chart-demo', standalone: true, imports: [BaftFunnelChartComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-funnel-chart label="قیف تبدیل سفارش" locale="fa" [stages]="data" />`})
export class FunnelChartDemoComponent {
  readonly data: BaftFunnelStage[] = [
  {
    "label": "بازدیدکنندگان",
    "value": 1200
  },
  {
    "label": "مشاهده محصول",
    "value": 820
  },
  {
    "label": "تسویه حساب",
    "value": 310
  },
  {
    "label": "سفارش",
    "value": 240
  }
];
}
