import {BaftMetricChange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/metric-duration.css';

export function MetricChangeDemo() {
  return <div lang="fa" dir="rtl" data-example="metric-change">
    <BaftMetricChange value={112} previous={100} locale="fa" caption="نسبت به ماه قبل"/>
  </div>;
}
