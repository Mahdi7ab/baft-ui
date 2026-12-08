import {StatCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const readyOrders = new Intl.NumberFormat('en-US').format(24);

export function StatCardDemo() {
  return (
    <div lang="en" dir="ltr" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <StatCard title="Orders ready for afternoon pickup at the central Tehran warehouse" value={readyOrders} unit="orders">
        <p className="bf-support">
          This sample report counts only packed orders with a destination label.
          It excludes orders awaiting packing or already handed to the courier.
        </p>
      </StatCard>
    </div>
  );
}
