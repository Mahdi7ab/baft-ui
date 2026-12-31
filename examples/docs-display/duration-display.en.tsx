import {BaftDurationDisplay} from '../../react';
import '../../styles/tokens.css';
import '../../styles/metric-duration.css';

export function DurationDisplayDemo() {
  return <div lang="en" dir="ltr" data-example="duration-display">
    <BaftDurationDisplay seconds={3725} locale="en"/>
  </div>;
}
