import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diverging-bar-chart.css';
const data: BaftDivergingBar[] = [
  {
    "label": "وب",
    "value": 24
  },
  {
    "label": "فروشگاه",
    "value": -12
  },
  {
    "label": "تلفن",
    "value": 0
  }
];
export default function Example() {
  return <div lang="fa" dir="rtl"><BaftDivergingBarChart label="تغییر سفارش‌ها" locale="fa" dir="rtl" values={data}/></div>;
}
