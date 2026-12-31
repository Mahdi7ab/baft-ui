import {BaftDumbbellChart, type BaftDumbbellPoint} from '../../react';

const points: readonly BaftDumbbellPoint[] = [
  {
    "label": "North",
    "from": 32,
    "to": 48
  },
  {
    "label": "South",
    "from": 42,
    "to": 35
  },
  {
    "label": "West",
    "from": 25,
    "to": 37
  }
];

export function DumbbellChartDemo() {
  return <div lang="en" dir="ltr"><BaftDumbbellChart label="Orders by region" locale="en"
    fromLabel="Last month" toLabel="This month" points={points}/></div>;
}
