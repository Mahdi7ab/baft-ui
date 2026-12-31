import {Component} from '@angular/core';
import {BaftPivotTableComponent, type BaftPivotRecord} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-pivot-table-example', standalone: true, imports: [BaftPivotTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-pivot-table label="سفارش‌ها بر اساس کانال" locale="fa" dir="rtl" [records]="data"/>`})
export class PivotTableDemoComponent {
  readonly data: BaftPivotRecord[] = [
  {
    "row": "شمال",
    "column": "وب",
    "value": 24
  },
  {
    "row": "شمال",
    "column": "فروشگاه",
    "value": 12
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 18
  },
  {
    "row": "جنوب",
    "column": "وب",
    "value": 4
  }
];
}
