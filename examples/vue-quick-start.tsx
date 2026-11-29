import React from 'react';
import code from './vue-order-search.vue?raw';
import {RefIcon} from './ref-icon';
import {pageHref} from './routes';
import {VueMount} from './vue-mount';
import {OrderSearch} from './vue-order-search';

export function VueQuickStart() {
  return <div className="ref-guide">
    <p className="ref-lead">کامپوننت‌های بافت با Vue 3.0 تا 3.5 و TypeScript آزموده شده‌اند. Vue 2 پشتیبانی نمی‌شود.</p>
    <section aria-labelledby="vue-install">
      <h2 id="vue-install">راه‌اندازی در Vue</h2>
      <p>سورس بافت را کنار برنامه قرار دهید و مسیرهای نمونه را متناسب با پروژه تغییر دهید. فایل <code dir="ltr">styles/vue.css</code> توکن‌ها و استایل‌های مشترک را بارگذاری می‌کند. برای رابط فارسی، <code dir="ltr">lang="fa" dir="rtl"</code> را روی ریشهٔ برنامه بگذارید.</p>
      <p>اگر ابزار ساخت پروژهٔ قدیمی شما <code dir="ltr">&lt;script setup&gt;</code> را نمی‌شناسد، از <code dir="ltr">defineComponent</code> و <code dir="ltr">setup()</code> در یک <code dir="ltr">&lt;script&gt;</code> معمولی استفاده کنید.</p>
      <pre dir="ltr" lang="en"><code>{code}</code></pre>
    </section>
    <section aria-labelledby="vue-first-form">
      <h2 id="vue-first-form">پیش‌نمایش زندهٔ فرم</h2>
      <div className="ref-guide-preview"><VueMount component={OrderSearch} id="vue-order-form" /></div>
      <p><a href={pageHref('docs')}>دیدن کاتالوگ کامپوننت‌ها</a></p>
    </section>
    <p className="ref-guide-back"><a className="ref-icon-label" href={pageHref('get-started')}><RefIcon name="previous" directional />بازگشت به شروع کار</a></p>
  </div>;
}
