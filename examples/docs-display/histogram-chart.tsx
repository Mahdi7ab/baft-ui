import {BaftHistogramChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/histogram-chart.css';

const values = [8, 9, 10, 10, 11, 12, 13, 14, 14, 15, 17, 18, 21, 23, 26];
export default function HistogramChartExample() {
  return <div lang="fa" dir="rtl"><BaftHistogramChart label="توزیع زمان تحویل" locale="fa" values={values} binCount={5}/></div>;
}
