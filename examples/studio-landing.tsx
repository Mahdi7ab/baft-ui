import {useState, type FormEvent, type Ref} from 'react';
import {normalizeText} from '../grid/core';
import {Button, FormField, Input, StatusBadge} from '../react/primitives';
import {componentCount, type CatalogComponent} from './component-catalog';
import {featuredOrder, orderStatuses, type SampleOrder} from './demo-data';
import {componentHref, landingHeading, pageHref} from './routes';
import './studio-landing.css';

const examples = {
  React: {guide: 'get-started/react', file: 'order-search.tsx', code: `import { Button, Input } from '../react';

export const OrderSearch = () => (
  <form>
    <label htmlFor="order">شمارهٔ سفارش</label>
    <Input id="order" name="order"
      inputMode="numeric" required />
    <Button type="submit">جست‌وجوی سفارش</Button>
  </form>
);`},
  Angular: {guide: 'get-started/angular', file: 'order-search.component.html', code: `<form>
  <label for="order">شمارهٔ سفارش</label>
  <input id="order" name="order" app-input
    inputmode="numeric" required />
  <button app-button type="submit">
    جست‌وجوی سفارش
  </button>
</form>`},
  Vue: {guide: 'get-started/vue', file: 'OrderSearch.vue', code: `<script setup lang="ts">
import { Button, Input } from '../vue';
</script>

<template>
  <form>
    <label for="order">شمارهٔ سفارش</label>
    <Input id="order" name="order"
      inputmode="numeric" required />
    <Button type="submit">جست‌وجوی سفارش</Button>
  </form>
</template>`},
} as const;

type Framework = keyof typeof examples;
const frameworks = Object.keys(examples) as Framework[];
const highlights = [
  {id: 'data-grid', title: 'گرید داده', description: 'مرتب‌سازی، فیلتر و انتخاب ردیف'},
  {id: 'date-picker', title: 'تقویم جلالی', description: 'انتخاب تاریخ شمسی در فرم'},
  {id: 'text-editor', title: 'ویرایشگر متن', description: 'متن غنی با نوار ابزار'},
] as const satisfies readonly {id: CatalogComponent['id']; title: string; description: string}[];

function Arrow() {
  return <svg className="studio-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m6-6-6 6 6 6" /></svg>;
}

// React geometry: reactjs/react.dev, src/components/Logo.tsx (MIT).
// Angular geometry: angular/angular, adev/shared-docs/pipeline/shared/marked/test/docs-card/angular.svg (MIT).
function FrameworkIcon({framework}: {framework: Framework}) {
  if (framework === 'Vue') return (
    <svg className="studio-logo studio-logo-vue" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M0 2h5l7 12 7-12h5L12 22Z" />
      <path fill="var(--ui-text)" d="M5 2h4l3 5 3-5h4l-7 12Z" />
    </svg>
  );
  return framework === 'React' ? (
    <svg className="studio-logo studio-logo-react" viewBox="-10.7 -9.7 21.4 19.4" aria-hidden="true">
      <circle r="2" fill="currentColor" />
      <g stroke="currentColor" fill="none">
        <ellipse rx="10" ry="4.5" /><ellipse rx="10" ry="4.5" transform="rotate(60)" />
        <ellipse rx="10" ry="4.5" transform="rotate(120)" />
      </g>
    </svg>
  ) : (
    <svg className="studio-logo studio-logo-angular" viewBox="0 0 223 236" aria-hidden="true">
      <path fill="currentColor" d="m222.077 39.192-8.019 125.923L137.387 0l84.69 39.192Zm-53.105 162.825-57.933 33.056-57.934-33.056 11.783-28.556h92.301l11.783 28.556ZM111.039 62.675l30.357 73.803H80.681l30.358-73.803ZM7.937 165.115 0 39.192 84.69 0 7.937 165.115Z" />
    </svg>
  );
}

