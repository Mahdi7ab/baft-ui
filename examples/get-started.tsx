import React from 'react';
import {SemanticColors} from './semantic-colors';
import {RefIcon} from './ref-icon';
import {pageHref} from './routes';

const commands = `git clone https://github.com/Mahdi7ab/baft-ui.git
cd baft-ui
npm ci
npm run dev`;

export function GetStarted() {
  return <div className="ref-guide">
    <p className="ref-lead">دموی بافت را اجرا کنید و مسیر استفاده از کامپوننت‌ها را برای پروژهٔ خود پیدا کنید.</p>

    <section aria-labelledby="quickstart-run">
      <h2 id="quickstart-run">اجرای دمو از روی سورس</h2>
      <p>به <bdi lang="en">Git</bdi>، <bdi lang="en">Node.js 24</bdi> و <bdi lang="en">npm</bdi> نیاز دارید. در ترمینال این دستورها را به‌ترتیب اجرا کنید:</p>
      <pre dir="ltr" lang="en"><code>{commands}</code></pre>
      <p>نشانی محلی را که <bdi lang="en">Vite</bdi> در ترمینال چاپ می‌کند باز کنید و از صفحهٔ خانه وارد دمو شوید. برای امتحان نسخه‌ای که اکنون باز است، <a href={pageHref('demo')}>به دموی بافت بروید</a>.</p>
    </section>

    <section aria-labelledby="quickstart-framework">
      <h2 id="quickstart-framework">استفاده در پروژهٔ خودتان</h2>
      <p>سورس بافت را به پروژه اضافه کنید و ورودی فریم‌ورک خود را انتخاب کنید. بافت به‌صورت بستهٔ <bdi lang="en">npm</bdi> منتشر نشده است.</p>
      <div className="ref-guide-frameworks bf-auto-grid">
        <div>
          <h3><bdi lang="en">React</bdi></h3>
          <p>دموی این مخزن با React ساخته شده است. در پروژهٔ React، کامپوننت‌ها را از <code dir="ltr">react/index.tsx</code> وارد کنید و استایل‌های <code dir="ltr">styles/tokens.css</code> و <code dir="ltr">styles/react.css</code> را بارگذاری کنید.</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/react')}><RefIcon name="next" directional />ساخت اولین فرم با React</a></p>
        </div>
        <div>
          <h3><bdi lang="en">Angular</bdi></h3>
          <p>بافت ورودی Angular دارد، اما این مخزن دموی جداگانهٔ Angular ندارد. کامپوننت‌های مستقل را از <code dir="ltr">angular/index.ts</code> وارد کنید و استایل‌های سراسری <code dir="ltr">styles/tokens.css</code> و <code dir="ltr">styles/angular-controls.css</code> را بارگذاری کنید.</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/angular')}><RefIcon name="next" directional />ساخت اولین فرم با Angular</a></p>
        </div>
        <div>
          <h3><bdi lang="en">Vue</bdi></h3>
          <p>در پروژهٔ Vue 3، کامپوننت‌ها را از <code dir="ltr">vue/index.ts</code> وارد کنید و استایل‌های <code dir="ltr">styles/vue.css</code> را بارگذاری کنید.</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/vue')}><RefIcon name="next" directional />ساخت اولین فرم با Vue</a></p>
        </div>
      </div>
    </section>
    <SemanticColors />
  </div>;
}
