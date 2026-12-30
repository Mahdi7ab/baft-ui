import {BaftWaterfallChart, type BaftWaterfallItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/waterfall-chart.css';

const items: BaftWaterfallItem[] = [
  {label: 'Opening stock', value: 100, kind: 'total'}, {label: 'Received', value: 35},
  {label: 'Shipped', value: -20}, {label: 'Closing stock', value: 115, kind: 'total'},
];
export function WaterfallChartDemo() {
  return <div lang="en" dir="ltr"><BaftWaterfallChart label="Stock changes" locale="en" items={items}/></div>;
}
