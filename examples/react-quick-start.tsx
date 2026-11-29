import React from 'react';
import FirstOrderForm from './first-order-form';
import formSource from './first-order-form.tsx?raw';
import {RefIcon} from './ref-icon';
import {pageHref} from './routes';

export function ReactQuickStart() {
  return <div className="ref-guide">
    <p className="ref-lead">با <bdi lang="en">FormField</bdi>، <bdi lang="en">Input</bdi> و <bdi lang="en">Button</bdi> یک فرم فارسی برای شمارهٔ سفارش بسازید.</p>

    <section aria-labelledby="react-source">
      <h2 id="react-source">وارد کردن سورس و استایل‌ها</h2>
      <p>سورس بافت را با همین ساختار پوشه‌ها به پروژهٔ <bdi lang="en">React</bdi> خود اضافه کنید. نمونهٔ <code dir="ltr">examples/first-order-form.tsx</code> از ورودی عمومی <code dir="ltr">react/index.tsx</code> استفاده می‌کند. اگر فایل نمونه را جابه‌جا می‌کنید، مسیرهای نسبی را هم تغییر دهید.</p>
      <p>اول <code dir="ltr">styles/tokens.css</code> را برای رنگ‌ها، فاصله‌ها و فونت وزیر و سپس <code dir="ltr">styles/react.css</code> را برای استایل کنترل‌ها وارد کنید. روی ظرف پروژهٔ فارسی، <code dir="ltr">lang="fa"</code> و <code dir="ltr">dir="rtl"</code> بگذارید.</p>
    </section>

    <section aria-labelledby="react-first-form">
      <h2 id="react-first-form">اولین فرم برچسب‌دار</h2>
      <p>در صفحهٔ خود <code dir="ltr">{'<FirstOrderForm />'}</code> را رندر کنید. در پیش‌نمایش زیر شمارهٔ سفارش را وارد کنید و «نمایش شماره» را بزنید. فرم درخواستی به سرور نمی‌فرستد.</p>
      <div className="ref-guide-preview"><FirstOrderForm /></div>
      <h3>کد همین نمونه</h3>
      <pre dir="ltr" lang="en"><code>{formSource.trimEnd()}</code></pre>
      <p>ویژگی‌های <code dir="ltr">attrs</code> را به <code dir="ltr">Input</code> بدهید تا برچسب و متن راهنما به ورودی وصل شوند و مرورگر اجباری بودن فیلد را بررسی کند.</p>
    </section>

    <p className="ref-guide-back"><a className="ref-icon-label" href={pageHref('get-started')}><RefIcon name="previous" directional />بازگشت به شروع کار</a></p>
  </div>;
}
