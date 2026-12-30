import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="en" dir="ltr" data-example="sparkline">
    <BaftSparkline label="Daily visits" locale="en" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
