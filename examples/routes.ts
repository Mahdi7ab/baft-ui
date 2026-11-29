import type {BaftShellGroup} from '../react/shell';
import {catalogSections, componentCatalog, componentCategories, type CatalogComponent, type ComponentCategory} from './component-catalog';
import {orderStatuses, type OrderStatus} from './demo-data';

export const landingHeading = {lead: 'از کد تا', accent: 'رابط فارسی'} as const;

export const pages = {
  home: `${landingHeading.lead} ${landingHeading.accent}`,
  'get-started': 'شروع کار',
  'get-started/react': 'شروع کار با React',
  'get-started/angular': 'شروع کار با Angular',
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
const link = (page: Page, label: string = pages[page]) => ({label, href: pageHref(page)});

export const siteLinks = [link('home', 'خانه'), link('demo', 'دمو'), link('docs')];

const demoGroups: readonly BaftShellGroup[] = [
  {label: 'میز عملیات سفارش', links: [link('demo', 'نمای کلی'), link('orders'), link('dispatch'), link('editor')]},
];
const docsCategoryGroup: BaftShellGroup = {
  label: 'دسته‌های کامپوننت‌ها',
  links: catalogSections.map(({id, label, components}) => ({
    label, badge: components.length.toLocaleString('fa'), href: categoryHref(id),
  })),
};

const demoSidebar = {label: 'منوی دمو', groups: demoGroups};
const docsResources: BaftShellGroup = {label: 'منابع', links: [link('docs/icons')]};
const docsSidebar = {label: 'منوی مستندات', groups: [docsCategoryGroup, docsResources]};
// Expose all links within the current category without putting the entire catalog in the tab order.
const docsSidebarsByCategory = new Map(catalogSections.map(({id, label, components}) => [id, {
  label: docsSidebar.label,
  groups: [docsCategoryGroup, {label, links: components.map(component => ({
    label: component.nameFa, href: componentHref(component.id),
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
