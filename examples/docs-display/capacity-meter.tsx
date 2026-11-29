import {BaftCapacityMeter} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

export function CapacityMeterDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="capacity-meter">
      <p>پیش از تحویل به پیک، تعداد بسته‌های موجود را با ظرفیت هر بخش انبار مقایسه کنید.</p>
      <div style={{display: 'grid', gap: 'var(--ui-space-4)', maxInlineSize: '28rem'}}>
        <BaftCapacityMeter label="قفسه‌های نگهداری سفارش‌های آمادهٔ ارسال (بسته)" value={72} max={120} />
        <BaftCapacityMeter label="جایگاه تحویل به پیک (بسته)" value={48} max={48} />
      </div>
      <p>جایگاه تحویل به پیک پر است؛ بسته‌های بعدی در قفسه می‌مانند.</p>
    </div>
  );
}
