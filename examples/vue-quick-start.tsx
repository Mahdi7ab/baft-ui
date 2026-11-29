import React from 'react';
import code from './vue-order-search.vue?raw';
import {pageHref} from './routes';
import {VueMount} from './vue-mount';
import {OrderSearch} from './vue-order-search';

export function VueQuickStart() {
  return <div className="ref-guide">
    <p className="ref-lead">کامپوننت‌های بافت را در یک پروژهٔ Vue 3 با TypeScript استفاده کنید.</p>
    <section aria-labelledby="vue-install">
      <h2 id="vue-install">راه‌اندازی در Vue</h2>
      <p>سورس بافت را کنار برنامه قرار دهید و مسیرهای نمونه را متناسب با پروژه تغییر دهید. فایل <code dir="ltr">styles/vue.css</code> توکن‌ها و استایل‌های مشترک را بارگذاری می‌کند. برای رابط فارسی، <code dir="ltr">lang="fa" dir="rtl"</code> را روی ریشهٔ برنامه بگذارید.</p>
      <pre dir="ltr" lang="en"><code>{code}</code></pre>
    </section>
    <section aria-labelledby="vue-first-form">
      <h2 id="vue-first-form">پیش‌نمایش زندهٔ فرم</h2>
      <div className="ref-guide-preview"><VueMount component={OrderSearch} id="vue-order-form" /></div>
      <p><a href={pageHref('docs')}>دیدن کاتالوگ کامپوننت‌ها</a></p>
    </section>
    <p className="ref-guide-back"><a href={pageHref('get-started')}>بازگشت به شروع کار</a></p>
  </div>;
}
