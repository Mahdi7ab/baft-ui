import {BaftScatterPlot, type BaftScatterPoint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/scatter-plot.css';

const points: readonly BaftScatterPoint[] = [{"x":2,"y":12},{"x":4,"y":19},{"x":6,"y":17},{"x":8,"y":28},{"x":10,"y":31}];
export default function ScatterPlotEnglishExample() {
  return <div lang="en" dir="ltr"><BaftScatterPlot label="Delivery time and distance" locale="en" xLabel="Distance (km)" yLabel="Time (minutes)" points={points}/></div>;
}
