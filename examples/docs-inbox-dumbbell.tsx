import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {DumbbellChartDemo} from './docs-display/dumbbell-chart';
import ChartReact from './docs-display/dumbbell-chart.tsx?raw';
import ChartAngular from './docs-display/dumbbell-chart.component.ts?raw';
import {DumbbellChartDemo as ChartEn} from './docs-display/dumbbell-chart.en';
import ChartReactEn from './docs-display/dumbbell-chart.en.tsx?raw';
import ChartAngularEn from './docs-display/dumbbell-chart.en.component.ts?raw';
import {NotificationInboxDemo} from './docs-feedback/notification-inbox';
import InboxReact from './docs-feedback/notification-inbox.tsx?raw';
import InboxAngular from './docs-feedback/notification-inbox.component.ts?raw';
import {NotificationInboxDemo as InboxEn} from './docs-feedback/notification-inbox.en';
import InboxReactEn from './docs-feedback/notification-inbox.en.tsx?raw';
import InboxAngularEn from './docs-feedback/notification-inbox.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, kind: 'display' | 'feedback', english = false): ComponentGuide['example']['english'] => ({
  preview: <div className={`ref-docs-${kind}-example`} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}><Preview/></div>,
  snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const chartRows = [
  row('label / fromLabel / toLabel', 'string', 'عنوان نمودار و نام دو مقدار را مشخص کنید.', 'Name the chart and both observations.'),
  row('points', 'readonly BaftDumbbellPoint[]', 'هر دسته label، from و to دارد. مقدار null نشان‌دهندهٔ دادهٔ گمشده است.',
    'Each category has a label, from and to. Use null for missing observations.'),
  row('locale / dir', "string / 'rtl' | 'ltr'", 'زبان و جهت اختیاری نمودار را مشخص کنید.', 'Set the locale and optional reading direction.'),
];
const inboxRows = [
  row('label / now', 'string / number', 'عنوان صندوق و زمان مرجع بر حسب میلی‌ثانیه را بدهید.', 'Provide a label and reference time in milliseconds.'),
  row('items', 'readonly BaftInboxItem[]', 'هر اعلان شناسهٔ یکتا، عنوان، وضعیت خواندن و توضیح یا زمان اختیاری دارد.',
    'Each notification has a unique ID, title, read state and optional description or timestamp.'),
  row('locale', 'string', 'زبان متن و قالب زمان را تنظیم کنید.', 'Set the language and time formatting locale.'),
];
export const dumbbellChartGuide: ComponentGuide = {
  usage: 'دو مقدار را برای هر دسته روی یک مقیاس مشترک مقایسه کنید. مقدار گمشده بدون اتصال نمایش داده می‌شود.',
  accessibility: 'نام و مقدار هر مشاهده به‌صورت متن ارائه می‌شود. شکل دو نشانگر متفاوت است.',
  example: {...example(DumbbellChartDemo, ChartReact, ChartAngular, 'display'), english: example(ChartEn, ChartReactEn, ChartAngularEn, 'display', true)},
  frameworkApi: {
    React: {component: 'BaftDumbbellChart', members: chartRows},
    Angular: {component: 'BaftDumbbellChartComponent', selector: 'baft-dumbbell-chart', members: chartRows},
    Vue: {component: 'BaftDumbbellChart', members: chartRows},
  },
};
export const notificationInboxGuide: ComponentGuide = {
  usage: 'اعلان‌ها را فیلتر کنید و تغییر وضعیت خواندن را در برنامه ذخیره کنید. شناسه‌های درخواست‌شده را با داده‌های تازه به‌روز کنید.',
  accessibility: 'دکمه‌های فیلتر وضعیت انتخاب را اعلام می‌کنند. پس از خواندن اعلان در نمای خوانده‌نشده، فوکوس به فیلتر برمی‌گردد.',
  example: {...example(NotificationInboxDemo, InboxReact, InboxAngular, 'feedback'), english: example(InboxEn, InboxReactEn, InboxAngularEn, 'feedback', true)},
  frameworkApi: {
    React: {component: 'BaftNotificationInbox', members: [...inboxRows, row('onReadChange', '(change) => void',
      'درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.', 'Handle the requested read state for the supplied IDs.')]},
    Angular: {component: 'BaftNotificationInboxComponent', selector: 'baft-notification-inbox', members: [...inboxRows,
      row('readChange', 'output', 'درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.', 'Handle the requested read state for the supplied IDs.')]},
    Vue: {component: 'BaftNotificationInbox', members: [...inboxRows, row('readChange', 'emit',
      'درخواست تغییر وضعیت شناسه‌ها را مدیریت کنید.', 'Handle the requested read state for the supplied IDs.')]},
  },
};
