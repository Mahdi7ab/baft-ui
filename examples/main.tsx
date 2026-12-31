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
import "../styles/layout.css";
import "./workbench.css";
import baftMark from "./assets/baft-mark.svg?no-inline";
import { DispatchControls } from './dispatch-controls';
import '../styles/presentation.css';
import '../styles/calendar.css';
import '../styles/carousel.css';
import '../styles/fields.css';
import '../styles/entry-controls.css';
import '../styles/accessibility.css';
import '../styles/shell.css';
import '../styles/feedback.css';
import '../styles/error-summary.css';
import '../styles/record-views.css';
import '../styles/accordion.css';
import '../styles/skeleton.css';
import '../styles/indicators.css';
import '../styles/chart.css';
import '../styles/range-slider.css';
import '../styles/waterfall-chart.css';
import '../styles/comparison-charts.css';
import '../styles/histogram-chart.css';
import '../styles/box-plot.css';
import '../styles/scatter-plot.css';
import '../styles/pareto-chart.css';
import '../styles/gantt-chart.css';
import '../styles/kanban-board.css';
import '../styles/calendar-heatmap.css';
import '../styles/checklist.css';
import '../styles/gauge-chart.css';
import '../styles/agenda.css';
import '../styles/treemap.css';
import '../styles/candlestick-chart.css';
import '../styles/org-chart.css';
import '../styles/schedule-calendar.css';
import '../styles/command-palette.css';
import '../styles/tree-select.css';
import '../styles/filter-builder.css';
import '../styles/pivot-table.css';
import '../styles/cohort-table.css';
import '../styles/bump-chart.css';
import '../styles/availability-picker.css';
import '../styles/password-requirements.css';
import '../styles/date-range-presets.css';
import '../styles/time-zone-picker.css';
import '../styles/scheduling-inputs.css';
import '../styles/text-display.css';
import '../styles/media.css';
import '../styles/image-compare.css';
import '../styles/copy-field.css';
import '../styles/selection-highlights.css';
import '../styles/metric-duration.css';
import '../styles/contrast-lollipop.css';
import '../styles/sync-slope.css';
import '../styles/inbox-dumbbell.css';
import '../styles/outline-band.css';
import '../styles/diverging-bar-chart.css';
import '../styles/radar-chart.css';
import '../styles/sankey-chart.css';
import '../styles/comparison-table.css';
import '../styles/search-input.css';
import '../styles/rating-distribution.css';
import '../styles/rating.css';
import '../styles/heatmap.css';
import '../styles/tree-view.css';
import '../styles/code-block.css';
import '../styles/diff-viewer.css';
import '../styles/file-list.css';
import '../styles/avatar-group.css';
import '../styles/action-bar.css';
import '../styles/compact-components.css';
import '../styles/split-pane.css';
import '../styles/controls-extra.css';
import '../styles/extra-components.css';
import { OrderGrid } from "./order-grid";
import {OrderPrintAction, OrderPrintReport} from './order-print';
import {defaultQuery, type BaftGridQuery} from "../grid";
import "../styles/colony.css";
import {hasSavedDirection, readAppearance, resetAppearance, saveAppearancePreference, type AppearancePreferences} from './appearance';
import {appearanceTitle, AppearanceDialog, AppearancePanel} from './appearance-panel';

import {RefIcon} from './ref-icon';
import {GetStarted} from './get-started';
import {DocsCategory, DocsComponent, DocsIndex, useDocsSearch} from './docs';
import {DocsFrameworkProvider, DocsFrameworkSelect} from './docs-framework';
import {AngularQuickStart} from './angular-quick-start';
import {StudioLanding} from './studio-landing';
import {orderStatuses, sampleOrders, sampleShipments, type OrderStatus} from './demo-data';
import {OrderDashboard} from './order-dashboard';
import {useDemoScenario} from './demo-scenario';
import {DemoDataState, DemoScenarioControls} from './demo-scenario-controls';
import {scheduleShipment, type OrderOperations, type ShipmentDraft} from './shipment-scheduling';
import {activePageHref, ordersHref, pageHref, routeFromHash, sectionHref, routeTitle, sidebarForRoute} from './routes';

