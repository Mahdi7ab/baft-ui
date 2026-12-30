import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {InlineEditDemo} from './docs-forms/inline-edit';
import {InlineEditDemo as InlineEn} from './docs-forms/inline-edit.en';
import InlineReact from './docs-forms/inline-edit.tsx?raw';
import InlineAngular from './docs-forms/inline-edit.component.ts?raw';
import InlineReactEn from './docs-forms/inline-edit.en.tsx?raw';
import InlineAngularEn from './docs-forms/inline-edit.en.component.ts?raw';
import {ActionMenuDemo} from './docs-navigation/action-menu';
import {ActionMenuDemo as MenuEn} from './docs-navigation/action-menu.en';
import MenuReact from './docs-navigation/action-menu.tsx?raw';
import MenuAngular from './docs-navigation/action-menu.component.ts?raw';
import MenuReactEn from './docs-navigation/action-menu.en.tsx?raw';
import MenuAngularEn from './docs-navigation/action-menu.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'navigation'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const inline = [
  row('label / value', 'string / string', 'نام و مقدار ذخیره‌شده را مشخص کنید.', 'Provide the label and saved value.'),
  row('required / disabled / maxLength', 'boolean / boolean / number', 'اعتبارسنجی، وضعیت و طول ورودی را تنظیم کنید.', 'Set validation, availability and the input length limit.'),
  row('locale / errorMessage', 'string / string', 'زبان پیام‌ها و پیام اختیاری خطای ذخیره را تنظیم کنید.', 'Set the message language and an optional save error message.'),
];
const menu = [
  row('label / actions', 'string / readonly BaftMenuAction[]', 'عنوان دکمه و عملیات با شناسهٔ یکتا را بدهید. هر عملیات می‌تواند غیرفعال یا پرخطر باشد.', 'Provide a button label and actions with unique IDs. Actions may be disabled or marked as dangerous.'),
  row('placement / disabled', 'PanelPlacement / boolean', 'جایگاه فهرست و وضعیت دکمه را تنظیم کنید.', 'Set the preferred panel placement and disable the trigger when needed.'),
];

export const inlineEditGuide: ComponentGuide = {
  usage: 'برای ویرایش یک مقدار کوتاه در همان محل از این کنترل استفاده کنید. برنامه مقدار ذخیره‌شده را نگه می‌دارد و پس از موفقیت، آن را به‌روز می‌کند. تابع ذخیره می‌تواند ناهمگام باشد.',
  accessibility: 'دکمهٔ ویرایش نام فیلد را اعلام می‌کند. با Enter ذخیره و با Escape انصراف دهید. خطا اعلام می‌شود و متن واردشده برای تلاش دوباره باقی می‌ماند.',
  example: {...example(InlineEditDemo, InlineReact, InlineAngular, 'form'), english: example(InlineEn, InlineReactEn, InlineAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftInlineEdit', members: [...inline, row('onSave', '(value: string) => void | Promise<void>', 'مقدار را ذخیره و وضعیت برنامه را به‌روز کنید.', 'Save the value and update host state.')]},
    Angular: {component: 'BaftInlineEditComponent', selector: 'baft-inline-edit', members: [...inline, row('fieldId / save', 'string / callback', 'شناسهٔ یکتا و تابع ذخیره را بدهید.', 'Provide a unique input ID and save callback.')]},
    Vue: {component: 'BaftInlineEdit', members: [...inline, row('save', '(value: string) => void | Promise<void>', 'تابع ذخیره را بدهید و مقدار را پس از موفقیت به‌روز کنید.', 'Provide a save function and update the value after success.')]},
  },
};

export const actionMenuGuide: ComponentGuide = {
  usage: 'برای مجموعه‌ای از عملیات مرتبط با یک مورد، منوی دکمه‌ای باز کنید. شناسهٔ عملیات انتخاب‌شده را در برنامه مدیریت کنید.',
  accessibility: 'با کلیدهای جهت‌نما، Home و End بین عملیات فعال حرکت کنید. تایپ نام، گزینه را پیدا می‌کند. Tab به کنترل بعدی می‌رود و Escape فوکوس را به دکمه برمی‌گرداند.',
  example: {...example(ActionMenuDemo, MenuReact, MenuAngular, 'navigation'), english: example(MenuEn, MenuReactEn, MenuAngularEn, 'navigation')},
  frameworkApi: {
    React: {component: 'BaftActionMenu', members: [...menu, row('onAction / onOpenChange', 'callback', 'شناسهٔ عملیات و تغییر وضعیت منو را دریافت کنید.', 'Receive the action ID and optional open-state changes.')]},
    Angular: {component: 'BaftActionMenuComponent', selector: 'baft-action-menu', members: [...menu, row('panelId / action / openChange', 'string / output', 'شناسهٔ یکتا بدهید و رویدادها را دریافت کنید.', 'Provide a unique panel ID and observe events.')]},
    Vue: {component: 'BaftActionMenu', members: [...menu, row('action / openChange', 'event', 'شناسهٔ عملیات و تغییر وضعیت را دریافت کنید.', 'Receive the action ID and open-state changes.')]},
  },
};
