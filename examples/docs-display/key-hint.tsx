import {BaftKeyHint} from '../../react';
import '../../styles/tokens.css';
import '../../styles/indicators.css';

const shortcuts = [
  {label: 'ذخیرهٔ پیش‌نویس سفارش', keys: ['Ctrl', 'S']},
  {label: 'جست‌وجو در سفارش‌ها و محموله‌های بایگانی‌شده', keys: ['Ctrl', 'Shift', 'F']},
  {label: 'بستن پنجرهٔ جست‌وجو', keys: ['Esc']},
];

export function KeyHintDemo() {
  return (
    <div lang="fa" dir="rtl" data-example="key-hint">
      <p>این راهنما کلیدهای کار با سفارش‌ها را نشان می‌دهد. فشردن آن‌ها در این نمونه فرمانی اجرا نمی‌کند.</p>
      <ul style={{display: 'grid', gap: 'var(--ui-space-2)', paddingInlineStart: 'var(--ui-space-6)'}}>
        {shortcuts.map(({label, keys}) => <li key={label}><BaftKeyHint label={label} keys={keys} /></li>)}
      </ul>
    </div>
  );
}
