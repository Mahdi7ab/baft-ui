import {BaftFunnelChart, type BaftFunnelStage} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftFunnelStage[] = [
  {
    "label": "Visitors",
    "value": 1200
  },
  {
    "label": "Product views",
    "value": 820
  },
  {
    "label": "Checkout",
    "value": 310
  },
  {
    "label": "Orders",
    "value": 240
  }
];

export function FunnelChartDemo() {
  return <div lang="en" dir="ltr"><BaftFunnelChart label="Order conversion funnel" locale="en" stages={data}/></div>;
}
