import {useState, type FormEvent, type Ref} from 'react';
import {normalizeText} from '../grid/core';
import {Button, FormField, Input, StatusBadge} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {useDocsFramework} from './docs-framework';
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

const highlights = [
  {id: 'data-grid', title: ['Data grid', 'گرید داده'], description: ['Sort, filter, and select rows', 'مرتب‌سازی، فیلتر و انتخاب ردیف']},
  {id: 'date-picker', title: ['Jalali calendar', 'تقویم جلالی'], description: ['Pick a Jalali date in a form', 'انتخاب تاریخ شمسی در فرم']},
  {id: 'text-editor', title: ['Text editor', 'ویرایشگر متن'], description: ['Edit rich text with a toolbar', 'متن غنی با نوار ابزار']},
] as const satisfies readonly {id: CatalogComponent['id']; title: readonly [string, string]; description: readonly [string, string]}[];

const englishStatuses: Record<SampleOrder['status'], string> = {
  'needs-scheduling': 'Awaiting shipment', 'ready-to-ship': 'Ready to ship', shipped: 'Shipped',
};

function StudioWorkbench({orders, english}: {orders: readonly SampleOrder[]; english: boolean}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const searchLabel = t('Search orders', 'جست‌وجوی سفارش');
  const {framework} = useDocsFramework();
  const [result, setResult] = useState<SampleOrder | 'missing' | null>(null);
  const {file, code, guide} = examples[framework];
  const lines = code.split('\n');

  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const number = normalizeText(new FormData(event.currentTarget).get('order')).trim();
    setResult(orders.find(order => normalizeText(order.id) === number) ?? 'missing');
  }

  return <section className="ref-landing-preview" aria-label={t('Code sample and form preview', 'نمونه‌کد و پیش‌نمایش فرم')}>
    <div className="studio-toolbar">
      <bdi lang="en">{framework}</bdi>
      <a className="studio-guide-link" href={pageHref(guide)}>
        {english ? <><bdi lang="en">{framework}</bdi> guide</> : <>راهنمای <bdi lang="en">{framework}</bdi></>} <RefIcon name="next" directional />
      </a>
    </div>
    <div className="studio-panes">
      <div className="studio-live" dir={english ? 'ltr' : 'rtl'}>
        <h2>{searchLabel}</h2>
        <p>{t('Interactive preview with sample data', 'پیش‌نمایش تعاملی با دادهٔ آزمایشی')}</p>
        <form onSubmit={search}>
          <FormField label={t('Order number', 'شمارهٔ سفارش')} hint={t(`For example, ${featuredOrder.id}`, `مثلاً ${featuredOrder.id}`)} required>{attrs =>
            <Input {...attrs} name="order" inputMode="numeric" autoComplete="off" controlSize="lg"
              onChange={result ? () => setResult(null) : undefined} />
          }</FormField>
          <Button type="submit" size="lg"><RefIcon name="search" />{searchLabel}</Button>
          <div className="studio-result" role="status">
            {result === 'missing' ? t(`No order found with that number. Try ${featuredOrder.id}.`,
              `سفارشی با این شماره پیدا نشد. شمارهٔ ${featuredOrder.id} را امتحان کنید.`) : result && <>
              <strong lang="fa" dir="rtl">{result.recipient}</strong>
              <StatusBadge tone={orderStatuses[result.status].tone} label={t(englishStatuses[result.status], orderStatuses[result.status].label)} />
            </>}
          </div>
        </form>
      </div>
      <div className="studio-source">
        <p dir="ltr" lang="en">{file}</p>
        <pre dir="ltr" aria-label={t('Form controls code sample', 'نمونه‌کد کنترل‌های فرم')}><code lang="fa">{lines.map((line, i) => <span className="studio-code-line" key={i}>
          {line}{i < lines.length - 1 ? '\n' : ''}
        </span>)}</code></pre>
      </div>
    </div>
  </section>;
}

export function StudioLanding({headingRef, orders, english = false}: {
  headingRef: Ref<HTMLHeadingElement>; orders: readonly SampleOrder[]; english?: boolean;
}) {
  const t = (en: string, fa: string) => english ? en : fa;
  const lang = t('en', 'fa');
  return <>
    <section className="ref-landing" lang={lang} aria-labelledby="ref-landing-title">
      <div className="ref-landing-copy">
        <h1 id="ref-landing-title" ref={headingRef} tabIndex={-1}>{t('From code to', landingHeading.lead)} <span>{t('Persian interfaces', landingHeading.accent)}</span></h1>
        <p className="ref-landing-intro">{t('Baft offers ready-to-use components for building Persian and right-to-left interfaces, from a simple form to a full dashboard.',
          'بافت، مجموعه‌ای از کامپوننت‌های آماده برای ساخت رابط‌های فارسی و راست‌به‌چپ است؛ از یک فرم ساده تا داشبورد کامل.')}</p>
        <div className="ref-landing-actions">
          <a className="bf-button" data-variant="primary" data-size="lg" href={pageHref('get-started')}>{t('Get started', 'شروع کار')}<RefIcon name="next" directional /></a>
          <a className="bf-button" data-variant="secondary" data-size="lg" href={pageHref('demo')}><RefIcon name="play" />{t('View demo', 'مشاهدهٔ دمو')}</a>
        </div>
        <p className="ref-landing-count"><strong>{componentCount.toLocaleString(lang)}</strong> {t('components in the Baft catalog', 'کامپوننت در کاتالوگ بافت')}</p>
      </div>
      <StudioWorkbench orders={orders} english={english} />
    </section>
    <section className="studio-highlights" lang={lang} aria-labelledby="studio-highlights-title">
      <h2 id="studio-highlights-title">{t('Explore Baft components', 'چند نمونه برای کشف بافت')}</h2>
      <ul>{highlights.map(({id, title, description}) => <li key={id}>
        <a href={componentHref(id)}><span><strong>{t(title[0], title[1])}</strong><span>{t(description[0], description[1])}</span></span><RefIcon name="next" directional /></a>
      </li>)}</ul>
    </section>
    <p><a className="bf-button" data-variant="secondary" href="#/baft-admin">{t('Open BaftAdmin', 'ورود به BaftAdmin')}</a></p>
  </>;
}
