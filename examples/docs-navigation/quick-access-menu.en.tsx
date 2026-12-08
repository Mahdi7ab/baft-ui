import {useId, useRef, useState, type MouseEvent} from 'react';
import {QuickAccessMenu, type QuickAccessItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/navigation.css';

export function QuickAccessMenuDemo() {
  const targetId = `quick-access-order-${useId()}`;
  const heading = useRef<HTMLHeadingElement>(null);
  const [showTracking, setShowTracking] = useState(false);
  const href = `#${targetId}`;
  const shortcuts: readonly QuickAccessItem[] = [
    {id: 'order', label: 'Order summary', href},
    {id: 'tracking', label: 'Show tracking code'},
    {id: 'report', label: 'Financial report (unavailable)', disabled: true},
  ];

  function followShortcut(event: MouseEvent<HTMLDivElement>) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== href) return;
    // Follow the demo's in-page link without changing the docs router's hash.
    event.preventDefault();
    if (event.type === 'click') heading.current?.focus();
  }

  return (
    <div lang="en" dir="ltr">
      <div onClick={followShortcut} onAuxClick={followShortcut}>
        <QuickAccessMenu title="Quick access" emptyLabel="No shortcuts" items={shortcuts} onAction={item => {
          if (item.id === 'tracking') setShowTracking(true);
        }} />
      </div>
      <h3 id={targetId} ref={heading} tabIndex={-1}>Sample order summary</h3>
      <p>Order 1028 for Maryam Kiani is on its way to Karaj.</p>
      <p role="status">
        {showTracking ? <>Sample tracking code: <bdi dir="ltr">BFT-1028</bdi></> : 'Find the tracking code in Quick access.'}
      </p>
    </div>
  );
}
