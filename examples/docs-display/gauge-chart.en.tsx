import {BaftGaugeChart} from '../../react';
import '../../styles/tokens.css';
import '../../styles/gauge-chart.css';

export default function GaugeChartExample() {
  return <BaftGaugeChart label="Delivery performance" locale="en" dir="ltr" value={72} target={80} unit="%"/>;
}
