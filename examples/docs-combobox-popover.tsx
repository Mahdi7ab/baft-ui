import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {ComboboxDemo} from './docs-forms/combobox';
import {ComboboxDemo as ComboboxEn} from './docs-forms/combobox.en';
import ComboReact from './docs-forms/combobox.tsx?raw';
import ComboAngular from './docs-forms/combobox.component.ts?raw';
import ComboReactEn from './docs-forms/combobox.en.tsx?raw';
import ComboAngularEn from './docs-forms/combobox.en.component.ts?raw';
import {PopoverDemo} from './docs-feedback/popover';
import {PopoverDemo as PopoverEn} from './docs-feedback/popover.en';
import PopoverReact from './docs-feedback/popover.tsx?raw';
import PopoverAngular from './docs-feedback/popover.component.ts?raw';
import PopoverReactEn from './docs-feedback/popover.en.tsx?raw';
import PopoverAngularEn from './docs-feedback/popover.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'feedback'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const combo = [
  row('label / options', 'string / readonly BaftComboboxOption[]', 'عنوان و پیشنهادهای دارای شناسه و برچسب را بدهید. گزینه می‌تواند غیرفعال باشد.', 'Provide a label and suggestions with unique IDs and labels. Options may be disabled.'),
  row('filter / required / disabled / name / placeholder', 'boolean / boolean / boolean / string / string', 'فیلتر محلی به‌طور پیش‌فرض فعال است. برای پیشنهادهای سمت سرور آن را خاموش کنید. ورودی می‌تواند اجباری یا غیرفعال باشد.', 'Local filtering is enabled by default. Turn it off for server-provided suggestions. The field can be required or disabled.'),
];
const popover = [
  row('triggerLabel / title', 'string / string', 'متن دکمه و عنوان پنجره را مشخص کنید.', 'Name the trigger and the contextual panel.'),
  row('placement / locale / closeLabel', "'top' | 'bottom' / string / string", 'جایگاه ترجیحی و زبان را مشخص کنید. پنجره در صورت کمبود فضا جابه‌جا می‌شود.', 'Set the preferred side and language. The panel moves when space is limited.'),
];

export const comboboxGuide: ComponentGuide = {
  usage: 'برای وارد کردن متن همراه با پیشنهادهای قابل جست‌وجو از این ورودی استفاده کنید. کاربر می‌تواند متن دلخواه را هم نگه دارد.',
  accessibility: 'با کلیدهای بالا و پایین پیشنهادهای فعال را مرور کنید. Enter پیشنهاد را انتخاب می‌کند و Escape فهرست را می‌بندد. فوکوس در ورودی می‌ماند.',
  example: {...example(ComboboxDemo, ComboReact, ComboAngular, 'form'), english: example(ComboboxEn, ComboReactEn, ComboAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftCombobox', members: [...combo, row('value / onValueChange / onSelect', 'string / callback / callback', 'متن و رویداد انتخاب را دریافت کنید. defaultValue برای حالت کنترل‌نشده است.', 'Receive text changes and selected options. Use defaultValue for an uncontrolled field.')]},
    Angular: {component: 'BaftComboboxComponent', selector: 'baft-combobox', members: [...combo,
      row('fieldId', 'string', 'شناسهٔ یکتای پایدار صفحه را بدهید.', 'Supply a stable, page-unique ID.'),
      row('FormControl / valueChange / selected', 'string / output / output', 'از فرم Angular یا رویدادهای تغییر متن و انتخاب استفاده کنید.', 'Use Angular forms or the text-change and selection outputs.')]},
    Vue: {component: 'BaftCombobox', members: [...combo, row('modelValue / update:modelValue / select', 'string / event / event', 'متن را با v-model کنترل کنید و گزینهٔ انتخاب‌شده را دریافت کنید.', 'Control text with v-model and receive the selected option.')]},
  },
};
export const popoverGuide: ComponentGuide = {
  usage: 'برای اطلاعات و اقدام‌های کوتاه مرتبط با یک دکمه، پنجرهٔ شناور را باز کنید. محتوای پنجره می‌تواند کنترل تعاملی داشته باشد.',
  accessibility: 'فوکوس پس از بازشدن به پنجره می‌رود. Escape و دکمهٔ بستن فوکوس را به دکمهٔ آغاز برمی‌گردانند. خروج فوکوس یا کلیک بیرون پنجره آن را می‌بندد.',
  example: {...example(PopoverDemo, PopoverReact, PopoverAngular, 'feedback'), english: example(PopoverEn, PopoverReactEn, PopoverAngularEn, 'feedback')},
  frameworkApi: {
    React: {component: 'BaftPopover', members: [...popover, row('children / onOpenChange', 'ReactNode / callback<boolean>', 'محتوا و تغییر وضعیت بازبودن را مشخص کنید.', 'Provide content and observe open-state changes.')]},
    Angular: {component: 'BaftPopoverComponent', selector: 'baft-popover', members: [...popover,
      row('panelId / openChange', 'string / output<boolean>', 'شناسهٔ یکتای پایدار و رویداد تغییر وضعیت را بدهید.', 'Provide a stable unique ID and observe open-state changes.')]},
    Vue: {component: 'BaftPopover', members: [...popover, row('default slot / openChange', 'slot / event<boolean>', 'محتوا را در اسلات قرار دهید و تغییر وضعیت را دریافت کنید.', 'Provide slot content and observe open-state changes.')]},
  },
};
