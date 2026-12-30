import {BaftSankeyChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/sankey-chart.css';

const sources = [
  {
    "id": "web",
    "label": "Web"
  },
  {
    "id": "store",
    "label": "Store"
  }
];
const targets = [
  {
    "id": "ship",
    "label": "Shipping"
  },
  {
    "id": "pickup",
    "label": "Pickup"
  }
];
const links = [
  {
    "source": "web",
    "target": "ship",
    "value": 45
  },
  {
    "source": "web",
    "target": "pickup",
    "value": 15
  },
  {
    "source": "store",
    "target": "ship",
    "value": 10
  },
  {
    "source": "store",
    "target": "pickup",
    "value": 30
  }
];
export default function SankeyChartExample() {
  return <BaftSankeyChart label="Order flow" locale="en" dir="ltr" sources={sources} targets={targets} links={links}/>;
}
