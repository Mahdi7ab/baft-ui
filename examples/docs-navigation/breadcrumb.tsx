import {useState} from 'react';
import {BaftBreadcrumb, type BaftBreadcrumbItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/presentation.css';

// Use the current guide as a safe href for link actions the preview does not handle.
const guideHref = '#/docs/components/breadcrumb';
const items: readonly BaftBreadcrumbItem[] = [
  {label: 'پنل فروش', link: guideHref},
  {label: 'سفارش‌ها', link: guideHref},
  {label: 'ارسال‌های تهران', link: guideHref, disabled: true},
  {label: 'سفارش ۱۰۴۲', link: guideHref},
];

export function BreadcrumbDemo() {
  const [destination, setDestination] = useState('');

  return (
    <div lang="fa" dir="rtl" data-example="breadcrumb">
      <p>پیوندهای مسیر فقط مقصد را در همین پیش‌نمایش نشان می‌دهند. بخش «ارسال‌های تهران» در دسترس نیست.</p>
      <BaftBreadcrumb items={items} label="مسیر سفارش ۱۰۴۲" onItemClick={(item, event) => {
        event.preventDefault();
        setDestination(item.label);
      }} />
      <p role="status">{destination ? `مقصد انتخاب‌شده: ${destination}` : 'هنوز پیوندی انتخاب نشده است.'}</p>
    </div>
  );
}
