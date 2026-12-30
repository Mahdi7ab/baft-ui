import {Component} from '@angular/core';
import {BaftCalendarHeatmapComponent, type BaftCalendarHeatmapValue} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-calendar-heatmap-example-en', standalone: true, imports: [BaftCalendarHeatmapComponent],
  host: {lang: 'en', dir: 'ltr'},
  template: '<baft-calendar-heatmap label="Daily order activity" locale="en" [year]="2026" [values]="values" />'})
export default class CalendarHeatmapEnglishExampleComponent {
  readonly values: readonly BaftCalendarHeatmapValue[] = Array.from({length: 365}, (_, i) => ({
    date: new Date(Date.UTC(2026, 0, i + 1)).toISOString().slice(0, 10),
    value: (i * 17 + Math.floor(i / 7) * 3) % 25,
  })).filter((_, i) => i % 11 !== 0);
}
