import {BaftFunnelChart, type BaftFunnelStage} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftFunnelStage[] = [
  {
    "label": "بازدیدکنندگان",
    "value": 1200
  },
  {
    "label": "مشاهده محصول",
    "value": 820
  },
  {
    "label": "تسویه حساب",
    "value": 310
  },
  {
    "label": "سفارش",
    "value": 240
  }
];

export function FunnelChartDemo() {
  return <div lang="fa" dir="rtl"><BaftFunnelChart label="قیف تبدیل سفارش" locale="fa" stages={data}/></div>;
}
