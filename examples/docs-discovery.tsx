import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Scatter from './docs-display/scatter-plot';
import ScatterEn from './docs-display/scatter-plot.en';
import ScatterReact from './docs-display/scatter-plot.tsx?raw';
import ScatterReactEn from './docs-display/scatter-plot.en.tsx?raw';
import ScatterAngular from './docs-display/scatter-plot.component.ts?raw';
import ScatterAngularEn from './docs-display/scatter-plot.en.component.ts?raw';
import Comparison from './docs-display/comparison-table';
import ComparisonEn from './docs-display/comparison-table.en';
import ComparisonReact from './docs-display/comparison-table.tsx?raw';
import ComparisonReactEn from './docs-display/comparison-table.en.tsx?raw';
import ComparisonAngular from './docs-display/comparison-table.component.ts?raw';
import ComparisonAngularEn from './docs-display/comparison-table.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const common = [row('label / locale / dir', 'string', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.')];

export const scatterPlotGuide: ComponentGuide = {
  usage: 'برای دیدن رابطهٔ دو متغیر، مختصات عددی نقطه‌ها و نام هر محور را وارد کنید.',
  accessibility: 'جدول قابل بازکردن، نام و مختصات هر نقطه را به‌صورت متن نشان می‌دهد.',
  example: {...example(Scatter, ScatterReact, ScatterAngular), english: example(ScatterEn, ScatterReactEn, ScatterAngularEn)},
  frameworkApi: {React: {component: 'BaftScatterPlot', members: [row('points / xLabel / yLabel', 'BaftScatterPoint[] / string / string', 'نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.', 'Provide points and labels for the horizontal and vertical axes.'), ...common]},
    Angular: {component: 'BaftScatterPlotComponent', selector: 'baft-scatter-plot', members: [row('points / xLabel / yLabel', 'BaftScatterPoint[] / string / string', 'نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.', 'Provide points and labels for the horizontal and vertical axes.'), ...common]},
    Vue: {component: 'BaftScatterPlot', members: [row('points / xLabel / yLabel', 'BaftScatterPoint[] / string / string', 'نقطه‌ها و عنوان محورهای افقی و عمودی را بدهید.', 'Provide points and labels for the horizontal and vertical axes.'), ...common]}},
};
const comparisonApi = [row('columns / rows', 'BaftComparisonColumn[] / BaftComparisonRow[]', 'شناسه و عنوان یکتا و مقدار هر ویژگی را وارد کنید.', 'Provide unique IDs, labels and values for each feature.'), ...common];
export const comparisonTableGuide: ComponentGuide = {
  usage: 'ویژگی‌های چند گزینه را در یک جدول مقایسه کنید. مقدارها می‌توانند متن، عدد، بله یا خیر باشند.',
  accessibility: 'جدول سرستون و سرردیف دارد. در نمایش باریک، ناحیهٔ جدول با صفحه‌کلید پیمایش می‌شود.',
  example: {...example(Comparison, ComparisonReact, ComparisonAngular), english: example(ComparisonEn, ComparisonReactEn, ComparisonAngularEn)},
  frameworkApi: {React: {component: 'BaftComparisonTable', members: comparisonApi}, Angular: {component: 'BaftComparisonTableComponent', selector: 'baft-comparison-table', members: comparisonApi},
    Vue: {component: 'BaftComparisonTable', members: comparisonApi}},
};
