import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {ImageGalleryDemo} from './docs-display/image-gallery';
import ImageReact from './docs-display/image-gallery.tsx?raw';
import ImageAngular from './docs-display/image-gallery.component.ts?raw';
import {ImageGalleryDemo as ImageEn} from './docs-display/image-gallery.en';
import ImageReactEn from './docs-display/image-gallery.en.tsx?raw';
import ImageAngularEn from './docs-display/image-gallery.en.component.ts?raw';
import {EmptyStateDemo} from './docs-feedback/empty-state';
import EmptyReact from './docs-feedback/empty-state.tsx?raw';
import EmptyAngular from './docs-feedback/empty-state.component.ts?raw';
import {EmptyStateDemo as EmptyEn} from './docs-feedback/empty-state.en';
import EmptyReactEn from './docs-feedback/empty-state.en.tsx?raw';
import EmptyAngularEn from './docs-feedback/empty-state.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, className = 'ref-docs-display-example') => ({
  preview: <div className={className}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const imageRows = [
  row('label / images', 'string / readonly BaftGalleryImage[]', 'نام گالری و تصاویر با شناسه، نشانی و متن جایگزین را بدهید. caption اختیاری است.', 'Provide a gallery name and images with an ID, URL and alternative text. Captions are optional.'),
  row('locale / zoomable', 'string / boolean', 'زبان و امکان باز کردن تصویر بزرگ را تعیین کنید. پیش‌فرض باز کردن تصویر فعال است.', 'Set the language and whether images can open in a modal. Preview is enabled by default.'),
  row('defaultIndex', 'number', 'اندیس آغازین در حالت کنترل‌نشده را تعیین کنید.', 'Set the initial index in uncontrolled mode.'),
];
const emptyRows = [
  row('title / description', 'string / string', 'عنوان روشن و توضیح کوتاه برای وضعیت خالی بدهید.', 'Provide a clear title and a short explanation of the empty state.'),
  row('headingLevel / showIcon', 'number / boolean', 'سطح عنوان را با ساختار صفحه هماهنگ کنید. آیکون تزئینی به‌صورت پیش‌فرض دیده می‌شود.', 'Match the heading level to the page structure. The decorative icon is shown by default.'),
  row('primary / secondary', 'BaftEmptyAction', 'هر اقدام label و در صورت نیاز href دارد. بدون href، اقدام به شکل دکمه نمایش داده می‌شود.', 'Each action has a label and optional href. Actions without href render as buttons.'),
];
export const imageGalleryGuide: ComponentGuide = {
  usage: 'تصاویر را با متن جایگزین و عنوان اختیاری نمایش دهید. کاربر می‌تواند از بندانگشتی‌ها یا دکمه‌ها میان تصاویر حرکت کند و پیش‌نمایش بزرگ را باز کند.',
  accessibility: 'کلیدهای جهت‌دار روی بندانگشتی‌ها با جهت خواندن هماهنگ‌اند. Escape پنجره را می‌بندد و تمرکز به دکمهٔ بازکننده برمی‌گردد. خطای بارگذاری تصویر با متن اعلام می‌شود.',
  example: {...example(ImageGalleryDemo, ImageReact, ImageAngular), english: example(ImageEn, ImageReactEn, ImageAngularEn)},
  frameworkApi: {
    React: {component: 'BaftImageGallery', members: [...imageRows, row('index / onIndexChange', 'number / callback', 'اندیس را از برنامه کنترل کنید.', 'Control the selected index from the host.')]},
    Angular: {component: 'BaftImageGalleryComponent', selector: 'baft-image-gallery', members: [...imageRows, row('index / indexChange', 'number / output', 'اندیس را با ورودی و خروجی کنترل کنید.', 'Control the index with the input and output.')]},
    Vue: {component: 'BaftImageGallery', members: [...imageRows, row('v-model:index', 'number', 'اندیس را با v-model کنترل کنید.', 'Bind the index with v-model:index.')]},
  },
};
export const emptyStateGuide: ComponentGuide = {
  usage: 'دلیل نبود محتوا و اقدام بعدی را به‌روشنی نمایش دهید. برای وضعیت‌های بارگیری و خطا از کنترل‌های وضعیت داده استفاده کنید.',
  accessibility: 'عنوان یک heading بومی است. اقدامات با دکمه یا پیوند بومی اجرا می‌شوند و آیکون تزئینی برای فناوری کمکی پنهان است.',
  example: {...example(EmptyStateDemo, EmptyReact, EmptyAngular, 'ref-docs-feedback-example'),
    english: example(EmptyEn, EmptyReactEn, EmptyAngularEn, 'ref-docs-feedback-example')},
  frameworkApi: {
    React: {component: 'BaftEmptyState', members: [...emptyRows, row('onPrimaryAction / onSecondaryAction', 'callback', 'برای اقدام‌های دکمه‌ای تابع بدهید.', 'Provide callbacks for button actions.')]},
    Angular: {component: 'BaftEmptyStateComponent', selector: 'baft-empty-state', members: [...emptyRows, row('primaryAction / secondaryAction', 'output', 'رویداد اقدام دکمه‌ای را دریافت کنید.', 'Listen for button action outputs.')]},
    Vue: {component: 'BaftEmptyState', members: [...emptyRows, row('primary-action / secondary-action', 'event', 'رویداد اقدام دکمه‌ای را دریافت کنید.', 'Listen for button action events.')]},
  },
};
