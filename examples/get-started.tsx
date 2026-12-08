import React from 'react';
import {SemanticColors} from './semantic-colors';
import {RefIcon} from './ref-icon';
import {pageHref} from './routes';

const commands = `git clone https://github.com/Mahdi7ab/baft-ui.git
cd baft-ui
npm ci
npm run dev`;

const englishColorPairs = [
  ['Primary action', 'For the main action button on a page', 'on-primary', 'primary'],
  ['Information', 'For a message that doesn’t require action', 'info', 'info-surface'],
  ['Success', 'To confirm that an action succeeded', 'success', 'success-surface'],
  ['Warning', 'For a situation that needs attention', 'warning', 'warning-surface'],
  ['Error', 'For a problem the user needs to fix', 'danger', 'danger-surface'],
] as const;

function EnglishSemanticColors() {
  return <section aria-labelledby="quickstart-colors">
    <h2 id="quickstart-colors">Choose colors by their role</h2>
    <p>In each example, the first token sets the text color and the second sets the background. Change the theme or palette in Appearance to preview these pairs.</p>
    <dl className="ref-token-pairs">{englishColorPairs.map(([label, use, ink, surface]) => (
      <div key={ink}>
        <dt><span style={{color: `var(--ui-${ink})`, backgroundColor: `var(--ui-${surface})`}}>{label}</span></dt>
        <dd>{use}<small dir="ltr"><code>--ui-{ink}</code> / <code>--ui-{surface}</code></small></dd>
      </div>
    ))}</dl>
  </section>;
}

export function GetStarted({english = false}: {english?: boolean} = {}) {
  const t = (en: string, fa: string) => english ? en : fa;
  return <div className="ref-guide" lang={t('en', 'fa')}>
    <p className="ref-lead">{t('Run the Baft demo and learn how to use the components in your own project.', 'دموی بافت را اجرا کنید و مسیر استفاده از کامپوننت‌ها را برای پروژهٔ خود پیدا کنید.')}</p>

    <section aria-labelledby="quickstart-run">
      <h2 id="quickstart-run">{t('Run the demo from source', 'اجرای دمو از روی سورس')}</h2>
      {english ? <p>You’ll need Git, Node.js 24, and npm. Run these commands in order in your terminal:</p> :
        <p>به <bdi lang="en">Git</bdi>، <bdi lang="en">Node.js 24</bdi> و <bdi lang="en">npm</bdi> نیاز دارید. در ترمینال این دستورها را به‌ترتیب اجرا کنید:</p>}
      <pre dir="ltr" lang="en"><code>{commands}</code></pre>
      {english ? <p>Open the local address Vite prints in your terminal, then launch the demo from the home page. To try the version you have open now, <a href={pageHref('demo')}>go to the Baft demo</a>.</p> :
        <p>نشانی محلی را که <bdi lang="en">Vite</bdi> در ترمینال چاپ می‌کند باز کنید و از صفحهٔ خانه وارد دمو شوید. برای امتحان نسخه‌ای که اکنون باز است، <a href={pageHref('demo')}>به دموی بافت بروید</a>.</p>}
    </section>

    <section aria-labelledby="quickstart-framework">
      <h2 id="quickstart-framework">{t('Use Baft in your own project', 'استفاده در پروژهٔ خودتان')}</h2>
      {english ? <p>Add the Baft source to your project and use the entry point for your framework. Baft is not published as an npm package.</p> :
        <p>سورس بافت را به پروژه اضافه کنید و ورودی فریم‌ورک خود را انتخاب کنید. بافت به‌صورت بستهٔ <bdi lang="en">npm</bdi> منتشر نشده است.</p>}
      <div className="ref-guide-frameworks bf-switcher">
        <div>
          <h3><bdi lang="en">React</bdi></h3>
          <p>{t('This repository’s demo is built with React. In a React project, import components from', 'دموی این مخزن با React ساخته شده است. در پروژهٔ React، کامپوننت‌ها را از')} <code dir="ltr">react/index.tsx</code> {t('and load', 'وارد کنید و استایل‌های')} <code dir="ltr">styles/tokens.css</code> {t('and', 'و')} <code dir="ltr">styles/react.css</code>{t('.', ' را بارگذاری کنید.')}</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/react')}><RefIcon name="next" directional />{t('Build your first form with React', 'ساخت اولین فرم با React')}</a></p>
        </div>
        <div>
          <h3><bdi lang="en">Angular</bdi></h3>
          <p>{t('Baft has an Angular entry point, but this repository doesn’t include a separate Angular demo. Import the standalone components from', 'بافت ورودی Angular دارد، اما این مخزن دموی جداگانهٔ Angular ندارد. کامپوننت‌های مستقل را از')} <code dir="ltr">angular/index.ts</code> {t('and load the global styles', 'وارد کنید و استایل‌های سراسری')} <code dir="ltr">styles/tokens.css</code> {t('and', 'و')} <code dir="ltr">styles/angular-controls.css</code>{t('.', ' را بارگذاری کنید.')}</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/angular')}><RefIcon name="next" directional />{t('Build your first form with Angular', 'ساخت اولین فرم با Angular')}</a></p>
        </div>
        <div>
          <h3><bdi lang="en">Vue</bdi></h3>
          <p>{t('In a Vue 3 project, import components from', 'در پروژهٔ Vue 3، کامپوننت‌ها را از')} <code dir="ltr">vue/index.ts</code> {t('and load', 'وارد کنید و استایل‌های')} <code dir="ltr">styles/vue.css</code>{t('.', ' را بارگذاری کنید.')}</p>
          <p><a className="ref-icon-label" href={pageHref('get-started/vue')}><RefIcon name="next" directional />{t('Build your first form with Vue', 'ساخت اولین فرم با Vue')}</a></p>
        </div>
      </div>
    </section>
    {english ? <EnglishSemanticColors /> : <SemanticColors />}
  </div>;
}
