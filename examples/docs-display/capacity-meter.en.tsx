import {BaftCapacityMeter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

export function CapacityMeterDemo() {
  return (
    <div lang="en" dir="ltr" data-example="capacity-meter">
      <p>Before the courier arrives, compare the parcel count with the capacity of each warehouse area.</p>
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>
        <BaftCapacityMeter label="Ready-to-ship shelving (parcels)" value={72} max={120} />
        <BaftCapacityMeter label="Courier pickup area (parcels)" value={48} max={48} />
      </div>
      <p>The courier pickup area is full. Additional parcels stay on the shelves.</p>
    </div>
  );
}
