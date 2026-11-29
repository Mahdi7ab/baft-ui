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
    {id: 'order', label: 'خلاصهٔ سفارش', href},
    {id: 'tracking', label: 'نمایش کد رهگیری'},
    {id: 'report', label: 'گزارش مالی (در دسترس نیست)', disabled: true},
  ];

  function followShortcut(event: MouseEvent<HTMLDivElement>) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (!(event.target instanceof Element) || event.target.closest('a')?.getAttribute('href') !== href) return;
    // Follow the demo's in-page link without changing the docs router's hash.
    event.preventDefault();
    if (event.type === 'click') heading.current?.focus();
  }

  return (
    <div lang="fa" dir="rtl">
      <div onClick={followShortcut} onAuxClick={followShortcut}>
        <QuickAccessMenu items={shortcuts} onAction={item => {
          if (item.id === 'tracking') setShowTracking(true);
        }} />
      </div>
      <h3 id={targetId} ref={heading} tabIndex={-1}>خلاصهٔ سفارش آزمایشی</h3>
      <p>سفارش ۱۰۲۸ برای مریم کیانی؛ در مسیر تحویل به کرج.</p>
      <p role="status">
        {showTracking ? <>کد رهگیری آزمایشی: <bdi dir="ltr">BFT-1028</bdi></> : 'کد رهگیری را از منوی دسترسی سریع ببینید.'}
      </p>
    </div>
  );
}
