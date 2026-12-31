import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {SlopeChartDemo} from './docs-display/slope-chart';
import SlopeReact from './docs-display/slope-chart.tsx?raw';
import SlopeAngular from './docs-display/slope-chart.component.ts?raw';
import {SlopeChartDemo as SlopeEn} from './docs-display/slope-chart.en';
import SlopeReactEn from './docs-display/slope-chart.en.tsx?raw';
import SlopeAngularEn from './docs-display/slope-chart.en.component.ts?raw';
import {SyncStatusDemo} from './docs-feedback/sync-status';
import SyncReact from './docs-feedback/sync-status.tsx?raw';
import SyncAngular from './docs-feedback/sync-status.component.ts?raw';
import {SyncStatusDemo as SyncEn} from './docs-feedback/sync-status.en';
import SyncReactEn from './docs-feedback/sync-status.en.tsx?raw';
import SyncAngularEn from './docs-feedback/sync-status.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, kind: 'display' | 'feedback', english = false): ComponentGuide['example']['english'] => ({
  preview: <div className={`ref-docs-${kind}-example`} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}><Preview/></div>,
  snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const slopeRows = [
  row('periods / series', 'readonly [string, string] / readonly BaftSlopeSeries[]',
    'دو دورهٔ متمایز و حداکثر چهار مجموعه با label، start و end بدهید. مقدار null یعنی داده موجود نیست.',
    'Provide two distinct periods and up to four series with label, start and end. Null denotes a missing observation.'),
  row('label / locale / dir', "string / string / 'rtl' | 'ltr'", 'عنوان، زبان و جهت اختیاری نمودار را تنظیم کنید.',
    'Set the chart title, locale and optional reading direction.'),
];
const syncRows = [
  row('label', 'string', 'نام قابل خواندن منبع داده را مشخص کنید.', 'Name the data source for the status and retry control.'),
  row('state / now', "'synced' | 'syncing' | 'offline' | 'error' / number",
    'وضعیت و زمان مرجع بر حسب میلی‌ثانیه را بدهید.', 'Provide the state and reference time in milliseconds.'),
  row('lastSyncedAt / staleAfterMs', 'BaftTimeValue / number', 'زمان آخرین همگام‌سازی و آستانهٔ قدیمی‌شدن اختیاری است.',
    'Optionally provide the last sync time and the age threshold in milliseconds.'),
  row('announce / retryable', 'boolean / boolean', 'اعلام تغییر وضعیت و نمایش دکمهٔ تلاش دوباره را فعال کنید. رویداد تلاش را برنامه مدیریت می‌کند.',
    'Opt into status announcements and the retry control. React also requires an onRetry callback to show the control.'),
  row('locale', 'string', 'زبان متن و قالب زمان را تنظیم کنید.', 'Set the language and time formatting locale.'),
];
export const slopeChartGuide: ComponentGuide = {
  usage: 'دو دوره را روی یک مقیاس مشترک مقایسه کنید. دادهٔ گمشده با خط به دورهٔ دیگر وصل نمی‌شود.',
  accessibility: 'جدول خوانا مقدار هر دوره را نشان می‌دهد. الگوی خط و رنگ مجموعه‌ها متفاوت است.',
  example: {...example(SlopeChartDemo, SlopeReact, SlopeAngular, 'display'), english: example(SlopeEn, SlopeReactEn, SlopeAngularEn, 'display', true)},
  frameworkApi: {
    React: {component: 'BaftSlopeChart', members: slopeRows},
    Angular: {component: 'BaftSlopeChartComponent', selector: 'baft-slope-chart', members: slopeRows},
    Vue: {component: 'BaftSlopeChart', members: slopeRows},
  },
};
export const syncStatusGuide: ComponentGuide = {
  usage: 'وضعیت همگام‌سازی را نمایش دهید. زمان مرجع را از برنامه بدهید تا نمایش و تشخیص دادهٔ قدیمی قابل پیش‌بینی باشد.',
  accessibility: 'وضعیت با متن و نشانه بیان می‌شود. با announce می‌توان تغییر وضعیت را اعلام کرد. دکمهٔ غیرفعال تلاش دوباره از ترتیب Tab خارج می‌شود.',
  example: {...example(SyncStatusDemo, SyncReact, SyncAngular, 'feedback'), english: example(SyncEn, SyncReactEn, SyncAngularEn, 'feedback', true)},
  frameworkApi: {
    React: {component: 'BaftSyncStatus', members: [...syncRows, row('onRetry', '() => void', 'عملیات تلاش مجدد را اجرا کنید.', 'Handle the retry action.')]},
    Angular: {component: 'BaftSyncStatusComponent', selector: 'baft-sync-status', members: [...syncRows, row('retry', 'output<void>', 'رویداد تلاش مجدد را مدیریت کنید.', 'Handle the retry event.')]},
    Vue: {component: 'BaftSyncStatus', members: [...syncRows, row('retry', 'emit', 'رویداد تلاش مجدد را مدیریت کنید.', 'Handle the retry event.')]},
  },
};
