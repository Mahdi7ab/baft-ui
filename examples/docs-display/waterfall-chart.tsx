import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'موجودی آغاز', value: 100, kind: 'total'}, {label: 'دریافت', value: 35},
  {label: 'ارسال', value: -20}, {label: 'موجودی پایان', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="fa" dir="rtl"><BaftWaterfallChart label="تغییر موجودی" items={items}/></div>;
}
