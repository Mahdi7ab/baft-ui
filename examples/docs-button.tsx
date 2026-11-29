import {useState} from 'react';
import {Button} from '../react/primitives';
import type {ComponentGuide} from './docs-component-guide';

function ButtonExample() {
  const [count, setCount] = useState(0);

  return (
    <div className="ref-docs-button-example">
      <Button onClick={() => setCount(count => count + 1)}>افزایش شمارنده</Button>
      <span role="status">تعداد: {count.toLocaleString('fa')}</span>
    </div>
  );
}

const code = `import {useState} from 'react';
import {Button} from '../react';
import '../styles/tokens.css';
import '../styles/react.css';

export function ButtonExample() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Button onClick={() => setCount(count => count + 1)}>
        افزایش شمارنده
      </Button>
      <span role="status">تعداد: {count.toLocaleString('fa')}</span>
    </div>
  );
}`;

export const buttonGuide: ComponentGuide = {
  usage: <>برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از <code dir="ltr" lang="en">Button</code> استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است.</>,
  example: {preview: <ButtonExample />, code},
  api: [
    {name: 'variant', values: 'primary | secondary | ghost | danger', description: <>ظاهر دکمه را تعیین می‌کند؛ پیش‌فرض <code dir="ltr" lang="en">primary</code> است.</>},
    {name: 'size', values: 'sm | md | lg', description: <>اندازهٔ دکمه؛ پیش‌فرض <code dir="ltr" lang="en">md</code> است.</>},
    {name: 'type', values: 'button | submit | reset', description: <>نوع دکمه؛ پیش‌فرض <code dir="ltr" lang="en">button</code> است و فرم را ارسال نمی‌کند.</>},
    {name: 'onClick', values: 'event handler', description: 'تابعی که هنگام فعال‌کردن دکمه اجرا می‌شود.'},
    {name: 'loading', values: 'boolean', description: 'نشانگر انتظار را نمایش می‌دهد و تا پایان انتظار، دکمه را غیرفعال می‌کند.'},
    {name: 'disabled', values: 'boolean', description: 'فعال‌کردن دکمه را متوقف می‌کند.'},
    {name: 'fullWidth', values: 'boolean', description: 'دکمه را به پهنای ظرف آن گسترش می‌دهد.'},
  ],
  accessibility: <>متن دکمه را با نام عمل بنویسید، مثل «ثبت سفارش». اگر دکمه فقط آیکون دارد، نام عمل را با <code dir="ltr" lang="en">aria-label</code> مشخص کنید. دکمهٔ فعال با <kbd dir="ltr" lang="en">Enter</kbd> و <kbd dir="ltr" lang="en">Space</kbd> کار می‌کند.</>,
};
