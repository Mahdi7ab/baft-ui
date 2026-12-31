import {BaftLollipopChart, type BaftLollipopPoint} from '../../react';

const points: readonly BaftLollipopPoint[] = [
  {
    "label": "شمال",
    "value": 24
  },
  {
    "label": "جنوب",
    "value": -12
  },
  {
    "label": "غرب",
    "value": 0
  },
  {
    "label": "شرق",
    "value": 38
  }
];

export function LollipopChartDemo() {
  return <div lang="fa" dir="rtl"><BaftLollipopChart label="تغییر فروش به تفکیک منطقه" locale="fa" points={points}/></div>;
}
