import {useState} from 'react';
import {Button, WidgetShell} from '../../react';
import '../../styles/tokens.css';
import '../../styles/react.css';

const number = new Intl.NumberFormat('fa-IR');

export function WidgetShellDemo() {
  const [reads, setReads] = useState(0);

  return (
    <div lang="fa" dir="rtl" data-example="widget-shell" style={{minInlineSize: 0, overflowWrap: 'anywhere', lineHeight: 1.65}}>
      <WidgetShell
        title="گزارش آماده‌سازی مرسوله‌ها برای تحویل به پیک در نوبت بعدازظهر انبار مرکزی تهران"
        subtitle="در این گزارش آزمایشی، بسته‌های آمادهٔ تحویل و بسته‌های منتظر بازبینی جداگانه نشان داده می‌شوند تا تیم ارسال پیش از رسیدن پیک بداند کدام مرسوله‌ها هنوز به پیگیری نیاز دارند."
        actions={
          <Button variant="secondary" size="lg" style={{justifySelf: 'start'}} onClick={() => setReads(count => count + 1)}>
            بازخوانی گزارش نمونه
          </Button>
        }
        footer={<p className="bf-support" role="status">تعداد بازخوانی‌های محلی: {number.format(reads)}</p>}
      >
        <p style={{margin: 0}}>۳ بسته آمادهٔ تحویل‌اند و ۲ بسته هنوز به بازبینی برچسب مقصد نیاز دارند.</p>
      </WidgetShell>
    </div>
  );
}
