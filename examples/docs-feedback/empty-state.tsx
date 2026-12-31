import {useState} from 'react';
import {BaftEmptyState} from '../../react';
import '../../styles/tokens.css';
import '../../styles/media.css';

export function EmptyStateDemo() {
  const [created, setCreated] = useState(false);
  return <div lang="fa" dir="rtl" data-example="empty-state">
    {created ? <p role="status">سفارش ساخته شد</p> : <BaftEmptyState title="هنوز سفارشی ثبت نشده" description="برای پیگیری ارسال، یک سفارش بسازید."
      primary={{label: 'ساخت سفارش'}} onPrimaryAction={() => setCreated(true)}/>}
  </div>;
}
