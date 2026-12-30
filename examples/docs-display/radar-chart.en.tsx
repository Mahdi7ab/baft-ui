import {BaftRadarChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/radar-chart.css';

const axes = [
  "Design",
  "Accuracy",
  "Speed",
  "Collaboration"
];
const series = [
  {
    "label": "Team A",
    "values": [
      85,
      70,
      80,
      75
    ]
  },
  {
    "label": "Team B",
    "values": [
      65,
      90,
      70,
      85
    ]
  }
];
export default function RadarChartExample() {
  return <BaftRadarChart label="Skill comparison" locale="en" dir="ltr" axes={axes} series={series}/>;
}
