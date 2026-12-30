import {BaftBoxPlot, type BaftBoxSummary} from '../../react';
import '../../styles/tokens.css';
import '../../styles/box-plot.css';

const summary: BaftBoxSummary = {min: 8, q1: 11, median: 14, q3: 18, max: 23, outliers: [26]};
export default function BoxPlotExample() {
  return <div lang="en" dir="ltr"><BaftBoxPlot label="Delivery time summary" locale="en" summary={summary}/></div>;
}
