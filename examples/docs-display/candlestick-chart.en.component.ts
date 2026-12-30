import {Component} from '@angular/core';
import {BaftCandlestickChartComponent, type BaftCandle} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-candlestick-demo', standalone: true, imports: [BaftCandlestickChartComponent],
  template: `<baft-candlestick-chart label="Daily prices" locale="en" dir="ltr" [values]="values" />`})
export class CandlestickExampleComponent {
  readonly values: readonly BaftCandle[] = [
  {
    "date": "2026-05-18",
    "open": 100,
    "high": 112,
    "low": 97,
    "close": 108
  },
  {
    "date": "2026-05-19",
    "open": 108,
    "high": 115,
    "low": 101,
    "close": 104
  },
  {
    "date": "2026-05-20",
    "open": 104,
    "high": 110,
    "low": 100,
    "close": 109
  }
];
}
