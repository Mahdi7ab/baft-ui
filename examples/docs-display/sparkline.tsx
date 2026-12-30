import {BaftSparkline} from '../../react';
import '../../styles/tokens.css';
import '../../styles/compact-components.css';

export function SparklineDemo() {
  return <div lang="fa" dir="rtl" data-example="sparkline">
    <BaftSparkline label="بازدید روزانه" locale="fa" values={[12, 16, null, 14, 21, 19, 26]}/>
  </div>;
}
