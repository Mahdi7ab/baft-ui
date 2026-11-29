import {StatCard} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const readyOrders = new Intl.NumberFormat('fa-IR').format(24);

export function StatCardDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="stat-card" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <StatCard title="سفارش‌های آمادهٔ تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران" value={readyOrders} unit="سفارش">
        <p className="bf-support">
          این عدد در گزارش نمونه فقط سفارش‌هایی را می‌شمارد که بسته‌بندی آن‌ها کامل شده و برچسب مقصد دارند.
          سفارش‌های منتظر بسته‌بندی یا تحویل‌شده به پیک در این شمار نیستند.
        </p>
      </StatCard>
    </div>
  );
}
