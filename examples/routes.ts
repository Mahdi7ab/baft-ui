import type {BaftShellGroup} from '../react/shell';
import {baftMenuIcons as icons, type BaftMenuIcon} from '../react/navigation/menu';
import {catalogSections, componentCatalog, componentCategories, type CatalogComponent, type ComponentCategory} from './component-catalog';
import {adminHref,adminSidebar,adminTitle,adminViews,type AdminView} from './baft-admin/navigation';
import {driveHref, driveSidebar, driveTitle, driveViews, type DriveView} from './drive-model';
import {orderStatuses, type OrderStatus} from './demo-data';

export const landingHeading = {lead: 'از کد تا', accent: 'رابط فارسی'} as const;

export const pages = {
  home: `${landingHeading.lead} ${landingHeading.accent}`,
  'get-started': 'شروع کار',
  'get-started/react': 'شروع کار با React',
  'get-started/angular': 'شروع کار با Angular',
  'get-started/vue': 'شروع کار با Vue',
  demo: 'میز عملیات سفارش',
  orders: 'پیگیری سفارش‌ها',
  dispatch: 'هماهنگی ارسال',
  settings: 'تنظیمات',
  gallery: 'کتابخانهٔ کامپوننت‌ها',
  editor: 'ویرایشگر متن',
  docs: 'مستندات',
  'docs/icons': 'آیکن‌ها',
  'docs/tokens': 'مرجع توکن‌های طراحی',
  'docs/layout': 'راهنمای چیدمان',
} as const;

type Page = keyof typeof pages;
const englishPages: Record<Page, string> = {
  home: 'From code to Persian interfaces', 'get-started': 'Get started',
  'get-started/react': 'Get started with React', 'get-started/angular': 'Get started with Angular', 'get-started/vue': 'Get started with Vue',
  demo: 'Order workspace', orders: 'Orders', dispatch: 'Shipping', settings: 'Settings', gallery: 'Component library',
  editor: 'Text editor', docs: 'Documentation', 'docs/icons': 'Icons', 'docs/tokens': 'Design token reference', 'docs/layout': 'Layout guide',
};
export const englishDocCategories: Record<ComponentCategory, string> = {
  forms: 'Forms and inputs', editing: 'Date, time and editing', data: 'Data and workflows', navigation: 'Navigation and shell',
  display: 'Information display', feedback: 'Feedback and dialogs',
};

type BasePage = Exclude<Page, 'orders' | 'dispatch'>;
type Route = {page: BasePage} |
  {page:'baft-admin'; view:AdminView} |
  {page: 'drive'; view: DriveView; folder?: string} |
  {page: 'orders'; status?: OrderStatus} |
  {page: 'dispatch'; orderId?: string} |
  {page: 'doc-category'; category: ComponentCategory} |
  {page: 'doc-component'; component: CatalogComponent} |
  {page: 'not-found'};

const componentsById = new Map<string, CatalogComponent>(componentCatalog.map(component => [component.id, component]));

export function pageHref(page: Page) {
  return page === 'home' ? '#/' : `#/${page}`;
}

export function ordersHref(status?: OrderStatus) {
  return status ? `${pageHref('orders')}?status=${status}` : pageHref('orders');
}

export function dispatchHref(orderId: string) {
  return `${pageHref('dispatch')}?order=${encodeURIComponent(orderId)}`;
}

export const categoryHref = (category: ComponentCategory) => `#/docs/categories/${category}`;
export const componentHref = (id: CatalogComponent['id']) => `#/docs/components/${id}`;
const link = (page: Page, icon: BaftMenuIcon, label: string = pages[page]) => ({label, href: pageHref(page), icon});

export const siteLinks = [link('home', icons.home, 'خانه'), link('demo', icons.dashboard, 'دمو'), link('docs', icons.book)];

