import React, { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import {BaftAppShell} from '../react/shell';
import {
  FormField,
  Input,
  Choice,
  Select,
  ActionCard,
  WidgetShell,
  type State,
} from "../react/primitives";
import "../styles/tokens.css";
import "../styles/react.css";
import "./workbench.css";
import { DispatchControls } from './dispatch-controls';
import '../styles/presentation.css';
import '../styles/calendar.css';
import '../styles/fields.css';
import '../styles/shell.css';
import '../styles/feedback.css';
import '../styles/error-summary.css';
import '../styles/record-views.css';
import '../styles/accordion.css';
import '../styles/skeleton.css';
import '../styles/indicators.css';
import { OrderGrid } from "./order-grid";
import "../styles/colony.css";
import {palettes, normalizePalette} from './palettes';
import {normalizeDirection, normalizeFont, normalizeTheme, readAppearance, saveAppearancePreference, type AppearancePreferences} from './appearance';

import {componentCount} from './component-catalog';
import {GetStarted} from './get-started';
import {AngularQuickStart} from './angular-quick-start';
import {OrderSnapshot} from './order-snapshot';
import {featuredOrder, orderStatuses, type OrderStatus} from './demo-data';
import {OrderDashboard} from './order-dashboard';
import {activePageHref, ordersHref, pageHref, routeFromHash, routeTitle, sidebarForRoute, siteLinks} from './routes';

const Gallery = lazy(async () => {
  const [{Gallery}] = await Promise.all([import('./gallery'), import('../styles/editor.css')]);
  return {default: Gallery};
});
const TextEditor = lazy(async () => {
  const [{BaftTextEditor}] = await Promise.all([import('../react/editor'), import('../styles/editor.css')]);
  return {default: BaftTextEditor};
});
// Keep the quick-start example on the public barrel without adding it to the initial route.
const ReactQuickStart = lazy(() => import('./react-quick-start').then(({ReactQuickStart}) => ({default: ReactQuickStart})));

function subscribeToHash(changed: () => void) {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
}
const readHash = () => window.location.hash;

type OrderFilters = {filter: string; marked: boolean};
const blankOrderFilters: OrderFilters = {filter: '', marked: false};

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
  const [appearance, setAppearance] = useState(readAppearance);
  const {palette, theme, font, direction} = appearance;
  const [state, set] = useState<State>('ready');
  // Keep searches in one view from silently narrowing another view's results.
  const [orderFilters, setOrderFilters] = useState<Partial<Record<OrderStatus | 'all', OrderFilters>>>({});
  const status = route.page === 'orders' ? route.status : undefined;
  const orderView = status ?? 'all';
  const {filter, marked} = orderFilters[orderView] ?? blankOrderFilters;
  const updateOrderFilters = (next: Partial<OrderFilters>) => setOrderFilters(previous => ({
    ...previous, [orderView]: {...(previous[orderView] ?? blankOrderFilters), ...next},
  }));
  function clearOrderFilters() {
    setOrderFilters(previous => ({...previous, [orderView]: blankOrderFilters, all: blankOrderFilters}));
    if (status) window.location.hash = ordersHref();
  }
  function updateAppearance<K extends keyof AppearancePreferences>(key: K, value: AppearancePreferences[K]) {
    setAppearance(previous => ({...previous, [key]: value}));
    saveAppearancePreference(key, value);
  }
  return (
    <div className="ref-app" lang="fa" dir={direction} style={font === 'system' ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <BaftAppShell groups={sidebar?.groups} currentRoute={currentHref} navigationLabel={sidebar?.label} palette={palette}
        theme={theme} onThemeChange={value => updateAppearance('theme', value)}
        brand={<strong className="ref-brand">بافت <bdi lang="en">UI</bdi></strong>}
        toolbar={<nav aria-label="بخش‌های سایت" className="ref-site-nav">
          {siteLinks.map(({href, label}) => <a key={href} href={href} aria-current={href === currentHref ? 'page' : undefined}>{label}</a>)}
        </nav>}
        accountActions={<a className="ref-appearance-link" href={pageHref('settings')} aria-current={page === 'settings' ? 'page' : undefined}>
          تنظیمات ظاهر
        </a>}>
        <article className="ref-content">
          {page === 'home' ? <section className="ref-landing" aria-labelledby="ref-landing-title">
            <div className="ref-landing-copy">
              <h1 id="ref-landing-title" ref={heading} tabIndex={-1}>{title}</h1>
              <p className="ref-landing-intro">بافت، کتابخانه‌ای برای ساخت رابط‌های فارسی و راست‌به‌چپ با <bdi lang="en">React</bdi> و <bdi lang="en">Angular</bdi> است.</p>
              <p className="ref-landing-count"><strong>{componentCount.toLocaleString('fa')}</strong> کامپوننت <bdi lang="en">React</bdi> در کاتالوگ</p>
              <div className="ref-landing-actions">
                <a className="bf-button" data-variant="primary" data-size="lg" href={pageHref('get-started')}>شروع کار</a>
                <a className="ref-landing-demo" href={pageHref('demo')}>مشاهدهٔ دمو</a>
              </div>
            </div>
            <div className="ref-landing-preview"><OrderSnapshot order={featuredOrder} showDemoLink /></div>
          </section> : <h1 ref={heading} tabIndex={-1}>{title}</h1>}
          {page === 'get-started' && <GetStarted />}
          {page === 'get-started/angular' && <AngularQuickStart />}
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
          <Suspense fallback={<p role="status">در حال بارگیری صفحه…</p>}>
            {page === 'get-started/react' && <ReactQuickStart />}
            {page === 'gallery' && <Gallery />}
            {page === 'editor' && <TextEditor label="یادداشت سفارش" value={note} onChange={setNote} showCharacterCount />}
          </Suspense>
          {page === 'demo' && <OrderDashboard state={state} onRetry={() => set('ready')} />}
          {page === 'settings' && <div className="ref-settings">
            <WidgetShell title="ظاهر سایت"><div className="settings">
              <label>
                پالت رنگی
                <Select name="palette" value={palette} onChange={event => updateAppearance('palette', normalizePalette(event.target.value))}>
                  {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </Select>
              </label>
              <label>
                حالت نمایش
                <Select name="theme" value={theme} onChange={event => updateAppearance('theme', normalizeTheme(event.target.value))}>
                  <option value="light">روشن</option>
                  <option value="dark">تیره</option>
                </Select>
              </label>
              <label>
                جهت چیدمان
                <Select name="direction" value={direction} onChange={event => updateAppearance('direction', normalizeDirection(event.target.value))}>
                  <option value="rtl">راست‌به‌چپ</option>
                  <option value="ltr">چپ‌به‌راست</option>
                </Select>
              </label>
              <label>
                فونت فارسی
                <Select name="font" value={font} onChange={event => updateAppearance('font', normalizeFont(event.target.value))}>
                  <option value="vazir">وزیر</option>
                  <option value="system">فونت سیستم</option>
                </Select>
              </label>
            </div></WidgetShell>
            <WidgetShell title="پیش‌نمایش دمو"><div className="settings">
              <label>
                وضعیت داده‌ها
                <Select value={state} onChange={event => set(event.target.value as State)}>
                  {([['ready', 'آماده'], ['loading', 'در حال بارگذاری'], ['empty', 'خالی'], ['error', 'خطا']] as const)
                    .map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </Select>
              </label>
            </div></WidgetShell>
          </div>}
          {page === 'orders' && <>
          <WidgetShell title="فیلتر سفارش‌ها">
            <label className="ref-order-status-filter">
              وضعیت سفارش
              <Select name="order-status" value={status ?? ''} onChange={event => {
                const value = event.target.value as OrderStatus | '';
                window.location.hash = ordersHref(value || undefined);
              }}>
                <option value="">همهٔ وضعیت‌ها</option>
                {Object.entries(orderStatuses).map(([value, {label}]) => <option key={value} value={value}>{label}</option>)}
              </Select>
            </label>
            <FormField label="شماره سفارش" hint="برای نمونه ۱۰۲۴ را وارد کنید.">
              {(props) => (
                <Input
                  {...props}
                  value={filter}
                  onChange={(e) => updateOrderFilters({filter: e.target.value})}
                />
              )}
            </FormField>
            <label>
              <Choice
                checked={marked}
                onChange={(e) => updateOrderFilters({marked: e.target.checked})}
              />{" "}
              فقط سفارش‌های نشان‌شده
            </label>
            <ActionCard
              title="پاک کردن فیلترها"
              disabled={!filter && !marked && !status}
              onActivate={clearOrderFilters}
            />
          </WidgetShell>
          <OrderGrid key={orderView} filter={filter} marked={marked} status={status} state={state} /></>}
          <div hidden={page !== 'dispatch'}><DispatchControls /></div>
        </article>
      </BaftAppShell>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<ReferenceApp />);
