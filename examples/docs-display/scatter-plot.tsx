import {BaftScatterPlot, type BaftScatterPoint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scatter-plot.css';

const points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
export default function ScatterPlotExample() {
  return <div lang="fa" dir="rtl"><BaftScatterPlot label="نمودار زمان و مسافت تحویل" locale="fa" xLabel="مسافت (کیلومتر)" yLabel="زمان (دقیقه)" points={points}/></div>;
}
