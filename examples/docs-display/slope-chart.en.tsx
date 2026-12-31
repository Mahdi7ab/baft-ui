import {BaftSlopeChart, type BaftSlopeSeries} from '../../react';

const periods = ["Last month","This month"] as const;
const series: readonly BaftSlopeSeries[] = [
  {
    "label": "North",
    "start": 32,
    "end": 48
  },
  {
    "label": "South",
    "start": 42,
    "end": 35
  },
  {
    "label": "West",
    "start": 25,
    "end": 37
  }
];

export function SlopeChartDemo() {
  return <div lang="en" dir="ltr"><BaftSlopeChart label="Orders by region" locale="en" periods={periods} series={series}/></div>;
}
