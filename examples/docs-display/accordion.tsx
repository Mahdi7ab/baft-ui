import {BaftAccordion, type BaftAccordionItem} from '../../react';
import '../../styles/tokens.css';
import '../../styles/accordion.css';

const items: readonly BaftAccordionItem[] = [
  {
    id: 'courier-note',
    label: 'هماهنگی با نگهبانی و راهنمای ورود پیک به محل تحویل سفارش',
    content: 'اگر پیک از ورودی اصلی می‌رسد، نگهبانی او را به درِ بارگیری در ضلع شرقی ساختمان راهنمایی می‌کند. گیرنده خواسته است پیک پیش از ورود تماس بگیرد تا برای تحویل گرفتن بسته‌ها به بارانداز بیاید.',
  },
  {
    id: 'receipt-note',
    label: 'ثبت رسید پس از تحویل',
    content: 'پس از تحویل بسته‌ها، نام تحویل‌گیرنده و ساعت تحویل را روی رسید بنویسید. یک نسخه از رسید نزد گیرنده می‌ماند.',
  },
];
const defaultOpenIds = ['courier-note'];

export function AccordionDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="accordion">
      <p style={{marginBlock: '0 var(--ui-space-3)'}}>
        نوبت تحویل سفارش <bdi dir="ltr">ORD-1042</bdi>: ۴ آذر، ساعت ۱۴ تا ۱۶
      </p>
      <BaftAccordion label="یادداشت‌های تحویل سفارش" items={items} defaultOpenIds={defaultOpenIds} />
    </div>
  );
}
