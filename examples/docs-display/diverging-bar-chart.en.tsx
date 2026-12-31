import {BaftDivergingBarChart, type BaftDivergingBar} from '../../react';
import '../../styles/tokens.css';
import '../../styles/diverging-bar-chart.css';
const data: BaftDivergingBar[] = [
  {
    "label": "Web",
    "value": 24
  },
  {
    "label": "Store",
    "value": -12
  },
  {
    "label": "Phone",
    "value": 0
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftDivergingBarChart label="Change in orders" locale="en" dir="ltr" values={data}/></div>;
}
