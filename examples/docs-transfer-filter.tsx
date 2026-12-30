import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {TransferListDemo} from './docs-forms/transfer-list';
import {TransferListDemo as TransferEn} from './docs-forms/transfer-list.en';
import TransferReact from './docs-forms/transfer-list.tsx?raw';
import TransferAngular from './docs-forms/transfer-list.component.ts?raw';
import TransferReactEn from './docs-forms/transfer-list.en.tsx?raw';
import TransferAngularEn from './docs-forms/transfer-list.en.component.ts?raw';
import {FilterBarDemo} from './docs-feedback/filter-bar';
import {FilterBarDemo as FilterEn} from './docs-feedback/filter-bar.en';
import FilterReact from './docs-feedback/filter-bar.tsx?raw';
import FilterAngular from './docs-feedback/filter-bar.component.ts?raw';
import FilterReactEn from './docs-feedback/filter-bar.en.tsx?raw';
import FilterAngularEn from './docs-feedback/filter-bar.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'feedback'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const transfer = [
  row('label / options', 'string / readonly BaftTransferOption[]', 'عنوان و گزینه‌های دارای شناسهٔ یکتا را بدهید. گزینهٔ غیرفعال جابه‌جا نمی‌شود.', 'Provide a label and options with unique IDs. Disabled options cannot be moved.'),
  row('locale / disabled / name', 'string / boolean / string', 'زبان، غیرفعال بودن و نام فیلد در فرم بومی را مشخص کنید.', 'Set the language, disabled state and optional native form name.'),
];
const filters = [
  row('label / filters', 'string / readonly BaftActiveFilter[]', 'عنوان و فیلترهای دارای شناسهٔ یکتا، نام و مقدار اختیاری را بدهید.', 'Provide a label and filters with unique IDs, names and optional values.'),
  row('locale / disabled', 'string / boolean', 'زبان پیام‌های داخلی و وضعیت کنترل‌ها را تنظیم کنید.', 'Set the language of built-in messages and disable the controls when needed.'),
];

export const transferListGuide: ComponentGuide = {
  usage: 'برای جابه‌جایی چند گزینه میان دو فهرست، مانند اعضای تیم، از این کنترل استفاده کنید. جست‌وجو فقط موارد نمایان را برای انتخاب گروهی و جابه‌جایی در نظر می‌گیرد.',
  accessibility: 'هر فهرست جست‌وجو و گزینه‌های قابل انتخاب دارد. پس از جابه‌جایی، فوکوس به جست‌وجوی فهرست مبدأ برمی‌گردد و نتیجه اعلام می‌شود.',
  example: {...example(TransferListDemo, TransferReact, TransferAngular, 'form'), english: example(TransferEn, TransferReactEn, TransferAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftTransferList', members: [...transfer, row('value / onChange', 'readonly string[] / callback', 'شناسه‌های انتخاب‌شده و رویداد تغییر آن‌ها را بدهید.', 'Provide selected IDs and receive changes.')]},
    Angular: {component: 'BaftTransferListComponent', selector: 'baft-transfer-list', members: [...transfer, row('FormControl / valueChange', 'string[] / output', 'با فرم Angular مقدار را متصل کنید یا تغییر را دریافت کنید.', 'Connect an Angular form control or observe value changes.')]},
    Vue: {component: 'BaftTransferList', members: [...transfer, row('modelValue / update:modelValue', 'readonly string[] / event', 'شناسه‌های انتخاب‌شده را با v-model متصل کنید.', 'Bind selected IDs with v-model.')]},
  },
};

export const filterBarGuide: ComponentGuide = {
  usage: 'فیلترهای اعمال‌شده را نمایش دهید تا کاربر بتواند هر فیلتر یا همه را پاک کند. برنامه وضعیت فیلترها را مدیریت می‌کند.',
  accessibility: 'هر دکمهٔ حذف نام فیلتر را اعلام می‌کند. پس از حذف، فوکوس به کنترل بعدی یا ناحیهٔ فیلترها برمی‌گردد.',
  example: {...example(FilterBarDemo, FilterReact, FilterAngular, 'feedback'), english: example(FilterEn, FilterReactEn, FilterAngularEn, 'feedback')},
  frameworkApi: {
    React: {component: 'BaftFilterBar', members: [...filters, row('onRemove / onClear', 'callback', 'حذف یک فیلتر یا پاک‌کردن همه را مدیریت کنید.', 'Handle individual removal and clearing all filters.')]},
    Angular: {component: 'BaftFilterBarComponent', selector: 'baft-filter-bar', members: [...filters, row('remove / clear', 'output', 'رویداد حذف شناسه یا پاک‌کردن همه را دریافت کنید.', 'Receive the removed ID or a clear request.')]},
    Vue: {component: 'BaftFilterBar', members: [...filters, row('remove / clear', 'event', 'رویداد حذف شناسه یا پاک‌کردن همه را دریافت کنید.', 'Receive the removed ID or a clear request.')]},
  },
};
