import {useId, useState} from 'react';
import {BaftTabs, type BaftTabItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

const tabs: readonly BaftTabItem[] = [
  {label: 'خلاصه', content: 'سفارش ۱۰۴۲ شامل ۳ بسته کاغذ است و آمادهٔ ارسال از انبار تهران است.'},
  {label: 'پرداخت', disabled: true, content: 'اطلاعات پرداخت در این نمونه در دسترس نیست.'},
  {label: 'ارسال', content: 'پیک امروز بین ساعت ۱۴ تا ۱۶ سفارش را از انبار تحویل می‌گیرد.'},
  {label: 'یادداشت‌ها', content: 'گیرنده درخواست کرده است پیک پیش از تحویل تماس بگیرد.'},
];

export function TabsDemo() {
  const idPrefix = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div lang="fa" dir="rtl" data-example="tabs">
      <p>جزئیات سفارش ۱۰۴۲ را در زبانه‌ها ببینید. زبانهٔ «پرداخت» در این نمونه در دسترس نیست.</p>
      <BaftTabs idPrefix={idPrefix} label="بخش‌های سفارش ۱۰۴۲" tabs={tabs}
        selectedIndex={selectedIndex} onSelectedIndexChange={setSelectedIndex} />
    </div>
  );
}
