import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {TextHighlightDemo} from './docs-display/text-highlight';
import HighlightReact from './docs-display/text-highlight.tsx?raw';
import HighlightAngular from './docs-display/text-highlight.component.ts?raw';
import {TextHighlightDemo as HighlightEn} from './docs-display/text-highlight.en';
import HighlightReactEn from './docs-display/text-highlight.en.tsx?raw';
import HighlightAngularEn from './docs-display/text-highlight.en.component.ts?raw';
import {BulkActionBarDemo} from './docs-data/bulk-action-bar';
import BulkReact from './docs-data/bulk-action-bar.tsx?raw';
import BulkAngular from './docs-data/bulk-action-bar.component.ts?raw';
import {BulkActionBarDemo as BulkEn} from './docs-data/bulk-action-bar.en';
import BulkReactEn from './docs-data/bulk-action-bar.en.tsx?raw';
import BulkAngularEn from './docs-data/bulk-action-bar.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, className: string) => ({
  preview: <div className={className}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const highlightRows = [
  row('text / query', 'string / string', 'متن و عبارت جست‌وجو را بدهید. شکل‌های رایج حروف و ارقام فارسی و عربی همسان می‌شوند.', 'Provide the text and search query. Common Persian and Arabic letter and digit variants are matched.'),
];
const bulkRows = [
  row('selectedCount / totalCount', 'number / number?', 'تعداد انتخاب‌ها و در صورت نیاز تعداد کل را بدهید. تعداد نامعتبر صفر در نظر گرفته می‌شود.', 'Provide the selected count and optionally the total. Invalid counts are treated as zero.'),
  row('actions / disabled', 'readonly BaftActionBarItem[] / boolean', 'عملیات را با شناسه و برچسب بدهید. در نبود انتخاب، عملیات غیرفعال است.', 'Provide actions with IDs and labels. Actions are disabled when nothing is selected.'),
  row('locale / label', 'string / string', 'زبان و نام دسترس‌پذیر نوار را تنظیم کنید.', 'Set the language and accessible name of the bar.'),
];
export const textHighlightGuide: ComponentGuide = {
  usage: 'عبارت جست‌وجو را در متن نتیجه برجسته کنید. متن اصلی حفظ می‌شود و تطبیق فارسی فاصله و نیم‌فاصله را هم در نظر می‌گیرد.',
  accessibility: 'نشانهٔ معنایی mark محدودهٔ تطبیق را مشخص می‌کند. متن برای صفحه‌خوان در ترتیب اصلی باقی می‌ماند.',
  example: {...example(TextHighlightDemo, HighlightReact, HighlightAngular, 'ref-docs-display-example'),
    english: example(HighlightEn, HighlightReactEn, HighlightAngularEn, 'ref-docs-display-example')},
  frameworkApi: {
    React: {component: 'BaftTextHighlight', members: highlightRows},
    Angular: {component: 'BaftTextHighlightComponent', selector: 'baft-text-highlight', members: highlightRows},
    Vue: {component: 'BaftTextHighlight', members: highlightRows},
  },
};
export const bulkActionBarGuide: ComponentGuide = {
  usage: 'تعداد رکوردهای انتخاب‌شده و عملیات گروهی را نمایش دهید. وضعیت انتخاب و اجرای عملیات را برنامه مدیریت می‌کند.',
  accessibility: 'تعداد انتخاب‌ها در ناحیهٔ وضعیت اعلام می‌شود. دکمهٔ پاک کردن انتخاب پس از پاک شدن فوکوس را حفظ می‌کند.',
  example: {...example(BulkActionBarDemo, BulkReact, BulkAngular, 'ref-docs-data-example'),
    english: example(BulkEn, BulkReactEn, BulkAngularEn, 'ref-docs-data-example')},
  frameworkApi: {
    React: {component: 'BaftBulkActionBar', members: [...bulkRows, row('onAction / onClear', 'callbacks', 'درخواست عملیات و پاک کردن انتخاب را دریافت کنید.', 'Handle action and clear requests.')]},
    Angular: {component: 'BaftBulkActionBarComponent', selector: 'baft-bulk-action-bar', members: [...bulkRows, row('action / clear', 'outputs', 'درخواست عملیات و پاک کردن انتخاب را دریافت کنید.', 'Handle action and clear requests.')]},
    Vue: {component: 'BaftBulkActionBar', members: [...bulkRows, row('@action / @clear', 'events', 'درخواست عملیات و پاک کردن انتخاب را دریافت کنید.', 'Handle action and clear requests.')]},
  },
};