const demoGroups: readonly BaftShellGroup[] = [
  {label: 'میز عملیات سفارش', icon: icons.folder, links: [
    link('demo', icons.dashboard, 'نمای کلی'), link('orders', icons.list), link('dispatch', icons.delivery), link('editor', icons.edit),
  ]},
];
export const categoryIcons: Record<ComponentCategory, BaftMenuIcon> = {
  forms: icons.fields, editing: icons.edit, data: icons.table, navigation: icons.panel, display: icons.display, feedback: icons.chat,
};
const componentIcons: Partial<Record<CatalogComponent['id'], BaftMenuIcon>> = {
  'image-gallery': icons.display, 'empty-state': icons.folder,
  'relative-time': icons.clock, 'expandable-text': icons.fields,
  switch: icons.check, slider: icons.input, 'range-slider': icons.input, pagination: icons.trail, 'progress-ring': icons.clock,
  'segmented-control': icons.select, 'tag-input': icons.tag, tooltip: icons.chat, alert: icons.bell,
  button: icons.button, input: icons.input, textarea: icons.fields, select: icons.select, choice: icons.check,
  'form-field': icons.panel, 'file-upload': icons.upload, 'action-bar': icons.button, 'multi-select': icons.list, lookup: icons.search,
  'masked-input': icons.shapes, 'price-input': icons.tag, 'grouped-number-input': icons.numbers,
  'pin-input': icons.numbers, 'color-picker': icons.shapes, 'search-input': icons.search, combobox: icons.search, 'transfer-list': icons.list, 'inline-edit': icons.edit,
  'password-input': icons.input, 'password-requirements': icons.input, 'diff-viewer': icons.edit, 'file-list': icons.upload, 'avatar-group': icons.user,
  'text-editor': icons.edit, 'date-picker': icons.calendar, 'date-calendar': icons.calendar, 'time-picker': icons.clock,
  'date-time-picker': icons.schedule, 'date-range-picker': icons.calendarRange,
  'time-range-picker': icons.clock, 'date-time-range-picker': icons.calendarRange, 'availability-picker': icons.calendar,
  'date-range-presets': icons.calendarRange, 'time-zone-picker': icons.clock,
  'weekday-picker': icons.calendar, 'duration-picker': icons.clock,
  'data-grid': icons.grid, 'crud-table': icons.table, 'crud-form': icons.fields, 'crud-wizard': icons.steps,
  'audit-log-table': icons.clock, 'price-tier-display': icons.tag,
  menu: icons.menu, 'action-menu': icons.menu, tabs: icons.tabs, stepbar: icons.steps, breadcrumb: icons.trail, 'cart-menu': icons.cart,
  'tree-view': icons.folder, 'code-block': icons.edit, 'split-pane': icons.panel,
  'number-stepper': icons.numbers, sparkline: icons.chart, 'copy-button': icons.edit,
  'quick-access-menu': icons.star, 'notification-menu': icons.bell, 'global-search': icons.search,
  'smart-guide-assistant': icons.chat, 'workspace-menu': icons.folder, 'theme-toggle': icons.sun, 'app-shell': icons.panel, 'platform-admin-page-shell': icons.dashboard,
  'key-hint': icons.button, 'capacity-meter': icons.steps, avatar: icons.user, 'count-badge': icons.numbers, 'rating-distribution': icons.chart,
  'pareto-chart': icons.chart, 'gantt-chart': icons.chart, 'calendar-heatmap': icons.chart, 'kanban-board': icons.grid,
  'checklist': icons.select, 'gauge-chart': icons.chart,
  'treemap': icons.chart, 'agenda': icons.clock,
  'candlestick-chart': icons.chart, 'org-chart': icons.grid, 'radar-chart': icons.chart, 'sankey-chart': icons.chart,
  'schedule-calendar': icons.clock, 'command-palette': icons.menu, 'tree-select': icons.trail, 'filter-builder': icons.fields,
  'pivot-table': icons.table, 'diverging-bar-chart': icons.chart,
  'cohort-table': icons.table, 'bump-chart': icons.chart,
  'bulk-action-bar': icons.check, 'text-highlight': icons.search,
  'duration-display': icons.clock, 'metric-change': icons.chart,
  'color-contrast': icons.display, 'lollipop-chart': icons.chart,
  'slope-chart': icons.chart, 'sync-status': icons.clock,
  'dumbbell-chart': icons.chart, 'notification-inbox': icons.bell,
  'range-band-chart': icons.chart, 'page-outline': icons.trail,
  chip: icons.tag, 'status-badge': icons.check, rating: icons.star, card: icons.panel, 'action-card': icons.star, 'stat-card': icons.dashboard, chart: icons.chart, 'waterfall-chart': icons.chart, 'funnel-chart': icons.chart, 'bullet-chart': icons.chart, 'histogram-chart': icons.chart, 'box-plot': icons.chart, 'scatter-plot': icons.chart, 'comparison-table': icons.grid, heatmap: icons.grid,
  'widget-shell': icons.display, accordion: icons.select, 'record-details': icons.fields, carousel: icons.display, timeline: icons.clock,
  splash: icons.star, 'loading-bar': icons.input, skeleton: icons.fields, 'busy-indicator': icons.clock, 'data-state': icons.folder,
  'error-summary': icons.list, notification: icons.bell, 'notification-outlet': icons.panel, dialog: icons.chat, drawer: icons.panel, popover: icons.panel, 'filter-bar': icons.list,
  'message-box': icons.display, 'confirm-dialog': icons.check, 'notification-details-dialog': icons.fields,
  'setup-prerequisite-dialog': icons.steps, 'select-public-product-dialog': icons.cart,
};
export const iconForComponent = ({id, category}: CatalogComponent) => componentIcons[id] ?? categoryIcons[category];

