import {BaftSlopeChart, type BaftSlopeSeries} from '../../react';

const periods = ["ماه قبل","این ماه"] as const;
const series: readonly BaftSlopeSeries[] = [
  {
    "label": "شمال",
    "start": 32,
    "end": 48
  },
  {
    "label": "جنوب",
    "start": 42,
    "end": 35
  },
  {
    "label": "غرب",
    "start": 25,
    "end": 37
  }
];

export function SlopeChartDemo() {
  return <div lang="fa" dir="rtl"><BaftSlopeChart label="سفارش‌ها به تفکیک منطقه" locale="fa" periods={periods} series={series}/></div>;
}
