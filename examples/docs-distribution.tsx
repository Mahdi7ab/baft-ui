import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Histogram from './docs-display/histogram-chart';
import HistogramEn from './docs-display/histogram-chart.en';
import HistogramReact from './docs-display/histogram-chart.tsx?raw';
import HistogramReactEn from './docs-display/histogram-chart.en.tsx?raw';
import HistogramAngular from './docs-display/histogram-chart.component.ts?raw';
import HistogramAngularEn from './docs-display/histogram-chart.en.component.ts?raw';
import Box from './docs-display/box-plot';
import BoxEn from './docs-display/box-plot.en';
import BoxReact from './docs-display/box-plot.tsx?raw';
import BoxReactEn from './docs-display/box-plot.en.tsx?raw';
import BoxAngular from './docs-display/box-plot.component.ts?raw';
import BoxAngularEn from './docs-display/box-plot.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const common = [row('label / description / locale / dir', 'string', 'عنوان، توضیح، زبان و جهت را تعیین کنید.', 'Set the title, description, locale and direction.')];
const histogram = [row('values / binCount', 'readonly number[] / number', 'داده‌های متناهی و تعداد بازه از ۱ تا ۴۰ را بدهید. پیش‌فرض ۸ است.', 'Provide finite samples and 1–40 bins. The default is 8.'), ...common];
const box = [row('summary', 'BaftBoxSummary', 'حدها، چارک‌ها، میانه و داده‌های پرت اختیاری را وارد کنید.', 'Provide ordered whiskers, quartiles, median and optional outliers.'), ...common];

export const histogramGuide: ComponentGuide = {
  usage: 'توزیع فراوانی داده‌های عددی را در بازه‌های هم‌عرض نمایش دهید. جدول هر بازه از نمودار باز می‌شود.',
  accessibility: 'داده‌های هر بازه در جدول قابل بازکردن در دسترس هستند. حد پایین و حد بالای آخرین بازه شامل می‌شوند.',
  example: {...example(Histogram, HistogramReact, HistogramAngular), english: example(HistogramEn, HistogramReactEn, HistogramAngularEn)},
  frameworkApi: {React: {component: 'BaftHistogramChart', members: histogram}, Angular: {component: 'BaftHistogramChartComponent', selector: 'baft-histogram-chart', members: histogram},
    Vue: {component: 'BaftHistogramChart', members: histogram}},
};
export const boxPlotGuide: ComponentGuide = {
  usage: 'خلاصهٔ پنج‌عددی و داده‌های پرت را برای مقایسهٔ پراکندگی نمایش دهید. مقدارهای خلاصه باید به‌ترتیب باشند.',
  accessibility: 'حدها، چارک‌ها، میانه و داده‌های پرت به‌صورت متن در کنار نمودار نمایش داده می‌شوند.',
  example: {...example(Box, BoxReact, BoxAngular), english: example(BoxEn, BoxReactEn, BoxAngularEn)},
  frameworkApi: {React: {component: 'BaftBoxPlot', members: box}, Angular: {component: 'BaftBoxPlotComponent', selector: 'baft-box-plot', members: box},
    Vue: {component: 'BaftBoxPlot', members: box}},
};