type DocsTopic = readonly [label: string, icon: BaftMenuIcon, members: readonly CatalogComponent['id'][]];

// Keep taxonomy here, without changing the catalog's order or any existing permalinks.
const docsTopics = {
  forms: [
    ['ورودی‌ها و فیلدها', icons.input, ['button', 'action-bar', 'input', 'textarea', 'form-field', 'masked-input', 'pin-input', 'password-input', 'password-requirements', 'color-picker', 'search-input', 'copy-field', 'combobox', 'inline-edit']],
    ['انتخاب و فایل', icons.select, ['select', 'choice', 'switch', 'segmented-control', 'tag-input', 'file-upload', 'file-list', 'multi-select', 'checklist', 'lookup', 'transfer-list']],
    ['عدد و مبلغ', icons.numbers, ['slider', 'range-slider', 'number-stepper', 'price-input', 'grouped-number-input']],
  ],
  editing: [
    ['تاریخ و زمان', icons.calendar, ['date-picker', 'date-calendar', 'time-picker', 'date-time-picker', 'date-range-picker', 'time-range-picker', 'date-time-range-picker', 'availability-picker', 'date-range-presets', 'time-zone-picker', 'weekday-picker', 'duration-picker']],
    ['ویرایش محتوا', icons.edit, ['text-editor']],
  ],
  data: [
    ['جدول و گزارش', icons.table, ['data-grid', 'bulk-action-bar', 'crud-table', 'audit-log-table', 'price-tier-display', 'kanban-board', 'filter-builder', 'pivot-table', 'cohort-table']],
    ['فرم و مراحل', icons.steps, ['crud-form', 'crud-wizard']],
  ],
  navigation: [
    ['منو و میان‌برها', icons.menu, ['menu', 'action-menu', 'command-palette', 'cart-menu', 'quick-access-menu', 'notification-menu', 'workspace-menu']],
    ['مسیر و جابه‌جایی', icons.trail, ['tabs', 'pagination', 'stepbar', 'breadcrumb', 'page-outline', 'tree-view', 'tree-select']],
    ['جست‌وجو و پوسته', icons.panel, ['global-search', 'smart-guide-assistant', 'theme-toggle', 'app-shell', 'platform-admin-page-shell']],
  ],
  display: [
    ['نشان‌ها و برچسب‌ها', icons.tag, ['key-hint', 'relative-time', 'expandable-text', 'avatar', 'avatar-group', 'count-badge', 'chip', 'status-badge', 'rating', 'tooltip']],
    ['کارت‌ها و جزئیات', icons.panel, ['card', 'action-card', 'widget-shell', 'accordion', 'record-details', 'comparison-table', 'carousel', 'image-gallery', 'image-compare', 'text-highlight', 'split-pane', 'code-block', 'diff-viewer', 'copy-button', 'color-contrast']],
    ['آمار و روند', icons.chart, ['capacity-meter', 'duration-display', 'stat-card', 'metric-change', 'chart', 'candlestick-chart', 'radar-chart', 'sankey-chart', 'waterfall-chart', 'funnel-chart', 'bullet-chart', 'lollipop-chart', 'slope-chart', 'dumbbell-chart', 'range-band-chart', 'diverging-bar-chart', 'bump-chart', 'histogram-chart', 'box-plot', 'scatter-plot', 'pareto-chart', 'gantt-chart', 'calendar-heatmap', 'gauge-chart', 'treemap', 'rating-distribution', 'sparkline', 'heatmap']],
    ['رویدادها و ساختار', icons.clock, ['timeline', 'agenda', 'schedule-calendar', 'org-chart']],
  ],
  feedback: [
    ['بارگذاری و وضعیت', icons.clock, ['splash', 'loading-bar', 'progress-ring', 'alert', 'skeleton', 'busy-indicator', 'data-state', 'sync-status', 'empty-state', 'error-summary', 'filter-bar']],
    ['اعلان‌ها', icons.bell, ['notification', 'notification-inbox', 'notification-outlet', 'notification-details-dialog']],
    ['پنجره‌های گفت‌وگو', icons.chat, ['dialog', 'drawer', 'popover', 'message-box', 'confirm-dialog', 'setup-prerequisite-dialog', 'select-public-product-dialog']],
  ],
} as const satisfies Record<ComponentCategory, readonly DocsTopic[]>;

