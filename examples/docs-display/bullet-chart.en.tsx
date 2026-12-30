import {BaftBulletChart, type BaftBulletBand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftBulletBand[] = [
  {
    "label": "Low",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "Fair",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "Good",
    "end": 100,
    "tone": "high"
  }
];

export function BulletChartDemo() {
  return <div lang="en" dir="ltr"><BaftBulletChart label="Delivery performance" locale="en" bands={data} value={72} target={80}/></div>;
}
