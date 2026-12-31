import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import {PageOutlineDemo as PageOutlineFa} from './docs-navigation/page-outline';
import PageOutlineFaReact from './docs-navigation/page-outline.tsx?raw';
import PageOutlineFaAngular from './docs-navigation/page-outline.component.ts?raw';
import {PageOutlineDemo as PageOutlineEn} from './docs-navigation/page-outline.en';
import PageOutlineEnReact from './docs-navigation/page-outline.en.tsx?raw';
import PageOutlineEnAngular from './docs-navigation/page-outline.en.component.ts?raw';
import {RangeBandChartDemo as RangeBandChartFa} from './docs-display/range-band-chart';
import RangeBandChartFaReact from './docs-display/range-band-chart.tsx?raw';
import RangeBandChartFaAngular from './docs-display/range-band-chart.component.ts?raw';
import {RangeBandChartDemo as RangeBandChartEn} from './docs-display/range-band-chart.en';
import RangeBandChartEnReact from './docs-display/range-band-chart.en.tsx?raw';
import RangeBandChartEnAngular from './docs-display/range-band-chart.en.component.ts?raw';

const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const example = (Preview: ComponentType, react: string, angular: string, kind: 'navigation' | 'display', english = false): ComponentGuide['example']['english'] => ({
  preview: <div className={`ref-docs-${kind}-example`} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}><Preview/></div>,
  snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}],
});
const common = [
  row('label', 'string', 'عنوان قابل فهم برای فهرست یا نمودار.', 'A descriptive name for the outline or chart.'),
  row('locale / dir', "string / 'rtl' | 'ltr'", 'زبان و جهت خواندن اختیاری را تنظیم کنید.', 'Set the locale and optional reading direction.'),
];
const outlineRows = [...common,
  row('items', 'readonly BaftOutlineItem[]', 'هر عنوان شناسهٔ یکتا، برچسب و عمق اختیاری از صفر تا پنج دارد. عمق نباید از یک سطح بیشتر بپرد.',
    'Each heading has a unique ID, label and optional depth from 0 to 5. Depth may increase by one level at a time.'),
  row('activeId', 'string', 'شناسهٔ بخش جاری را از برنامه بدهید.', 'Supply the ID of the current section from your application.'),
];
const bandRows = [...common,
  row('points', 'readonly BaftRangeBandPoint[]', 'هر دوره label، low، high و value اختیاری دارد. مقدار باید در بازه باشد و هر دو حد می‌توانند null باشند.',
    'Each period has label, low, high and an optional value. The value must lie within the range. Both bounds may be null.'),
];

export const pageOutlineGuide: ComponentGuide = {
  usage: 'پیوندهای عنوان‌ها را به شناسهٔ بخش‌های صفحه وصل کنید. برای نمایش بخش جاری، activeId را با پیمایش برنامه هماهنگ کنید.',
  accessibility: <>با <code dir="ltr">Tab</code> بین پیوندها حرکت کنید و با <code dir="ltr">Enter</code> مقصد را باز کنید. بخش جاری با <code dir="ltr">aria-current</code> مشخص می‌شود و ساختار فهرست عمق عنوان‌ها را حفظ می‌کند.</>,
  example: {...example(PageOutlineFa, PageOutlineFaReact, PageOutlineFaAngular, 'navigation'),
    english: example(PageOutlineEn, PageOutlineEnReact, PageOutlineEnAngular, 'navigation', true)},
  frameworkApi: {
    React: {component: 'BaftPageOutline', members: outlineRows.concat([row('onNavigate', '(navigation) => void', 'شناسه و رویداد پیوند عادی را دریافت کنید.', 'Receive the ID and native event for an unmodified link activation.')])},
    Angular: {component: 'BaftPageOutlineComponent', selector: 'baft-page-outline', members: [...outlineRows, row('navigate', 'output', 'رویداد پیوند را مدیریت کنید.', 'Handle link activation.')]},
    Vue: {component: 'BaftPageOutline', members: [...outlineRows, row('navigate', 'emit', 'رویداد پیوند را مدیریت کنید.', 'Handle link activation.')]},
  },
};

export const rangeBandChartGuide: ComponentGuide = {
  usage: 'حد پایین و بالا و مقدار اختیاری هر دوره را بدهید. برای دورهٔ بدون داده، هر دو حد را null قرار دهید.', accessibility: 'جدول بازشونده مقدارهای دقیق را نمایش می‌دهد. فاصله‌های بدون داده به هم متصل نمی‌شوند.',
  example: {...example(RangeBandChartFa, RangeBandChartFaReact, RangeBandChartFaAngular, 'display'),
    english: example(RangeBandChartEn, RangeBandChartEnReact, RangeBandChartEnAngular, 'display', true)},
  frameworkApi: {
    React: {component: 'BaftRangeBandChart', members: bandRows},
    Angular: {component: 'BaftRangeBandChartComponent', selector: 'baft-range-band-chart', members: bandRows},
    Vue: {component: 'BaftRangeBandChart', members: bandRows},
  },
};
