import {BaftCohortTable, type BaftCohort} from '../../react';
import '../../styles/tokens.css';
import '../../styles/cohort-table.css';
const periods = [
  "ماه ۰",
  "ماه ۱",
  "ماه ۲",
  "ماه ۳"
];
const cohorts: BaftCohort[] = [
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
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftCohortTable label="نگهداشت بر اساس ماه ثبت‌نام" locale="fa" dir="rtl" periods={periods} cohorts={cohorts}/></div>;
}
