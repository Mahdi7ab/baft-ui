import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {CarouselDemo} from './docs-display/carousel';
import {CarouselDemo as CarouselEn} from './docs-display/carousel.en';
import CarouselReact from './docs-display/carousel.tsx?raw';
import CarouselAngular from './docs-display/carousel.component.ts?raw';
import CarouselReactEn from './docs-display/carousel.en.tsx?raw';
import CarouselAngularEn from './docs-display/carousel.en.component.ts?raw';
import {DrawerDemo} from './docs-feedback/drawer';
import {DrawerDemo as DrawerEn} from './docs-feedback/drawer.en';
import DrawerReact from './docs-feedback/drawer.tsx?raw';
import DrawerAngular from './docs-feedback/drawer.component.ts?raw';
import DrawerReactEn from './docs-feedback/drawer.en.tsx?raw';
import DrawerAngularEn from './docs-feedback/drawer.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'display' | 'feedback'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const carousel = [
  row('label / slides', 'string / readonly BaftCarouselSlide[]', 'نام ناحیه و اسلایدهای دارای شناسه و عنوان را بدهید. تصویر و توضیح اختیاری‌اند.', 'Name the region and provide slides with stable IDs and titles. Images and descriptions are optional.'),
  row('loop / locale', 'boolean / string', 'چرخش از انتها به ابتدا و زبان رابط را تعیین کنید. پخش خودکار وجود ندارد.', 'Set whether navigation wraps and choose the interface language. Slides never advance automatically.'),
];
const drawer = [
  row('side / locale', "'start' | 'end' / string", 'سمت منطقی پنل و زبان رابط را تعیین کنید. سمت پیش‌فرض انتهاست.', 'Choose the logical side and interface language. The default side is end.'),
  row('showClose / closeLabel', 'boolean / string', 'دکمهٔ بستن را نمایش دهید یا متن آن را تغییر دهید. در صورت پنهان‌کردن دکمه، راه بستن دیگری فراهم کنید.', 'Show or rename the close button. Provide another way to close the drawer if you hide it.'),
];
const indexDescription = ['اندیس را از صفر کنترل کنید و تغییر را دریافت کنید.', 'Control the zero-based index and receive changes.'] as const;
const indexRow = (name: string, values: string) => row(name, values, ...indexDescription);
const closeDescription = ['پس از درخواست بستن، پنل را از صفحه بردارید.', 'Unmount the drawer when it requests dismissal.'] as const;
const closeRow = (name: string, values: string) => row(name, values, ...closeDescription);

export const carouselGuide: ComponentGuide = {
  usage: 'برای مرور دستی چند اسلاید مرتبط از نمای اسلایدی استفاده کنید. محتوای هر اسلاید باید به‌تنهایی قابل فهم باشد.',
  accessibility: 'دکمه‌های قبلی و بعدی با صفحه‌کلید کار می‌کنند. در ناحیهٔ پیمایش، کلیدهای جهت‌دار با جهت متن هماهنگ‌اند و Home و End به ابتدا و انتها می‌روند. اسلاید فعلی اعلام می‌شود.',
  example: {...example(CarouselDemo, CarouselReact, CarouselAngular, 'display'), english: example(CarouselEn, CarouselReactEn, CarouselAngularEn, 'display')},
  frameworkApi: {
    React: {component: 'BaftCarousel', members: [...carousel, indexRow('index / onIndexChange', 'number / callback'), row('defaultIndex', 'number', 'اندیس آغازین در حالت کنترل‌نشده.', 'Initial index in uncontrolled mode.')]},
    Angular: {component: 'BaftCarouselComponent', selector: 'baft-carousel', members: [...carousel, indexRow('index / indexChange', 'number / output<number>')]},
    Vue: {component: 'BaftCarousel', members: [...carousel, indexRow('modelValue / update:modelValue', 'number / event'), row('defaultIndex', 'number', 'اندیس آغازین بدون v-model.', 'Initial index without v-model.')]},
  },
};
export const drawerGuide: ComponentGuide = {
  usage: 'برای جزئیات و اقدام‌های مرتبط که کنار صفحه باز می‌شوند از پنل کناری استفاده کنید. با نمایش کامپوننت پنل باز می‌شود.',
  accessibility: 'عنوان روشن برای پنل بگذارید. فوکوس هنگام بازبودن در پنل می‌ماند و پس از بستن به دکمهٔ آغاز بازمی‌گردد. کلید Escape درخواست بستن می‌دهد.',
  example: {...example(DrawerDemo, DrawerReact, DrawerAngular, 'feedback'), english: example(DrawerEn, DrawerReactEn, DrawerAngularEn, 'feedback')},
  frameworkApi: {
    React: {component: 'BaftDrawer', members: [row('title / children', 'string / ReactNode', 'عنوان و محتوای پنل را بدهید.', 'Provide the title and panel content.'), ...drawer, closeRow('onDismiss', 'callback')]},
    Angular: {component: 'BaftDrawerComponent', selector: 'baft-drawer', members: [row('heading / content', 'string / projected content', 'عنوان و محتوای پنل را بدهید.', 'Provide the title and panel content.'), ...drawer, closeRow('dismissed', 'output<void>')]},
    Vue: {component: 'BaftDrawer', members: [row('title / default slot', 'string / slot', 'عنوان و محتوای پنل را بدهید.', 'Provide the title and panel content.'), ...drawer, closeRow('dismiss', 'event')]},
  },
};
