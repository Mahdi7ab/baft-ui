import {ButtonExample} from './docs-button-example';
import reactSource from './docs-button-example.tsx?raw';
import angularSource from './docs-button-example.component.ts?raw';
import {DocsComponentGuide, type ComponentGuide} from './docs-component-guide';

const buttonGuide: ComponentGuide = {
  usage: <>برای انجام یک عمل، مثل ثبت فرم یا تغییر یک مقدار، از <code dir="ltr" lang="en">Button</code> استفاده کنید. برای رفتن به صفحه‌ای دیگر، لینک مناسب‌تر است.</>,
  example: {
    preview: <div className="ref-docs-button-example"><ButtonExample /></div>,
    snippets: [{framework: 'React', code: reactSource}, {framework: 'Angular', code: angularSource}],
  },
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

export function ButtonGuide() {
  return <DocsComponentGuide guide={buttonGuide} />;
}