function StudioWorkbench({orders}: {orders: readonly SampleOrder[]}) {
  const [framework, setFramework] = useState<Framework>('React');
  const [result, setResult] = useState<SampleOrder | 'missing' | null>(null);
  const {file, code, guide} = examples[framework];
  const lines = code.split('\n');

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const number = normalizeText(new FormData(event.currentTarget).get('order')).trim();
    setResult(orders.find(order => normalizeText(order.id) === number) ?? 'missing');
  }

  return <section className="ref-landing-preview" aria-label="نمونه‌کد و پیش‌نمایش فرم">
    <div className="studio-toolbar">
      <div className="studio-frameworks" role="group" aria-label="فریم‌ورک نمونه‌کد">
        {frameworks.map(choice => <Button key={choice} className="studio-framework" variant="ghost" size="lg"
          aria-pressed={choice === framework} onClick={() => setFramework(choice)}>
          <FrameworkIcon framework={choice} /><bdi lang="en">{choice}</bdi>
        </Button>)}
      </div>
      <a className="studio-guide-link" href={pageHref(guide)}>
        راهنمای <bdi lang="en">{framework}</bdi> <Arrow />
      </a>
    </div>
    <div className="studio-panes">
      <div className="studio-live" dir="rtl">
        <h2>جست‌وجوی سفارش</h2>
        <p>پیش‌نمایش تعاملی با دادهٔ آزمایشی</p>
        <form onSubmit={search}>
          <FormField label="شمارهٔ سفارش" hint={`مثلاً ${featuredOrder.id}`} required>{attrs =>
            <Input {...attrs} name="order" inputMode="numeric" autoComplete="off" controlSize="lg"
              onChange={result ? () => setResult(null) : undefined} />
          }</FormField>
          <Button type="submit" size="lg">جست‌وجوی سفارش <Arrow /></Button>
          <div className="studio-result" role="status">
            {result === 'missing' ? `سفارشی با این شماره پیدا نشد. شمارهٔ ${featuredOrder.id} را امتحان کنید.` : result && <>
              <strong>{result.recipient}</strong><StatusBadge {...orderStatuses[result.status]} />
            </>}
          </div>
        </form>
      </div>
      <div className="studio-source">
        <p dir="ltr" lang="en">{file}</p>
        <pre dir="ltr" aria-label="نمونه‌کد کنترل‌های فرم"><code>{lines.map((line, i) => <span className="studio-code-line" key={i}>
          {line}{i < lines.length - 1 ? '\n' : ''}
        </span>)}</code></pre>
      </div>
    </div>
  </section>;
}

export function StudioLanding({headingRef, orders}: {headingRef: Ref<HTMLHeadingElement>; orders: readonly SampleOrder[]}) {
  return <>
    <section className="ref-landing" aria-labelledby="ref-landing-title">
      <div className="ref-landing-copy">
        <h1 id="ref-landing-title" ref={headingRef} tabIndex={-1}>{landingHeading.lead} <span>{landingHeading.accent}</span></h1>
        <p className="ref-landing-intro">بافت، مجموعه‌ای از کامپوننت‌های آماده برای ساخت رابط‌های فارسی و راست‌به‌چپ است؛ از یک فرم ساده تا داشبورد کامل.</p>
        <div className="ref-landing-actions">
          <a className="bf-button" data-variant="primary" data-size="lg" href={pageHref('get-started')}>شروع کار<Arrow /></a>
          <a className="bf-button" data-variant="secondary" data-size="lg" href={pageHref('demo')}>مشاهدهٔ دمو</a>
        </div>
        <p className="ref-landing-count"><strong>{componentCount.toLocaleString('fa')}</strong> کامپوننت در کاتالوگ بافت</p>
      </div>
      <StudioWorkbench orders={orders} />
    </section>
    <section className="studio-highlights" aria-labelledby="studio-highlights-title">
      <h2 id="studio-highlights-title">چند نمونه برای کشف بافت</h2>
      <ul>{highlights.map(({id, title, description}) => <li key={id}>
        <a href={componentHref(id)}><span><strong>{title}</strong><span>{description}</span></span><Arrow /></a>
      </li>)}</ul>
    </section>
  </>;
}