const docsCategoryGroup: BaftShellGroup = {
  label: 'دسته‌های کامپوننت‌ها', icon: icons.grid, links: [],
  groups: catalogSections.map(({id, label, components}) => {
    const topics: readonly DocsTopic[] = docsTopics[id];
    const groupedIds = new Set(topics.flatMap(([, , memberIds]) => memberIds));
    const menuLink = (component: CatalogComponent) => ({
      label: component.nameFa, href: componentHref(component.id), icon: iconForComponent(component),
    });
    return {
      label, badge: components.length.toLocaleString('fa'), icon: categoryIcons[id], defaultOpen: false,
      links: [
        {label: `نمای کلی ${label}`, href: categoryHref(id), icon: icons.grid},
        ...components.filter(component => !groupedIds.has(component.id)).map(menuLink),
      ],
      groups: topics.map(([topic, icon, memberIds]) => ({
        label: topic, icon, defaultOpen: false,
        links: components.filter(component => memberIds.includes(component.id)).map(menuLink),
      })),
    };
  }),
};

const demoSidebar = {label: 'منوی دمو', groups: demoGroups};
const docsResources: BaftShellGroup = {label: 'منابع', icon: icons.book, links: [link('docs/icons', icons.shapes), link('docs/tokens', icons.list), link('docs/layout', icons.panel)]};
const docsSidebar = {label: 'منوی مستندات', groups: [docsCategoryGroup, docsResources]};

const englishDocsSidebar = {label: 'Documentation navigation', groups: [
  {label: 'Component categories', icon: icons.grid, links: [], groups: catalogSections.map(({id, components}) => ({
    label: englishDocCategories[id], badge: String(components.length), icon: categoryIcons[id], defaultOpen: false,
    links: [{label: 'Category overview', href: categoryHref(id), icon: icons.grid},
      ...components.map(component => ({label: component.nameEn, href: componentHref(component.id), icon: iconForComponent(component)}))],
  }))},
  {...docsResources, label: 'Resources', links: [
    link('docs/icons', icons.shapes, englishPages['docs/icons']), link('docs/tokens', icons.list, englishPages['docs/tokens']),
    link('docs/layout', icons.panel, englishPages['docs/layout']),
  ]},
]} satisfies {label: string; groups: readonly BaftShellGroup[]};

// The breadcrumb already links to the category on component pages.
function withoutCategoryOverview(sidebar: {label: string; groups: readonly BaftShellGroup[]}) {
  const [directory, ...rest] = sidebar.groups;
  return {...sidebar, groups: [{...directory, groups: directory.groups?.map(group => ({
    ...group, links: group.links.filter(({href}) => !href.startsWith('#/docs/categories/')),
  }))}, ...rest]};
}

const componentDocsSidebar = withoutCategoryOverview(docsSidebar);
const englishComponentDocsSidebar = withoutCategoryOverview(englishDocsSidebar);

