import {BaftCountBadge} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const counts = [
  {label: 'سفارش‌های آمادهٔ ارسال', count: 12},
  {label: 'اعلان‌های خوانده‌نشده', count: 132, max: 99},
  {label: 'مرجوعی‌های در انتظار بررسی', count: 0, empty: 'موردی نیست'},
  {label: 'ارسال‌های ناموفق امروز', count: 0, showZero: true},
];

const rowStyle = {
  display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline',
  gap: '0 var(--ui-space-3)', paddingBlock: 'var(--ui-space-2)',
  borderBlockEnd: '1px solid var(--ui-border)',
} as const;

export function CountBadgeDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="count-badge">
      <p>شمار سفارش‌ها و اعلان‌ها در پنل عملیات</p>
      <dl style={{margin: 0, maxInlineSize: '25rem'}}>
        {counts.map(({label, count, max, showZero, empty}) => (
          <div key={label} style={rowStyle}>
            <dt>{label}</dt>
            <dd style={{margin: 0}}>
              <BaftCountBadge count={count} max={max} showZero={showZero} />
              {empty}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
