import {Component} from '@angular/core';
import {BaftCalendarHeatmapComponent, type BaftCalendarHeatmapValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-calendar-heatmap-example', standalone: true, imports: [BaftCalendarHeatmapComponent],
  host: {lang: 'fa', dir: 'rtl'},
  template: '<baft-calendar-heatmap label="فعالیت روزانهٔ سفارش‌ها" locale="fa" [year]="2026" [values]="values" />'})
export default class CalendarHeatmapExampleComponent {
  readonly values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
    value: (i * 17 + Math.floor(i / 7) * 3) % 25,
  })).filter((_, i) => i % 11 !== 0);
}
