import {StatusBadge} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const orders = [
  {number: '۱۰۴۲', label: 'تحویل شد', tone: 'success'},
  {number: '۱۰۴۳', label: 'آمادهٔ ارسال', tone: 'info'},
  {number: '۱۰۴۴', label: 'در انتظار تأیید نشانی', tone: 'warning'},
  {number: '۱۰۴۵', label: 'ارسال ناموفق', tone: 'danger'},
  {number: '۱۰۴۶', label: 'هنوز برنامه‌ریزی نشده', tone: 'neutral'},
] as const;

const rowStyle = {
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
  gap: 'var(--ui-space-1) var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',
  borderBlockEnd: '1px solid var(--ui-border)',
} as const;

export function StatusBadgeDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="status-badge">
      <p>وضعیت ارسال سفارش‌های امروز</p>
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>
        {orders.map(({number, label, tone}) => (
          <div key={number} style={rowStyle}>
            <dt>سفارش <bdi>{number}</bdi></dt>
            <dd style={{margin: 0}}><StatusBadge label={label} tone={tone} /></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
