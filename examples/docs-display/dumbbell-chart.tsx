import {BaftDumbbellChart, type BaftDumbbellPoint} from '../../react';

const points: readonly BaftDumbbellPoint[] = [
  {
    "label": "شمال",
    "from": 32,
    "to": 48
  },
  {
    "label": "جنوب",
    "from": 42,
    "to": 35
  },
  {
    "label": "غرب",
    "from": 25,
    "to": 37
  }
];

export function DumbbellChartDemo() {
  return <div lang="fa" dir="rtl"><BaftDumbbellChart label="سفارش‌ها به تفکیک منطقه" locale="fa"
    fromLabel="ماه قبل" toLabel="این ماه" points={points}/></div>;
}
