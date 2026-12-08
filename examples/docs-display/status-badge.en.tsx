import {StatusBadge} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const orders = [
  {number: '1042', label: 'Delivered', tone: 'success'},
  {number: '1043', label: 'Ready to ship', tone: 'info'},
  {number: '1044', label: 'Awaiting address confirmation', tone: 'warning'},
  {number: '1045', label: 'Delivery failed', tone: 'danger'},
  {number: '1046', label: 'Not yet scheduled', tone: 'neutral'},
] as const;

const rowStyle = {
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',
  borderBlockEnd: '1px solid var(--ui-border)',
} as const;

export function StatusBadgeDemo() {
  return (
    <div lang="en" dir="ltr" data-example="status-badge">
      <p>Shipping status for today’s orders</p>
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>
        {orders.map(({number, label, tone}) => (
          <div key={number} style={rowStyle}>
            <dt>Order <bdi>{number}</bdi></dt>
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
