import React from 'react';
import exampleSource from './angular-order-alerts.component.ts?raw';
import {RefIcon} from './ref-icon';
import {pageHref} from './routes';

const globalStyles = `@import '../baft-ui/styles/tokens.css';
@import '../baft-ui/styles/angular-controls.css';`;

export function AngularQuickStart() {
  return <div className="ref-guide">
    <p className="ref-lead">با یک کامپوننت مستقل، گزینهٔ دریافت اعلان سفارش را به فرم فارسی خود اضافه کنید.</p>

    <section aria-labelledby="angular-source">
      <h2 id="angular-source">وارد کردن سورس و استایل‌های سراسری</h2>
      <p>سورس بافت را با ساختار پوشه‌هایش در پروژهٔ <bdi lang="en">Angular</bdi> نگه دارید. کامپوننت‌ها و دایرکتیوها را از ورودی عمومی <code dir="ltr">angular/index.ts</code> وارد کنید، نه از فایل‌های داخلی آن‌ها.</p>
      <p>اگر پوشهٔ <code dir="ltr">baft-ui/</code> کنار <code dir="ltr">src/</code> است، این دو خط را به‌ترتیب در فایل سراسری <code dir="ltr">src/styles.css</code> بگذارید:</p>
      <pre dir="ltr" lang="en"><code>{globalStyles}</code></pre>
      <p>فایل اول توکن‌ها و فونت وزیر را بارگذاری می‌کند؛ فایل دوم ظاهر کنترل بومی <code dir="ltr">app-choice</code> را اضافه می‌کند. برای رابط فارسی، روی ظرف برنامه <code dir="ltr">lang="fa"</code> و <code dir="ltr">dir="rtl"</code> بگذارید.</p>
    </section>

    <section aria-labelledby="angular-first-form">
      <h2 id="angular-first-form">اولین فرم با ورودی بومی</h2>
      <p>نمونهٔ زیر از فایل <code dir="ltr">examples/angular-order-alerts.component.ts</code> خوانده می‌شود. <code dir="ltr">OrderAlertsComponent</code> را در آرایهٔ <code dir="ltr">imports</code> کامپوننت میزبان بگذارید و در قالب آن <code dir="ltr">{'<app-order-alerts />'}</code> را قرار دهید. اگر فایل نمونه را جابه‌جا می‌کنید، مسیر نسبی <code dir="ltr">../angular</code> را هم تغییر دهید.</p>
      <pre dir="ltr" lang="en"><code>{exampleSource.trimEnd()}</code></pre>
      <p><code dir="ltr">UiChoiceDirective</code> با <code dir="ltr">app-choice</code> روی همان ورودی بومی اعمال می‌شود. برچسب با قرار گرفتن ورودی درون <code dir="ltr">label</code> به آن متصل می‌ماند. فرم فقط انتخاب فعلی را نشان می‌دهد و درخواستی به سرور نمی‌فرستد.</p>
    </section>

    <p className="ref-guide-back"><a className="ref-icon-label" href={pageHref('get-started')}><RefIcon name="previous" directional />بازگشت به شروع کار</a></p>
  </div>;
}