export function sidebarForRoute(route: Route, english = false) {
  switch (route.page) {
    case 'baft-admin': return adminSidebar(english);
    case 'drive': return driveSidebar(english);
    case 'demo':
    case 'orders':
    case 'dispatch':
    case 'editor': return demoSidebar;
    case 'doc-component': return english ? englishComponentDocsSidebar : componentDocsSidebar;
    case 'doc-category':
    case 'docs':
    case 'docs/icons':
    case 'docs/tokens':
    case 'docs/layout':
    case 'gallery': return english ? englishDocsSidebar : docsSidebar;
    default: return undefined;
  }
}

export function sectionHref(route: Route): string | undefined {
  switch (route.page) {
    case 'baft-admin': return adminHref();
    case 'drive': return driveHref();
    case 'orders': case 'dispatch': case 'editor': return pageHref('demo');
    case 'doc-category': case 'doc-component': case 'docs/icons': case 'docs/tokens': case 'docs/layout': case 'gallery': return pageHref('docs');
    default: return undefined;
  }
}

export function routeFromHash(hash: string): Route {
  if (hash === '' || hash === '#' || hash === '#/') return {page: 'home'};
  if (!hash.startsWith('#/')) return {page: 'not-found'};
  const key = hash.slice(2);
  if (key === 'baft-admin') return {page:'baft-admin',view:'overview'};
  const adminView = key.startsWith('baft-admin/') ? key.slice(11) : '';
  if (Object.hasOwn(adminViews, adminView)) return {page:'baft-admin',view:adminView as AdminView};
  if (key === 'drive') return {page: 'drive', view: 'home'};
  const driveView = key.startsWith('drive/') ? key.slice(6) : '';
  if (Object.hasOwn(driveViews, driveView)) return {page: 'drive', view: driveView as DriveView};
  const folder = /^drive\/(my-drive|computers)\/([a-z0-9-]+)$/.exec(key);
  if (folder) return {page: 'drive', view: folder[1] as 'my-drive' | 'computers', folder: folder[2]};
  if (key === 'overview') return {page: 'demo'};
  if (key.startsWith('orders?')) {
    const status = new URLSearchParams(key.slice('orders?'.length)).get('status');
    return status && Object.hasOwn(orderStatuses, status) ? {page: 'orders', status: status as OrderStatus} : {page: 'orders'};
  }
  if (key === 'orders') return {page: 'orders'};
  if (key === 'dispatch') return {page: 'dispatch'};
  if (key.startsWith('dispatch?')) {
    const ids = new URLSearchParams(key.slice('dispatch?'.length)).getAll('order');
    // Ambiguous or empty order links must not turn into an unbound form.
    return ids.length === 0 ? {page: 'dispatch'} : {page: 'dispatch', orderId: ids.length === 1 ? ids[0] : ''};
  }
  if (Object.hasOwn(pages, key)) return {page: key as BasePage};

  const [section, kind, id, ...rest] = key.split('/');
  if (section === 'docs' && id && rest.length === 0) {
    if (kind === 'categories' && Object.hasOwn(componentCategories, id)) {
      return {page: 'doc-category', category: id as ComponentCategory};
    }
    if (kind === 'components') {
      const component = componentsById.get(id);
      if (component) return {page: 'doc-component', component};
    }
  }
  return {page: 'not-found'};
}

export function routeTitle(route: Route, english = false): string {
  switch (route.page) {
    case 'baft-admin': return route.view === 'overview' ? 'BaftAdmin' : adminTitle(route.view,english);
    case 'drive': return driveTitle(route.view, english);
    case 'doc-category': return english ? englishDocCategories[route.category] : componentCategories[route.category];
    case 'doc-component': return english ? route.component.nameEn : route.component.nameFa;
    case 'not-found': return english ? 'Page not found' : 'صفحه پیدا نشد';
    default: return english ? englishPages[route.page] : pages[route.page];
  }
}

export function activePageHref(route: Route): string | undefined {
  switch (route.page) {
    case 'baft-admin': return adminHref(route.view);
    case 'drive': return driveHref(route.view);
    case 'doc-category': return categoryHref(route.category);
    case 'doc-component': return componentHref(route.component.id);
    case 'not-found': return undefined;
    default: return pageHref(route.page);
  }
}
