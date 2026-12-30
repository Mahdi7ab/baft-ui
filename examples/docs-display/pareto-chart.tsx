import {BaftParetoChart, type BaftParetoItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pareto-chart.css';

const items: readonly BaftParetoItem[] = [
  {
    "label": "آماده‌سازی",
    "value": 42
  },
  {
    "label": "ارسال",
    "value": 28
  },
  {
    "label": "پرداخت",
    "value": 16
  },
  {
    "label": "سایر",
    "value": 9
  }
];
export default function ParetoChartExample() {
  return <div lang="fa" dir="rtl"><BaftParetoChart label="علت‌های تأخیر سفارش" locale="fa" items={items}/></div>;
}
