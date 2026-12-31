import {BaftRangeBandChart, type BaftRangeBandPoint} from '../../react';

const points: readonly BaftRangeBandPoint[] = [
  {
    "label": "شنبه",
    "low": 20,
    "high": 30,
    "value": 25
  },
  {
    "label": "یکشنبه",
    "low": 24,
    "high": 38,
    "value": 31
  },
  {
    "label": "دوشنبه",
    "low": null,
    "high": null,
    "value": null
  },
  {
    "label": "سه‌شنبه",
    "low": 28,
    "high": 42,
    "value": 35
  },
  {
    "label": "چهارشنبه",
    "low": 32,
    "high": 46,
    "value": 40
  }
];

export function RangeBandChartDemo() {
  return <div lang="fa" dir="rtl"><BaftRangeBandChart label="پیش‌بینی تقاضا" locale="fa" points={points}/></div>;
}
