import {BaftRadarChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/radar-chart.css';

const axes = [
  "طراحی",
  "دقت",
  "سرعت",
  "همکاری"
];
const series = [
  {
    "label": "تیم الف",
    "values": [
      85,
      70,
      80,
      75
    ]
  },
  {
    "label": "تیم ب",
    "values": [
      65,
      90,
      70,
      85
    ]
  }
];
export default function RadarChartExample() {
  return <BaftRadarChart label="مقایسهٔ مهارت‌ها" locale="fa" dir="rtl" axes={axes} series={series}/>;
}
