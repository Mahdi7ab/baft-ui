import type {BaftShellGroup} from '../react/shell';
import {componentCatalog, componentCategories, type ComponentCategory} from './component-catalog';

export const pages = {
  home: 'بافت UI',
  'get-started': 'شروع کار',
  demo: 'نمای کلی',
  orders: 'پیگیری سفارش‌ها',
  dispatch: 'هماهنگی ارسال',
  settings: 'تنظیمات',
  gallery: 'کتابخانهٔ کامپوننت‌ها',
  editor: 'ویرایشگر متن',
  docs: 'مستندات',
} as const;

type Page = keyof typeof pages;
type CatalogComponent = typeof componentCatalog[number];

type Route = {page: Page} |
  {page: 'doc-category'; category: ComponentCategory} |
  {page: 'doc-component'; component: CatalogComponent} |
  {page: 'not-found'};

const componentsById = new Map<string, CatalogComponent>(componentCatalog.map(component => [component.id, component]));

export function pageHref(page: Page) {
  return page === 'home' ? '#/' : `#/${page}`;
}

const link = (page: Page) => ({label: page === 'home' ? 'خانه' : pages[page], href: pageHref(page)});
export const groups: BaftShellGroup[] = [
  {label: 'راهنمای بافت', links: [link('home'), link('get-started'), link('docs')]},
  {label: 'میز عملیات', links: [link('demo'), link('orders'), link('dispatch')]},
  {label: 'ابزارها', links: [link('editor'), link('gallery')]},
  {label: 'ترجیحات', links: [link('settings')]},
];

export function routeFromHash(hash: string): Route {
  if (hash === '' || hash === '#' || hash === '#/') return {page: 'home'};
  if (!hash.startsWith('#/')) return {page: 'not-found'};
  const key = hash.slice(2);
  if (key === 'overview') return {page: 'demo'};
  if (Object.hasOwn(pages, key)) return {page: key as Page};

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
    case 'doc-category':
    case 'doc-component':
    case 'not-found': return undefined;
    default: return pageHref(route.page);
  }
}
