import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {ColorContrastDemo} from './docs-display/color-contrast';
import ColorReact from './docs-display/color-contrast.tsx?raw';
import ColorAngular from './docs-display/color-contrast.component.ts?raw';
import {ColorContrastDemo as ColorEn} from './docs-display/color-contrast.en';
import ColorReactEn from './docs-display/color-contrast.en.tsx?raw';
import ColorAngularEn from './docs-display/color-contrast.en.component.ts?raw';
import {LollipopChartDemo} from './docs-display/lollipop-chart';
import LollipopReact from './docs-display/lollipop-chart.tsx?raw';
import LollipopAngular from './docs-display/lollipop-chart.component.ts?raw';
import {LollipopChartDemo as LollipopEn} from './docs-display/lollipop-chart.en';
import LollipopReactEn from './docs-display/lollipop-chart.en.tsx?raw';
import LollipopAngularEn from './docs-display/lollipop-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] => ({
  preview: <div className="ref-docs-display-example"><Preview/></div>,
  snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const colorRows = [
  row('foreground / background', 'string / string', 'دو رنگ مات هگز سه یا شش رقمی را وارد کنید. شفافیت پشتیبانی نمی‌شود.',
    'Provide two opaque three- or six-digit hex colors. Alpha is not supported.'),
  row('label / sample / locale', 'string / string / string', 'عنوان، متن نمونه و زبان نمایش را تعیین کنید.',
    'Set the title, sample text and formatting locale.'),
  row('dir', "'rtl' | 'ltr'", 'در صورت نیاز جهت نمایش را تعیین کنید.', 'Optionally set the reading direction.'),
];
const lollipopRows = [
  row('points', 'readonly BaftLollipopPoint[]', 'هر نقطه یک label و مقدار عددی متناهی دارد. ترتیب ورودی حفظ می‌شود.',
    'Each point has a label and finite numeric value. Input order is preserved.'),
  row('label / locale / dir', "string / string / 'rtl' | 'ltr'", 'عنوان، زبان و جهت نمودار را تعیین کنید.',
    'Set the chart title, locale and optional direction.'),
];
export const colorContrastGuide: ComponentGuide = {
  usage: 'خوانایی دو رنگ را با نسبت کنتراست WCAG برای متن معمولی و بزرگ بررسی کنید. آستانه‌ها بر اساس نسبت محاسبه‌شده سنجیده می‌شوند.',
  accessibility: 'نتیجهٔ AA و AAA به صورت متن و نشانه نمایش داده می‌شود. پیش‌نمایش رنگ تزئینی است و اطلاعات رنگ‌ها به صورت متن هم در دسترس است.',
  example: {...example(ColorContrastDemo, ColorReact, ColorAngular), english: example(ColorEn, ColorReactEn, ColorAngularEn)},
  frameworkApi: {
    React: {component: 'BaftColorContrast', members: colorRows},
    Angular: {component: 'BaftColorContrastComponent', selector: 'baft-color-contrast', members: colorRows},
    Vue: {component: 'BaftColorContrast', members: colorRows},
  },
};
export const lollipopChartGuide: ComponentGuide = {
  usage: 'مقادیر مثبت و منفی را با نقطه و خط نسبت به صفر مقایسه کنید. مقیاس شامل صفر است و ترتیب داده‌ها حفظ می‌شود.',
  accessibility: 'عنوان، برچسب و مقدار هر نقطه و محدودهٔ مقیاس به صورت متن خوانده می‌شوند. خط و نقطه تزئینی هستند.',
  example: {...example(LollipopChartDemo, LollipopReact, LollipopAngular), english: example(LollipopEn, LollipopReactEn, LollipopAngularEn)},
  frameworkApi: {
    React: {component: 'BaftLollipopChart', members: lollipopRows},
    Angular: {component: 'BaftLollipopChartComponent', selector: 'baft-lollipop-chart', members: lollipopRows},
    Vue: {component: 'BaftLollipopChart', members: lollipopRows},
  },
};
