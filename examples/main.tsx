import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import {
  BaftAppShell, Button,
  FormField,
  Input,
  Choice,
  Select,
  StatCard,
  StatusBadge,
  ActionCard,
  WidgetShell,
  type State,
} from "../react";
import "../styles/tokens.css";
import "../styles/react.css";
import "./workbench.css";
import { DispatchControls } from './dispatch-controls';
import '../styles/components.css';
import { OrderGrid } from "./order-grid";
import "../styles/colony.css";
import {palettes, normalizePalette, readPalette, savePalette} from './palettes';

import {Gallery} from './gallery';
import {BaftTextEditor} from '../react';
import {activePageHref, pageHref, routeFromHash, routeTitle, sidebarForRoute, siteLinks} from './routes';

function subscribeToHash(changed: () => void) {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
}
const readHash = () => window.location.hash;

function ReferenceApp() {
  const [note, setNote] = useState('<p>یادداشت تحویل را اینجا بنویسید.</p>');
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const route = routeFromHash(hash);
  const {page} = route;
  const title = routeTitle(route);
  const currentHref = activePageHref(route);
  const sidebar = sidebarForRoute(route);
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(hash);
  useEffect(() => {
    document.title = `${title} | برنامهٔ مرجع بافت`;
    if (previous.current !== hash) { heading.current?.focus(); previous.current = hash; }
  }, [hash, title]);
  const [palette, setPalette] = useState(readPalette);
  const [dark, theme] = useState(false),
    [systemFont, setSystemFont] = useState(false),
    [rtl, dir] = useState(true),
    [state, set] = useState<State>("ready"),
    [filter, search] = useState(""),
    [marked, mark] = useState(false);
  return (
    <div className="ref-app" lang="fa" dir={rtl ? 'rtl' : 'ltr'} style={systemFont ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <BaftAppShell groups={sidebar?.groups} currentRoute={currentHref} navigationLabel={sidebar?.label} palette={palette}
        theme={dark ? 'dark' : 'light'} onThemeChange={value => theme(value === 'dark')}
        brand={<strong className="ref-brand">بافت <bdi lang="en">UI</bdi></strong>}
        toolbar={<nav aria-label="بخش‌های سایت" className="ref-site-nav">
          {siteLinks.map(({href, label}) => <a key={href} href={href} aria-current={href === currentHref ? 'page' : undefined}>{label}</a>)}
        </nav>}
        accountActions={<a className="ref-appearance-link" href={pageHref('settings')} aria-current={page === 'settings' ? 'page' : undefined}>
          تنظیمات ظاهر
        </a>}>
        <article className="ref-content">
          <h1 ref={heading} tabIndex={-1}>{title}</h1>
          {page === 'home' && <>
            <p className="ref-lead">بافت، کتابخانهٔ کامپوننت‌های راست‌به‌چپ برای React و Angular است.</p>
            <p><a href={pageHref('get-started')}>شروع کار</a> · <a href={pageHref('demo')}>مشاهدهٔ دمو</a> · <a href={pageHref('docs')}>مستندات</a></p>
          </>}
          {page === 'get-started' && <>
            <p className="ref-lead">راهنمای شروع کار از روی سورس در حال آماده‌سازی است.</p>
            <p><a href={pageHref('demo')}>باز کردن دموی بافت</a></p>
          </>}
          {page === 'docs' && <>
            <p className="ref-lead">مستندات کامپوننت‌ها در حال آماده‌سازی است. نمونه‌های زنده در گالری در دسترس‌اند.</p>
            <p><a href={pageHref('gallery')}>باز کردن گالری</a></p>
          </>}
          {route.page === 'doc-category' && <>
            <p className="ref-lead">راهنمای این دسته در حال آماده‌سازی است.</p>
            <p><a href={pageHref('docs')}>بازگشت به مستندات</a></p>
          </>}
          {route.page === 'doc-component' && <>
            <p className="ref-lead"><bdi lang="en" dir="ltr">{route.component.nameEn}</bdi></p>
            <p>راهنمای این کامپوننت در حال آماده‌سازی است. <a href={pageHref('gallery')}>نمونه‌ها را در گالری ببینید.</a></p>
          </>}
          {page === 'not-found' && <>
            <p className="ref-lead">این نشانی به صفحه یا کامپوننتی در بافت نمی‌رسد.</p>
            <p><a href={pageHref('home')}>بازگشت به خانه</a> · <a href={pageHref('docs')}>مستندات</a></p>
          </>}
          {page === 'gallery' && <Gallery/>}
          {page === 'editor' && <BaftTextEditor label="یادداشت سفارش" value={note} onChange={setNote} showCharacterCount/>}
          {page === 'demo' && <>
            <p className="ref-lead">سفارش‌ها را بررسی کنید و زمان تحویل آن‌ها را هماهنگ کنید.</p>
            <StatCard title="سفارش‌های نمونه" value="۴" unit="سفارش" state={state} onRetry={() => set('ready')}>
              <StatusBadge label="دادهٔ آزمایشی" tone="info" />
            </StatCard>
            <div className="ref-shortcuts">
              <ActionCard href="#/orders" title="پیگیری سفارش‌ها" description="جست‌وجو، مشاهدهٔ جزئیات و دریافت خروجی" />
              <ActionCard href="#/dispatch" title="هماهنگی ارسال" description="انتخاب زمان تحویل، مقصد و اطلاعات تماس" />
            </div>
          </>}
          {page === 'settings' && <WidgetShell title="ظاهر و پیش‌نمایش"><div className="settings">
          <Button
            variant="secondary"
            onClick={() => dir(!rtl)}
            aria-pressed={rtl}
          >
            چیدمان راست‌به‌چپ
          </Button>
          <label lang="fa" dir="rtl">
            تم رنگی
            <Select value={palette} onChange={event => {
              const next = normalizePalette(event.target.value);
              setPalette(next);
              savePalette(next);
            }}>
              {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </Select>
          </label>
          <label lang="fa" dir="rtl">
            فونت فارسی
            <Select value={systemFont ? 'system' : 'vazir'} onChange={e => setSystemFont(e.target.value === 'system')}>
              <option value="vazir">وزیر</option>
              <option value="system">فونت سیستم</option>
            </Select>
          </label>
          <label>
            وضعیت داده‌ها
            <Select
              value={state}
              onChange={(e) => set(e.target.value as State)}
            >
              {["ready", "loading", "empty", "error"].map((s) => (
                <option key={s} value={s}>{{ready:'آماده',loading:'در حال بارگذاری',empty:'خالی',error:'خطا'}[s]}</option>
              ))}
            </Select>
          </label>
          </div></WidgetShell>}
          {page === 'orders' && <>
          <WidgetShell title="فیلتر سفارش‌ها">
            <FormField label="شماره سفارش" hint="برای نمونه ۱۰۲۴ را وارد کنید.">
              {(props) => (
                <Input
                  {...props}
                  value={filter}
                  onChange={(e) => search(e.target.value)}
                />
              )}
            </FormField>
            <label>
              <Choice
                checked={marked}
                onChange={(e) => mark(e.target.checked)}
              />{" "}
              فقط سفارش‌های نشان‌شده
            </label>
            <ActionCard
              title="پاک کردن فیلترها"
              disabled={!filter && !marked}
              onActivate={() => {
                search("");
                mark(false);
              }}
            />
          </WidgetShell>
          <OrderGrid filter={filter} marked={marked} state={state} /></>}
          <div hidden={page !== 'dispatch'}><DispatchControls /></div>
        </article>
      </BaftAppShell>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<ReferenceApp />);
