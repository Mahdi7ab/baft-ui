import {BaftBulletChart, type BaftBulletBand} from '../../react';
import '../../styles/tokens.css';
import '../../styles/comparison-charts.css';

const data: BaftBulletBand[] = [
  {
    "label": "ضعیف",
    "end": 40,
    "tone": "low"
  },
  {
    "label": "متوسط",
    "end": 70,
    "tone": "medium"
  },
  {
    "label": "خوب",
    "end": 100,
    "tone": "high"
  }
];

export function BulletChartDemo() {
  return <div lang="fa" dir="rtl"><BaftBulletChart label="عملکرد تحویل" locale="fa" bands={data} value={72} target={80}/></div>;
}
