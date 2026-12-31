import {BaftRangeBandChart, type BaftRangeBandPoint} from '../../react';

const points: readonly BaftRangeBandPoint[] = [
  {
    "label": "Mon",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "Tue",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "Wed",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "Thu",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "Fri",
    "low": 32,
    "high": 46,
    "value": 40
  }
];

export function RangeBandChartDemo() {
  return <div lang="en" dir="ltr"><BaftRangeBandChart label="Demand forecast" locale="en" points={points}/></div>;
}
