import {BaftSankeyChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/sankey-chart.css';

const sources = [
  {
    "id": "web",
    "label": "وب"
  },
  {
    "id": "store",
    "label": "فروشگاه"
  }
];
const targets = [
  {
    "id": "ship",
    "label": "ارسال"
  },
  {
    "id": "pickup",
    "label": "دریافت حضوری"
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
  return <BaftSankeyChart label="جریان سفارش‌ها" locale="fa" dir="rtl" sources={sources} targets={targets} links={links}/>;
}
