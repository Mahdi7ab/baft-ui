import {Component} from '@angular/core';
import {BaftCohortTableComponent, type BaftCohort} from '../../angular';
// Load styles/tokens.css and styles/angular-controls.css globally.
@Component({selector: 'app-cohort-table-example', standalone: true, imports: [BaftCohortTableComponent],
  host: {lang: 'en', dir: 'ltr'}, template: `<baft-cohort-table label="Retention by signup month" locale="en" dir="ltr" [periods]="periods" [cohorts]="cohorts"/>`})
export class CohortTableDemoComponent {
  readonly periods = [
  "Month 0",
  "Month 1",
  "Month 2",
  "Month 3"
];
  readonly cohorts: BaftCohort[] = [
  {
    "label": "January",
    "size": 120,
    "retained": [
      120,
      88,
      65,
      52
    ]
  },
  {
    "label": "February",
    "size": 104,
    "retained": [
      104,
      74,
      58,
      null
    ]
  },
  {
    "label": "March",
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
