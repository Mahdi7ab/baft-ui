import {BaftParetoChart, type BaftParetoItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/pareto-chart.css';

const items: readonly BaftParetoItem[] = [
  {
    "label": "Preparation",
    "value": 42
  },
  {
    "label": "Shipping",
    "value": 28
  },
  {
    "label": "Payment",
    "value": 16
  },
  {
    "label": "Other",
    "value": 9
  }
];
export default function ParetoChartEnglishExample() {
  return <div lang="en" dir="ltr"><BaftParetoChart label="Reasons for order delays" locale="en" items={items}/></div>;
}
