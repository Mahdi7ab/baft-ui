import {BaftBumpChart, type BaftRankSeries} from '../../react';
import '../../styles/tokens.css';
import '../../styles/bump-chart.css';
const periods = [
  "Q1",
  "Q2",
  "Q3",
  "Q4"
];
const series: BaftRankSeries[] = [
  {
    "label": "Web",
    "ranks": [
      2,
      1,
      3,
      2
    ]
  },
  {
    "label": "Store",
    "ranks": [
      1,
      2,
      1,
      1
    ]
  },
  {
    "label": "Phone",
    "ranks": [
      3,
      3,
      null,
      3
    ]
  }
];
export default function Example() {
  return <div lang="en" dir="ltr"><BaftBumpChart label="Channel rankings over time" locale="en" dir="ltr" periods={periods} series={series}/></div>;
}