import {localizedSiteLinks, readAppLanguage, saveAppLanguage, workspaceSidebar, workspaceSiteLinks, type AppLanguage} from './workspace-navigation';
import {orderStatusLabel} from './operational-localization';
import {englishEditorLabels} from './editor-labels';
import {AppLauncher, WorkspaceProfile} from './app-launcher';

import {driveHref} from './drive-model';

const AdminWorkspace = lazy(() => import('./admin-workspace'));
const DriveWorkspace = lazy(() => import('./drive-workspace'));
const DocsLayout = lazy(() => import('./docs-layout'));
const DocsTokens = lazy(() => import('./docs-tokens'));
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
const defaultNote = (english: boolean) => english ? '<p>Write your delivery note here.</p>' : '<p>یادداشت تحویل را اینجا بنویسید.</p>';

function ReferenceApp() {
  const [componentQuery, setComponentQuery] = useState('');
  const [driveCreateRequest, requestDriveCreate] = useState(0);
  const [driveQuery, setDriveQuery] = useState('');
  const [queueQuery, setQueueQuery] = useState('');
  const workspaceSearch = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState<string>();
  const [language, setLanguage] = useState(() => readAppLanguage(new URLSearchParams(location.search)));
  const english = language === 'en';
  function updateLanguage(next: AppLanguage) {
    saveAppLanguage(next);
    setLanguage(next);
  }
  const hash = useSyncExternalStore(subscribeToHash, readHash);
  const route = routeFromHash(hash);
  const {page} = route;
  const docsSearch = useDocsSearch(hash, english);
  const hasDocsSearch = page === 'docs' || page === 'doc-category' || page === 'doc-component';
  const params = new URLSearchParams(location.search);
  const poster = page === 'gallery' && params.has('poster');
  const workspace = !poster;
  const showWorkspaceSearch = workspace && english && (page === 'demo' || page === 'gallery');
  const title = routeTitle(route, english);
  const operationsPage = page === 'demo' || page === 'orders' || page === 'dispatch' || page === 'editor';
  const t = (en: string, fa: string) => english ? en : fa;
  const currentHref = activePageHref(route);
  const sidebar = workspace && page === 'gallery' ? workspaceSidebar(true, english)
    : english && operationsPage ? workspaceSidebar(false, true) : sidebarForRoute(route, english) ??
      {label: english ? 'Workspace navigation' : 'منوی فضای کار', groups: [{label: english ? 'Baft UI' : 'بافت', links: workspaceSiteLinks(english)}]};
  const heading = useRef<HTMLHeadingElement>(null);
  const orderSearch = useRef<HTMLInputElement>(null);
  const previous = useRef(hash);
  const [appearanceDialogRoute, setAppearanceDialogRoute] = useState<string | null>(null);
  const appearanceOpen = appearanceDialogRoute === hash;
  useEffect(() => {
    document.title = `${title} | ${english ? 'Baft UI' : 'برنامهٔ مرجع بافت'}`;
    if (previous.current !== hash) {
      setAppearanceDialogRoute(null);
      const target = heading.current;
      const main = target?.closest('main');
      if (main) {
        main.scrollTop = 0;
        const layout = main.parentElement;
        // On very short screens the shell can also scroll to keep its content usable.
        if (layout && getComputedStyle(layout).overflowY === 'auto') {
          const contentNeedsScroll = main.offsetTop + main.offsetHeight > layout.clientHeight + 1;
          layout.scrollTop = contentNeedsScroll ? main.offsetTop : 0;
        }
      }
      target?.focus({preventScroll: true});
      previous.current = hash;
    }
  }, [hash, title, english]);
  const [appearance, setAppearance] = useState(readAppearance);
  const [directionExplicit, setDirectionExplicit] = useState(hasSavedDirection);
  const {palette, theme, font, direction, textSize, density} = appearance;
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
    setNote(undefined);
    setQueueQuery('');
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
    if (key === 'direction') setDirectionExplicit(true);
  }
  const activeDirection = english && !directionExplicit ? 'ltr' : direction;
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = activeDirection;
  }, [language, activeDirection]);
  const appearancePanel = {english, onLanguageChange: updateLanguage, preferences: {...appearance, direction: activeDirection}, onChange: updateAppearance, onReset: () => {
    setAppearance(resetAppearance());
    setDirectionExplicit(false);
  }};
  return (
    <div className="ref-app" data-text-size={textSize} data-density={density} data-page={page} data-poster={poster || undefined}
      lang={english ? 'en' : 'fa'} dir={activeDirection} style={font === 'system' ? {"--ui-font-fa": "system-ui, sans-serif"} as React.CSSProperties : undefined}>
      <BaftAppShell collapsibleNavigation desktopNavigationControl={workspace ? 'sidebar' : 'header'} groups={sidebar?.groups} currentRoute={currentHref} navigationLabel={sidebar?.label} palette={palette}
        skipLabel={english ? 'Skip to content' : undefined} themeLabel={english ? 'Display mode' : undefined}
        themeModeLabels={english ? {light: 'Light', dark: 'Dark', system: 'System'} : undefined}
        navigationModeLabels={english ? {open: 'Open navigation', icons: 'Show navigation icons', closed: 'Close navigation'} : undefined}
        theme={poster ? 'light' : theme} onThemeChange={value => updateAppearance('theme', value)}
        sidebarTop={route.page === 'drive' && (route.view === 'home' || route.view === 'my-drive') && !driveQuery.trim() &&
          <button type="button" className="ref-drive-new" aria-label={t('New folder', 'پوشهٔ جدید')} onClick={() => requestDriveCreate(n => n + 1)}>
            <span aria-hidden="true">+</span><span>{t('New', 'جدید')}</span>
          </button>}
        brand={<strong className="ref-brand">
          <img className="ref-brand-mark" src={baftMark} alt="" width={32} height={32} />
          {page === 'baft-admin' ? <span lang="en">BaftAdmin</span> : english ? <span>Baft UI</span> : <span dir="rtl">بافت <bdi lang="en">UI</bdi></span>}
        </strong>}
        toolbar={<>
          {!workspace && <BaftMenu label={t('Site sections', 'بخش‌های سایت')} className="ref-site-nav" orientation="horizontal" links={localizedSiteLinks(english)}
            currentHref={currentHref} sectionHref={sectionHref(route)} />}
          {showWorkspaceSearch && <label className="ref-library-search ref-drive-header-search">
            <RefIcon name="search" /><span className="bf-visually-hidden">{page === 'gallery' ? 'Search components' : 'Search shipping queue'}</span>
            <Input ref={workspaceSearch} type="search" value={page === 'gallery' ? componentQuery : queueQuery}
              placeholder={page === 'gallery' ? 'Search in components' : 'Search shipping queue'}
              onChange={event => (page === 'gallery' ? setComponentQuery : setQueueQuery)(event.target.value)} />
          </label>}
          {route.page === 'drive' && <div className="ref-library-search ref-drive-header-search ref-drive-search">
            <RefIcon name="search" /><span className="bf-visually-hidden">{t('Search in Drive', 'جست‌وجو در درایو')}</span>
            <Input aria-label={t('Search in Drive', 'جست‌وجو در درایو')} type="search" value={driveQuery} placeholder={t('Search in Drive', 'جست‌وجو در درایو')}
              onChange={event => setDriveQuery(event.target.value)} />
            <button type="button" onClick={() => { const chip = document.querySelector<HTMLElement>('#drive-filters summary'); chip?.focus(); chip?.click(); }}
              aria-label={t('Search filters', 'فیلترهای جست‌وجو')}><RefIcon path="M3 6h18M3 12h18M3 18h18M8 3v6m8 0v6m-6 0v6" /></button>
          </div>}
          {page === 'baft-admin' && <strong>{t('Simulation only', 'محیط آزمایشی')}</strong>}
          {hasDocsSearch && docsSearch.field}
        </>}
        accountActions={<>
          {workspace && <a className="ref-workspace-help ref-workspace-action" href={pageHref('docs')}
            aria-label={t('Help', 'راهنما')} title={t('Help', 'راهنما')}>
            <RefIcon path="M12 3a9 9 0 1 0 .01 0z M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3h.01" />
          </a>}
          {workspace && <DocsFrameworkSelect english={english} />}
          <Button variant="ghost" className={workspace ? 'ref-appearance-trigger ref-workspace-action' : 'ref-appearance-trigger'} aria-haspopup="dialog"
            aria-label={workspace ? t('Settings', 'تنظیمات') : undefined} title={workspace ? t('Settings', 'تنظیمات') : undefined}
            onClick={event => {
              // Native dialogs restore to the focused element, even on platforms that don't focus clicked buttons.
              event.currentTarget.focus({preventScroll: true});
              setAppearanceDialogRoute(hash);
            }}>
            <RefIcon name="settings" />{!workspace && t('Appearance', appearanceTitle)}
          </Button>
          {workspace && <React.Fragment key={hash}>
            <AppLauncher english={english} currentHref={currentHref} sectionHref={sectionHref(route)} />
            <WorkspaceProfile english={english} />
          </React.Fragment>}
        </>}>
        <article className="ref-content" data-page={page}>
          {page === 'home' ? <StudioLanding english={english} headingRef={heading} orders={operations.orders} /> : <h1 ref={heading} tabIndex={-1}>{title}</h1>}
          {page === 'get-started' && <GetStarted english={english} />}
          {page === 'get-started/angular' && <div lang="fa" dir="rtl"><AngularQuickStart /></div>}
          {page === 'docs' && <DocsIndex english={english} search={docsSearch} />}
          {route.page === 'doc-category' && <DocsCategory category={route.category} english={english} search={docsSearch} />}
          {route.page === 'doc-component' && <DocsComponent component={route.component} english={english} search={docsSearch} />}
          {page === 'not-found' && <>
            <p className="ref-lead">{t("This address doesn’t match a Baft page or component.", "این نشانی به صفحه یا کامپوننتی در بافت نمی‌رسد.")}</p>
            <p className="ref-docs-resources"><a className="ref-icon-label" href={pageHref('home')}><RefIcon name="home" />{t('Back to home', 'بازگشت به خانه')}</a>
              <a className="ref-icon-label" href={pageHref('docs')}><RefIcon name="book" />{t('Documentation', 'مستندات')}</a></p>
          </>}
          <Suspense fallback={<p role="status">{t('Loading page…', 'در حال بارگیری صفحه…')}</p>}>
            {page === 'get-started/react' && <div lang="fa" dir="rtl"><ReactQuickStart /></div>}
            {page === 'get-started/vue' && <div lang="fa" dir="rtl"><VueQuickStart /></div>}
            {page === 'docs/icons' && <div lang="fa" dir="rtl"><DocsMaterialIcons /></div>}
            {page === 'docs/tokens' && <div lang="fa" dir="rtl"><DocsTokens /></div>}
            {page === 'docs/layout' && <div lang="fa" dir="rtl"><DocsLayout /></div>}
            {route.page === 'baft-admin' && <AdminWorkspace view={route.view} english={english} />}
            {route.page === 'drive' && <DriveWorkspace view={route.view} folder={route.folder} english={english} search={driveQuery} createRequest={driveCreateRequest} onReset={() => setDriveQuery('')} />}
            {page === 'gallery' && <Gallery english={english} theme={poster ? 'light' : theme} search={showWorkspaceSearch ? {query: componentQuery, setQuery: setComponentQuery, focus: () => workspaceSearch.current?.focus()} : undefined} />}
            {page === 'editor' && <TextEditor label={t('Order note', 'یادداشت سفارش')} labels={english ? englishEditorLabels : undefined} value={note ?? defaultNote(english)} onChange={setNote} showCharacterCount />}
          </Suspense>
          {isOrderDemo && <p className="ref-demo-announcement bf-visually-hidden" role="status" aria-atomic="true">{english ? scenario.englishAnnouncement : scenario.announcement}</p>}
          {page === 'demo' && <>
            <p className="ref-lead ref-demo-intro">{t('Review orders awaiting shipment and track deliveries. All data is for demonstration.', 'سفارش‌های نیازمند هماهنگی را پیدا کنید و ارسال‌ها را پیگیری کنید. همهٔ داده‌ها آزمایشی‌اند.')}</p>
            <p className="ref-docs-resources"><a className="ref-icon-label" href={driveHref()}><RefIcon name="folder" />{t('Open Drive demo', 'باز کردن دموی درایو')}</a></p>
            <DemoScenarioControls english={english} outcome={scenario.outcome} wasReset={scenario.wasReset} onOutcomeChange={scenario.setOutcome}
              onStart={scenario.start} onReset={resetDemo} />
            {state === 'ready' && <OrderDashboard english={english} filter={english ? queueQuery : undefined} data={operations} />}
            <p><a className="bf-button" data-variant="secondary" href="#/baft-admin">{t('Open BaftAdmin', 'ورود به BaftAdmin')}</a></p>
          </>}
          {isOrderDemo && state !== 'ready' && <DemoDataState english={english} state={state} onRecover={recoverDemo} />}
          {page === 'settings' && <div className="ref-settings">
            <WidgetShell title={t('Site appearance', 'ظاهر سایت')}><AppearancePanel {...appearancePanel} /></WidgetShell>
          </div>}
          {page === 'orders' && state === 'ready' && <>
            <WidgetShell title={t('Order filters', 'فیلتر سفارش‌ها')}>
              <div className="ref-order-filters">
                <FormField label={t('Order number', 'شماره سفارش')} hint={t('Use Persian or Latin digits, such as ۱۰۲۴ or 1024.', 'با رقم فارسی یا لاتین؛ مثل ۱۰۲۴ یا 1024.')}>
                  {props => <Input {...props} ref={orderSearch} name="order-number" type="search" inputMode="numeric"
                    dir="ltr" autoComplete="off" controlSize="lg"
                    value={query.filters.id ?? ''} onChange={event => updateOrderView({query: {
                      ...query, page: 0, filters: {...query.filters, id: event.target.value},
                    }})} />}
                </FormField>
                <FormField label={t('Order status', 'وضعیت سفارش')}>
                  {props => <Select {...props} name="order-status" controlSize="lg" value={status ?? ''} onChange={event => {
                    const value = event.target.value as OrderStatus | '';
                    window.location.hash = ordersHref(value || undefined);
                  }}>
                    <option value="">{t('All statuses', 'همهٔ وضعیت‌ها')}</option>
                    {Object.entries(orderStatuses).map(([value]) => <option key={value} value={value}>{orderStatusLabel(value as OrderStatus, english)}</option>)}
                  </Select>}
                </FormField>
              </div>
              <div className="ref-order-filter-actions">
                <label><Choice name="marked-orders" checked={marked} onChange={event => updateOrderView({marked: event.target.checked, query: {...query, page: 0}})} />
                  {t('Marked orders only', 'فقط سفارش‌های نشان‌شده')}</label>
                <Button variant="secondary" disabled={!hasFilters && !marked && !status} onClick={clearOrderFilters}><RefIcon name="reset" />{t('Clear filters', 'پاک کردن فیلترها')}</Button>
              </div>
            </WidgetShell>
            <OrderPrintAction english={english} />
            <OrderGrid english={english} key={orderView} data={operations} query={query} onQueryChange={next => updateOrderView({query: next})}
              marked={marked} status={status} />
          </>}
          {page === 'orders' && state === 'empty' && <OrderPrintAction english={english} />}
          {route.page === 'dispatch' && state === 'ready' && <DispatchControls english={english} key={hash} orderId={route.orderId}
            data={operations} onSchedule={submitShipment} />}
        </article>
        {appearanceOpen && <AppearanceDialog {...appearancePanel} onClose={() => setAppearanceDialogRoute(null)} />}
      </BaftAppShell>
      {page === 'orders' && <OrderPrintReport english={english} orders={operations.orders} query={query} marked={marked} status={status} state={state} />}
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<DocsFrameworkProvider><ReferenceApp /></DocsFrameworkProvider>);
