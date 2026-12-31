import {Component} from '@angular/core';
import {BaftCohortTableComponent, type BaftCohort} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-cohort-table-example', standalone: true, imports: [BaftCohortTableComponent],
  host: {lang: 'fa', dir: 'rtl'}, template: `<baft-cohort-table label="نگهداشت بر اساس ماه ثبت‌نام" locale="fa" dir="rtl" [periods]="periods" [cohorts]="cohorts"/>`})
export class CohortTableDemoComponent {
  readonly periods = [
  "ماه ۰",
  "ماه ۱",
  "ماه ۲",
  "ماه ۳"
];
  readonly cohorts: BaftCohort[] = [
  {
    "label": "فروردین",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "اردیبهشت",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "خرداد",
    "size": 96,
    "retained": [
      96,
      66,
      null,
      null
    ]
  }
];
}
