import {BaftLollipopChart, type BaftLollipopPoint} from '../../react';

const points: readonly BaftLollipopPoint[] = [
  {
    "label": "North",
    "value": 24
  },
  {
    "label": "South",
    "value": -12
  },
  {
    "label": "West",
    "value": 0
  },
  {
    "label": "East",
    "value": 38
  }
];

export function LollipopChartDemo() {
  return <div lang="en" dir="ltr"><BaftLollipopChart label="Sales change by region" locale="en" points={points}/></div>;
}
