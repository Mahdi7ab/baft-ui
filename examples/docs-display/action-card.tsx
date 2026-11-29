import {useState} from 'react';
import {ActionCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('fa-IR');

export function ActionCardDemo() {
  const [checks, setChecks] = useState(0);

  return (
    <div lang="fa" dir="rtl" data-example="action-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <ActionCard
        title="بررسی آمادگی بسته‌های سفارش ۱۰۴۲ برای تحویل به پیک در نوبت بعدازظهر"
        description="با انتخاب این کارت، نتیجهٔ بررسی سه بستهٔ کاغذ را در همین صفحه ببینید. این کار فقط روی دادهٔ نمونه انجام می‌شود و نه پیکی رزرو می‌کند و نه وضعیت سفارش را تغییر می‌دهد."
        onActivate={() => setChecks(count => count + 1)}
      />
      <p role="status" style={{margin: 'var(--ui-space-3) 0 0', color: 'var(--ui-text-muted)'}}>
        {checks === 0 ? 'هنوز بررسی انجام نشده است.' : `هر سه بسته آماده‌اند. تعداد بررسی‌ها: ${number.format(checks)}`}
      </p>
    </div>
  );
}
