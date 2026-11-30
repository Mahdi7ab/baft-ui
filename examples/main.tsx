import React, { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import {BaftAppShell} from '../react/shell';
import {BaftMenu} from '../react/navigation/menu';
import {
  FormField,
  Input,
  Choice,
  Select,
  Button,
  WidgetShell,
} from "../react/primitives";
import "../styles/tokens.css";
import "../styles/react.css";
import "./workbench.css";
import baftMark from "./assets/baft-mark.svg?no-inline";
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
import '../styles/chart.css';
import { OrderGrid } from "./order-grid";
import {defaultQuery, type BaftGridQuery} from "../grid";
import "../styles/colony.css";
import {palettes, normalizePalette} from './palettes';
import {normalizeDirection, normalizeFont, normalizeTheme, readAppearance, saveAppearancePreference, type AppearancePreferences} from './appearance';

import {RefIcon} from './ref-icon';
import {GetStarted} from './get-started';
import {DocsCategory, DocsComponent, DocsIndex, useDocsSearch} from './docs';
import {DocsFrameworkProvider} from './docs-framework';
import {AngularQuickStart} from './angular-quick-start';
import {StudioLanding} from './studio-landing';
import {orderStatuses, sampleOrders, sampleShipments, type OrderStatus} from './demo-data';
import {OrderDashboard} from './order-dashboard';
import {useDemoScenario} from './demo-scenario';
import {DemoDataState, DemoScenarioControls} from './demo-scenario-controls';
import {scheduleShipment, type OrderOperations, type ShipmentDraft} from './shipment-scheduling';
import {activePageHref, ordersHref, pageHref, routeFromHash, sectionHref, routeTitle, sidebarForRoute, siteLinks} from './routes';

const DocsMaterialIcons = lazy(() => import('./docs-material-icons'));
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

const VueQuickStart = lazy(() => import('./vue-quick-start').then(({VueQuickStart}) => ({default: VueQuickStart})));

function subscribeToHash(changed: () => void) {
  window.addEventListener('hashchange', changed);
  return () => window.removeEventListener('hashchange', changed);
}
const readHash = () => window.location.hash;

type OrderView = {query: BaftGridQuery; marked: boolean};
const initialOrderView: OrderView = {query: defaultQuery(2), marked: false};
const initialOperations: OrderOperations = {orders: sampleOrders, shipments: sampleShipments};
const initialNote = '<p>یادداشت تحویل را اینجا بنویسید.</p>';

function ReferenceApp() {
  const [note, setNote] = useState(initialNote);
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const route = routeFromHash(hash);
  const {page} = route;
  const docsSearch = useDocsSearch(hash);
  const hasDocsSearch = page === 'docs' || page === 'doc-category' || page === 'doc-component';
  const title = routeTitle(route);
  const currentHref = activePageHref(route);
  const sidebar = sidebarForRoute(route);
  const heading = useRef<HTMLHeadingElement>(null);
  const orderSearch = useRef<HTMLInputElement>(null);
  const previous = useRef(hash);
  useEffect(() => {
    document.title = `${title} | برنامهٔ مرجع بافت`;
    if (previous.current !== hash) {
      const target = heading.current;
      const main = target?.closest('main');
      if (main) main.scrollTop = 0;
      target?.focus({preventScroll: true});
      previous.current = hash;
    }
  }, [hash, title]);
  const [appearance, setAppearance] = useState(readAppearance);
  const {palette, theme, font, direction} = appearance;
  const scenario = useDemoScenario();
  const {state} = scenario;
  const isOrderDemo = page === 'demo' || page === 'orders' || page === 'dispatch';
  const [operations, setOperations] = useState(initialOperations);
  function submitShipment(draft: ShipmentDraft) {
    const result = scheduleShipment(operations, draft);
    if (result.ok) setOperations(result.data);
    return result;
  }
  // Keep searches in one view from silently narrowing another view's results.
  const [orderViews, setOrderViews] = useState<Partial<Record<OrderStatus | 'all', OrderView>>>({});
  const status = route.page === 'orders' ? route.status : undefined;
  const orderView = status ?? 'all';
  const {query, marked} = orderViews[orderView] ?? initialOrderView;
  const hasFilters = Object.values(query.filters).some(Boolean);
  const updateOrderView = (next: Partial<OrderView>) => setOrderViews(previous => ({
    ...previous, [orderView]: {...(previous[orderView] ?? initialOrderView), ...next},
  }));
  function clearOrderFilters() {
    const clear = (view = initialOrderView) => ({marked: false, query: {...view.query, page: 0, filters: {}}});
    setOrderViews(previous => ({...previous, [orderView]: clear(previous[orderView]), all: clear(previous.all)}));
    if (status) window.location.hash = ordersHref();
    else orderSearch.current?.focus();
  }
  function resetDemo() {
    setOperations(initialOperations);
    setOrderViews({});
    setNote(initialNote);
    scenario.reset();
  }
  function recoverDemo() {
    scenario.recover();
    // The retry button disappears while loading; return focus to a stable heading.
    heading.current?.focus();
  }
  function updateAppearance<K extends keyof AppearancePreferences>(key: K, value: AppearancePreferences[K]) {
    setAppearance(previous => ({...previous, [key]: value}));
    saveAppearancePreference(key, value);
  }
  return (
    <div className="ref-app" data-page={page} data-poster={page === 'gallery' && new URLSearchParams(location.search).has('poster') || undefined}
      lang="fa" dir={direction} style={font === 'system' ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <BaftAppShell collapsibleNavigation groups={sidebar?.groups} currentRoute={currentHref} navigationLabel={sidebar?.label} palette={palette}
        theme={theme} onThemeChange={value => updateAppearance('theme', value)}
        brand={<strong className="ref-brand">
          <img className="ref-brand-mark" src={baftMark} alt="" width={32} height={32} />
          <span dir="rtl">بافت <bdi lang="en">UI</bdi></span>
        </strong>}
        toolbar={<>
          <BaftMenu label="بخش‌های سایت" className="ref-site-nav" orientation="horizontal" links={siteLinks}
            currentHref={currentHref} sectionHref={sectionHref(route)} />
          {hasDocsSearch && docsSearch.field}
        </>}
        accountActions={<a className="ref-appearance-link" href={pageHref('settings')} aria-current={page === 'settings' ? 'page' : undefined}>
          <RefIcon name="settings" />تنظیمات ظاهر
        </a>}>
        <article className="ref-content" data-page={page}>
          {page === 'home' ? <StudioLanding headingRef={heading} orders={operations.orders} /> : <h1 ref={heading} tabIndex={-1}>{title}</h1>}
          {page === 'get-started' && <GetStarted />}
          {page === 'get-started/angular' && <AngularQuickStart />}
          {page === 'docs' && <DocsIndex search={docsSearch} />}
          {route.page === 'doc-category' && <DocsCategory category={route.category} search={docsSearch} />}
          {route.page === 'doc-component' && <DocsComponent component={route.component} search={docsSearch} />}
          {page === 'not-found' && <>
            <p className="ref-lead">این نشانی به صفحه یا کامپوننتی در بافت نمی‌رسد.</p>
            <p className="ref-docs-resources"><a className="ref-icon-label" href={pageHref('home')}><RefIcon name="home" />بازگشت به خانه</a>
              <a className="ref-icon-label" href={pageHref('docs')}><RefIcon name="book" />مستندات</a></p>
          </>}
          <Suspense fallback={<p role="status">در حال بارگیری صفحه…</p>}>
            {page === 'get-started/react' && <ReactQuickStart />}
            {page === 'get-started/vue' && <VueQuickStart />}
            {page === 'docs/icons' && <DocsMaterialIcons />}
            {page === 'gallery' && <Gallery />}
            {page === 'editor' && <TextEditor label="یادداشت سفارش" value={note} onChange={setNote} showCharacterCount />}
          </Suspense>
          {isOrderDemo && <p className="ref-demo-announcement" role="status" aria-atomic="true">{scenario.announcement}</p>}
          {page === 'demo' && <>
            <p className="ref-lead ref-demo-intro">سفارش‌های نیازمند هماهنگی را پیدا کنید و ارسال‌ها را پیگیری کنید. همهٔ داده‌ها آزمایشی‌اند.</p>
            <DemoScenarioControls outcome={scenario.outcome} wasReset={scenario.wasReset} onOutcomeChange={scenario.setOutcome}
              onStart={scenario.start} onReset={resetDemo} />
            {state === 'ready' && <OrderDashboard data={operations} />}
          </>}
          {isOrderDemo && state !== 'ready' && <DemoDataState state={state} onRecover={recoverDemo} />}
          {page === 'settings' && <div className="ref-settings">
            <WidgetShell title="ظاهر سایت"><div className="settings">
              <label>
                <span className="ref-icon-label"><RefIcon name="palette" />پالت رنگی</span>
                <Select name="palette" value={palette} onChange={event => updateAppearance('palette', normalizePalette(event.target.value))}>
                  {Object.entries(palettes).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </Select>
              </label>
              <label>
                <span className="ref-icon-label"><RefIcon name={theme === 'dark' ? 'moon' : 'sun'} />حالت نمایش</span>
                <Select name="theme" value={theme} onChange={event => updateAppearance('theme', normalizeTheme(event.target.value))}>
                  <option value="light">روشن</option>
                  <option value="dark">تیره</option>
                </Select>
              </label>
              <label>
                <span className="ref-icon-label"><RefIcon name={direction === 'rtl' ? 'textRtl' : 'textLtr'} />جهت چیدمان</span>
                <Select name="direction" value={direction} onChange={event => updateAppearance('direction', normalizeDirection(event.target.value))}>
                  <option value="rtl">راست‌به‌چپ</option>
                  <option value="ltr">چپ‌به‌راست</option>
                </Select>
              </label>
              <label>
                <span className="ref-icon-label"><RefIcon name="font" />فونت فارسی</span>
                <Select name="font" value={font} onChange={event => updateAppearance('font', normalizeFont(event.target.value))}>
                  <option value="vazir">وزیر</option>
                  <option value="system">فونت سیستم</option>
                </Select>
              </label>
            </div></WidgetShell>
          </div>}
          {page === 'orders' && state === 'ready' && <>
            <WidgetShell title="فیلتر سفارش‌ها">
              <div className="ref-order-filters">
                <FormField label="شماره سفارش" hint="با رقم فارسی یا لاتین؛ مثل ۱۰۲۴ یا 1024.">
                  {props => <Input {...props} ref={orderSearch} name="order-number" type="search" inputMode="numeric"
                    dir="ltr" autoComplete="off" controlSize="lg"
                    value={query.filters.id ?? ''} onChange={event => updateOrderView({query: {
                      ...query, page: 0, filters: {...query.filters, id: event.target.value},
                    }})} />}
                </FormField>
                <FormField label="وضعیت سفارش">
                  {props => <Select {...props} name="order-status" controlSize="lg" value={status ?? ''} onChange={event => {
                    const value = event.target.value as OrderStatus | '';
                    window.location.hash = ordersHref(value || undefined);
                  }}>
                    <option value="">همهٔ وضعیت‌ها</option>
                    {Object.entries(orderStatuses).map(([value, {label}]) => <option key={value} value={value}>{label}</option>)}
                  </Select>}
                </FormField>
              </div>
              <div className="ref-order-filter-actions">
                <label><Choice name="marked-orders" checked={marked} onChange={event => updateOrderView({marked: event.target.checked, query: {...query, page: 0}})} />
                  فقط سفارش‌های نشان‌شده</label>
                <Button variant="secondary" disabled={!hasFilters && !marked && !status} onClick={clearOrderFilters}><RefIcon name="reset" />پاک کردن فیلترها</Button>
              </div>
            </WidgetShell>
            <OrderGrid key={orderView} data={operations} query={query} onQueryChange={next => updateOrderView({query: next})}
              marked={marked} status={status} />
          </>}
          {route.page === 'dispatch' && state === 'ready' && <DispatchControls key={hash} orderId={route.orderId}
            data={operations} onSchedule={submitShipment} />}
        </article>
      </BaftAppShell>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<DocsFrameworkProvider><ReferenceApp /></DocsFrameworkProvider>);
