import {BaftMetricChange} from '../../react';
import '../../styles/tokens.css';
import '../../styles/metric-duration.css';

export function MetricChangeDemo() {
  return <div lang="en" dir="ltr" data-example="metric-change">
    <BaftMetricChange value={112} previous={100} locale="en" caption="Compared with last month"/>
  </div>;
}
