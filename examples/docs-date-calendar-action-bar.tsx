import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {DateCalendarDemo} from './docs-editing/date-calendar';
import CalendarReact from './docs-editing/date-calendar.tsx?raw';
import CalendarAngular from './docs-editing/date-calendar.component.ts?raw';
import {DateCalendarDemo as CalendarEnglish} from './docs-editing/date-calendar.en';
import CalendarReactEn from './docs-editing/date-calendar.en.tsx?raw';
import CalendarAngularEn from './docs-editing/date-calendar.en.component.ts?raw';
import {ActionBarDemo} from './docs-forms/action-bar';
import ActionReact from './docs-forms/action-bar.tsx?raw';
import ActionAngular from './docs-forms/action-bar.component.ts?raw';
import {ActionBarDemo as ActionEnglish} from './docs-forms/action-bar.en';
import ActionReactEn from './docs-forms/action-bar.en.tsx?raw';
import ActionAngularEn from './docs-forms/action-bar.en.component.ts?raw';

function example(Preview: ComponentType, react: string, angular: string, category: 'form' | 'editing'): ComponentGuide['example']['english'] {
  return {preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]};
}
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});

const calendarMembers = [
  row('calendar / locale', 'BaftCalendar / BaftCalendarLocale', 'تقویم نمایشی و زبان را تعیین کنید. پیش‌فرض شمسی و فارسی است.', 'Choose the display calendar and language. Defaults are Solar Hijri and Persian.'),
  row('min / max', 'YYYY-MM-DD', 'حدود فراگیر را با تاریخ میلادی وارد کنید.', 'Set inclusive Gregorian date limits.'),
  row('label / disabled / clearable', 'string / boolean', 'عنوان، وضعیت غیرفعال و دکمهٔ پاک‌کردن را تنظیم کنید.', 'Set the label, disabled state and optional clear button.'),
];
export const dateCalendarGuide: ComponentGuide = {
  usage: 'برای انتخاب روز در صفحه، تقویم همیشه‌نمایان را به کار ببرید. مقدار و حدود همیشه تاریخ میلادی YYYY-MM-DD هستند.',
  accessibility: 'ماه و سال را از فهرست‌ها انتخاب کنید. با کلیدهای جهت بین روزها حرکت کنید و با Enter روز را برگزینید.',
  example: {...example(DateCalendarDemo, CalendarReact, CalendarAngular, 'editing'),
    english: example(CalendarEnglish, CalendarReactEn, CalendarAngularEn, 'editing')},
  frameworkApi: {
    React: {component: 'BaftDateCalendar', members: [row('value / onChange', 'string | null / callback', 'تاریخ انتخابی را کنترل کنید. defaultValue برای مقدار اولیه است.', 'Control the selected date. Use defaultValue for an initial value.'), ...calendarMembers]},
    Angular: {component: 'BaftDateCalendarComponent', selector: 'baft-date-calendar', members: [row('[formControl] / valueChange', 'string | null', 'از فرم واکنشی یا ورودی value و رویداد valueChange استفاده کنید.', 'Use a reactive form or the value input and valueChange output.'), ...calendarMembers]},
    Vue: {component: 'BaftDateCalendar', members: [row('v-model', 'string | null', 'تاریخ میلادی انتخابی را نگه دارید.', 'Store the selected Gregorian date.'), ...calendarMembers]},
  },
};

const actionMembers = [
  row('actions', 'BaftActionBarItem[]', 'شناسه و عنوان یکتا و در صورت نیاز tone، busy و disabled را بدهید.', 'Provide unique IDs, labels and optional tone, busy and disabled states.'),
  row('align / label / locale', "'start' | 'end' / string", 'تراز منطقی، عنوان و زبان را تعیین کنید.', 'Set logical alignment, the group label and language.'),
  row('disabled', 'boolean', 'همهٔ عملیات را غیرفعال کنید.', 'Disable all actions.'),
  row('keepFocusWhenDisabled', 'boolean', 'هنگام غیرفعال‌شدن گروه، فوکوس فعلی را حفظ کنید. دکمه‌های غیرفعال از ترتیب Tab خارج می‌شوند.', 'Preserve current focus when the group is disabled. Disabled buttons leave the Tab order.'),
];
export const actionBarGuide: ComponentGuide = {
  usage: 'عملیات مرتبط را به‌صورت دکمه‌های قابل‌مشاهده نمایش دهید. عملیات در عرض کم به خط بعد می‌روند.',
  accessibility: 'هر دکمه با Tab و Enter یا Space کار می‌کند. عملیات در حال انجام از فعال‌سازی دوباره جلوگیری می‌کنند.',
  example: {...example(ActionBarDemo, ActionReact, ActionAngular, 'form'), english: example(ActionEnglish, ActionReactEn, ActionAngularEn, 'form')},
  frameworkApi: {
    React: {component: 'BaftActionBar', members: [...actionMembers, row('onAction', '(id: string) => void', 'شناسهٔ عملیات انتخاب‌شده را دریافت کنید.', 'Receive the selected action ID.')]},
    Angular: {component: 'BaftActionBarComponent', selector: 'baft-action-bar', members: [...actionMembers, row('action', 'output<string>', 'شناسهٔ عملیات را دریافت کنید.', 'Receive the action ID.')]},
    Vue: {component: 'BaftActionBar', members: [...actionMembers, row('action', 'emit(id)', 'شناسهٔ عملیات را دریافت کنید.', 'Receive the action ID.')]},
  },
};
