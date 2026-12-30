import {Component} from '@angular/core';
import {BaftGanttChartComponent, type BaftGanttTask} from '../../angular';

// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-gantt-chart-example-en', standalone: true, imports: [BaftGanttChartComponent],
  host: {lang: 'en', dir: 'ltr'}, template: '<baft-gantt-chart label="Order preparation schedule" locale="en" [tasks]="tasks" />'})
export default class GanttChartEnglishExampleComponent {
  readonly tasks: readonly BaftGanttTask[] = [
  {
    "id": "review",
    "label": "Review",
    "start": "2026-05-02",
    "end": "2026-05-04",
    "progress": 100
  },
  {
    "id": "pack",
    "label": "Packing",
    "start": "2026-05-04",
    "end": "2026-05-08",
    "progress": 50
  },
  {
    "id": "ship",
    "label": "Shipping",
    "start": "2026-05-09",
    "end": "2026-05-10",
    "progress": 0
  }
];
}
