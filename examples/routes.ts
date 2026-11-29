import type {BaftShellGroup} from '../react/shell';
import {baftMenuIcons as icons, type BaftMenuIcon} from '../react/navigation/menu';
import {catalogSections, componentCatalog, componentCategories, type CatalogComponent, type ComponentCategory} from './component-catalog';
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
} as const;

type Page = keyof typeof pages;

type BasePage = Exclude<Page, 'orders' | 'dispatch'>;
type Route = {page: BasePage} |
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
  button: icons.button, input: icons.input, textarea: icons.fields, select: icons.select, choice: icons.check,
  'form-field': icons.panel, 'file-upload': icons.upload, 'multi-select': icons.list, lookup: icons.search,
  'masked-input': icons.shapes, 'price-input': icons.tag, 'grouped-number-input': icons.numbers,
  'text-editor': icons.edit, 'date-picker': icons.calendar, 'time-picker': icons.clock,
  'date-time-picker': icons.schedule, 'date-range-picker': icons.calendarRange,
  'data-grid': icons.grid, 'crud-table': icons.table, 'crud-form': icons.fields, 'crud-wizard': icons.steps,
  'audit-log-table': icons.clock, 'price-tier-display': icons.tag,
  menu: icons.menu, tabs: icons.tabs, stepbar: icons.steps, breadcrumb: icons.trail, 'cart-menu': icons.cart,
  'quick-access-menu': icons.star, 'notification-menu': icons.bell, 'global-search': icons.search,
  'smart-guide-assistant': icons.chat, 'workspace-menu': icons.folder, 'app-shell': icons.panel, 'platform-admin-page-shell': icons.dashboard,
  'key-hint': icons.button, 'capacity-meter': icons.steps, avatar: icons.user, 'count-badge': icons.numbers,
  chip: icons.tag, 'status-badge': icons.check, card: icons.panel, 'action-card': icons.star, 'stat-card': icons.dashboard, chart: icons.chart,
  'widget-shell': icons.display, accordion: icons.select, 'record-details': icons.fields, timeline: icons.clock,
  splash: icons.star, 'loading-bar': icons.input, skeleton: icons.fields, 'busy-indicator': icons.clock, 'data-state': icons.folder,
  'error-summary': icons.list, notification: icons.bell, 'notification-outlet': icons.panel, dialog: icons.chat,
  'message-box': icons.display, 'confirm-dialog': icons.check, 'notification-details-dialog': icons.fields,
  'setup-prerequisite-dialog': icons.steps, 'select-public-product-dialog': icons.cart,
};
export const iconForComponent = ({id, category}: CatalogComponent) => componentIcons[id] ?? categoryIcons[category];

const docsCategoryGroup: BaftShellGroup = {
  label: 'دسته‌های کامپوننت‌ها', icon: icons.grid,
  links: catalogSections.map(({id, label, components}) => ({
    label, badge: components.length.toLocaleString('fa'), href: categoryHref(id), icon: categoryIcons[id],
  })),
};

const demoSidebar = {label: 'منوی دمو', groups: demoGroups};
const docsResources: BaftShellGroup = {label: 'منابع', icon: icons.book, links: [link('docs/icons', icons.shapes)]};
const docsSidebar = {label: 'منوی مستندات', groups: [docsCategoryGroup, docsResources]};
// Expose all links within the current category without putting the entire catalog in the tab order.
const docsSidebarsByCategory = new Map(catalogSections.map(({id, label, components}) => [id, {
  label: docsSidebar.label,
  groups: [docsCategoryGroup, {label, icon: categoryIcons[id], links: components.map(component => ({
    label: component.nameFa, href: componentHref(component.id), icon: iconForComponent(component),
  }))}, docsResources],
}]));

export function sidebarForRoute(route: Route) {
  switch (route.page) {
    case 'demo':
    case 'orders':
    case 'dispatch':
    case 'editor': return demoSidebar;
    case 'doc-category': return docsSidebarsByCategory.get(route.category) ?? docsSidebar;
    case 'doc-component': return docsSidebarsByCategory.get(route.component.category) ?? docsSidebar;
    case 'docs':
    case 'docs/icons':
    case 'gallery': return docsSidebar;
    default: return undefined;
  }
}

export function sectionHref(route: Route): string | undefined {
  switch (route.page) {
    case 'orders': case 'dispatch': case 'editor': return pageHref('demo');
    case 'doc-category': case 'doc-component': case 'docs/icons': case 'gallery': return pageHref('docs');
    default: return undefined;
  }
}

export function routeFromHash(hash: string): Route {
  if (hash === '' || hash === '#' || hash === '#/') return {page: 'home'};
  if (!hash.startsWith('#/')) return {page: 'not-found'};
  const key = hash.slice(2);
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

export function routeTitle(route: Route): string {
  switch (route.page) {
    case 'doc-category': return componentCategories[route.category];
    case 'doc-component': return route.component.nameFa;
    case 'not-found': return 'صفحه پیدا نشد';
    default: return pages[route.page];
  }
}

export function activePageHref(route: Route): string | undefined {
  switch (route.page) {
    case 'doc-category': return categoryHref(route.category);
    case 'doc-component': return componentHref(route.component.id);
    case 'not-found': return undefined;
    default: return pageHref(route.page);
  }
}
