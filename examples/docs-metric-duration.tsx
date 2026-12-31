import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {DurationDisplayDemo} from './docs-display/duration-display';
import DurationReact from './docs-display/duration-display.tsx?raw';
import DurationAngular from './docs-display/duration-display.component.ts?raw';
import {DurationDisplayDemo as DurationEn} from './docs-display/duration-display.en';
import DurationReactEn from './docs-display/duration-display.en.tsx?raw';
import DurationAngularEn from './docs-display/duration-display.en.component.ts?raw';
import {MetricChangeDemo} from './docs-display/metric-change';
import MetricReact from './docs-display/metric-change.tsx?raw';
import MetricAngular from './docs-display/metric-change.component.ts?raw';
import {MetricChangeDemo as MetricEn} from './docs-display/metric-change.en';
import MetricReactEn from './docs-display/metric-change.en.tsx?raw';
import MetricAngularEn from './docs-display/metric-change.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string) => ({
  preview: <div className="ref-docs-display-example"><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const durationRows = [
  row('seconds', 'number | null', 'مدت را بر حسب ثانیه بدهید. مقدار منفی یا نامعتبر نامشخص نمایش داده می‌شود. بخش اعشاری حذف می‌شود.', 'Supply elapsed seconds. Negative or invalid values are unavailable. Fractional seconds are rounded down.'),
  row('format / locale', "'clock' | 'units' / string", 'نمای ساعت یا واحدهای خوانا و زبان را انتخاب کنید.', 'Choose clock or readable units and the formatting locale.'),
];
const metricRows = [
  row('value / previous', 'number | null / number | null', 'مقدار فعلی و مبنا را بدهید. مبنای صفر درصد قابل محاسبه ندارد.', 'Provide current and baseline values. A zero baseline has no percentage change.'),
  row('format / better', "'percent' | 'absolute' / 'higher' | 'lower'", 'نوع تغییر و جهت مطلوب را تعیین کنید. درصد نسبت به قدر مطلق مبنا محاسبه می‌شود.', 'Choose the change format and preferred direction. Percent change uses the absolute baseline.'),
  row('locale / caption', 'string / string', 'زبان و توضیح اختیاری دورهٔ مقایسه را تنظیم کنید.', 'Set the locale and an optional comparison-period caption.'),
];
export const durationDisplayGuide: ComponentGuide = {
  usage: 'مدت سپری‌شده را به صورت ساعت یا واحدهای خوانا نمایش دهید. مقدار بر حسب ثانیه است.',
  accessibility: 'نمای ساعت برای صفحه‌خوان با واحدهای خوانا بیان می‌شود. مقدار معتبر دارای زمان ماشین‌خوان است.',
  example: {...example(DurationDisplayDemo, DurationReact, DurationAngular), english: example(DurationEn, DurationReactEn, DurationAngularEn)},
  frameworkApi: {
    React: {component: 'BaftDurationDisplay', members: durationRows},
    Angular: {component: 'BaftDurationDisplayComponent', selector: 'baft-duration-display', members: durationRows},
    Vue: {component: 'BaftDurationDisplay', members: durationRows},
  },
};
export const metricChangeGuide: ComponentGuide = {
  usage: 'تغییر یک شاخص را نسبت به دورهٔ قبل نمایش دهید. جهت مطلوب را برای شاخص‌هایی مانند زمان تحویل تنظیم کنید.',
  accessibility: 'جهت تغییر با پیکان و متن قابل خواندن مشخص می‌شود. رنگ به تنهایی نشان‌دهندهٔ نتیجه نیست.',
  example: {...example(MetricChangeDemo, MetricReact, MetricAngular), english: example(MetricEn, MetricReactEn, MetricAngularEn)},
  frameworkApi: {
    React: {component: 'BaftMetricChange', members: metricRows},
    Angular: {component: 'BaftMetricChangeComponent', selector: 'baft-metric-change', members: metricRows},
    Vue: {component: 'BaftMetricChange', members: metricRows},
  },
};
