import {BaftCohortTable, type BaftCohort} from '../../react';
import '../../styles/tokens.css';
import '../../styles/cohort-table.css';
const periods = [
  "Month 0",
  "Month 1",
  "Month 2",
  "Month 3"
];
const cohorts: BaftCohort[] = [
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
export default function Example() {
  return <div lang="en" dir="ltr"><BaftCohortTable label="Retention by signup month" locale="en" dir="ltr" periods={periods} cohorts={cohorts}/></div>;
}
