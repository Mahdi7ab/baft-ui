import {Component} from '@angular/core';
import {BaftPivotTableComponent, type BaftPivotRecord} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pivot-table-example', standalone: true, imports: [BaftPivotTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-pivot-table label="Orders by channel" locale="en" dir="ltr" [records]="data"/>`})
export class PivotTableDemoComponent {
  readonly data: BaftPivotRecord[] = [
  {
    "row": "North",
    "column": "Web",
    "value": 24
  },
  {
    "row": "North",
    "column": "Store",
    "value": 12
  },
  {
    "row": "South",
    "column": "Web",
    "value": 18
  },
  {
    "row": "South",
    "column": "Web",
    "value": 4
  }
];
}
