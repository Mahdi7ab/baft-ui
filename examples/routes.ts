import type {BaftShellGroup} from '../react/shell';
export const pages = {
  overview: 'نمای کلی', orders: 'پیگیری سفارش‌ها', dispatch: 'هماهنگی ارسال', settings: 'تنظیمات', gallery:'کتابخانهٔ کامپوننت‌ها', editor:'ویرایشگر متن',
} as const;
export type Page = keyof typeof pages;
const link = (key: Page) => ({label: pages[key], href: `#/${key}`});
export const groups: BaftShellGroup[] = [
  {label:'میز عملیات', links:[link('overview'), link('orders'), link('dispatch')]},
  {label:'ابزارها',links:[link('editor'),link('gallery')]},
  {label:'ترجیحات', links:[link('settings')]},
];
export function pageFromHash(hash: string): Page {
  const key = hash.startsWith('#/') ? hash.slice(2) : '';
  return Object.hasOwn(pages,key) ? key as Page : 'overview';
}
