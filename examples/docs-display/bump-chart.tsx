import {BaftBumpChart, type BaftRankSeries} from '../../react';
import '../../styles/tokens.css';
import '../../styles/bump-chart.css';
const periods = [
  "فصل ۱",
  "فصل ۲",
  "فصل ۳",
  "فصل ۴"
];
const series: BaftRankSeries[] = [
  {
    "label": "وب",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "فروشگاه",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "تلفن",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftBumpChart label="تغییر رتبهٔ کانال‌ها" locale="fa" dir="rtl" periods={periods} series={series}/></div>;
}
