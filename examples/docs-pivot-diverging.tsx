import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Pivot from './docs-data/pivot-table';
import PivotReact from './docs-data/pivot-table.tsx?raw';
import PivotAngular from './docs-data/pivot-table.component.ts?raw';
import PivotEn from './docs-data/pivot-table.en';
import PivotReactEn from './docs-data/pivot-table.en.tsx?raw';
import PivotAngularEn from './docs-data/pivot-table.en.component.ts?raw';
import Diverging from './docs-display/diverging-bar-chart';
import DivergingReact from './docs-display/diverging-bar-chart.tsx?raw';
import DivergingAngular from './docs-display/diverging-bar-chart.component.ts?raw';
import DivergingEn from './docs-display/diverging-bar-chart.en';
import DivergingReactEn from './docs-display/diverging-bar-chart.en.tsx?raw';
import DivergingAngularEn from './docs-display/diverging-bar-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: string) => ({
  preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت نمایش را تعیین کنید.', 'Set the title, locale and direction.');
const pivotApi = [
  row('records', 'readonly BaftPivotRecord[]', 'هر رکورد شامل row، column و value است. مقدار null خانهٔ بدون داده را نشان می‌دهد.', 'Each record has a row, column and value. Null represents missing data.'),
  row('aggregation', 'sum | average | count', 'روش تجمیع را تعیین کنید. تعداد فقط مقادیر عددی را می‌شمارد و میانگین از رکوردهای اصلی محاسبه می‌شود.', 'Choose aggregation. Count includes numeric values only, and averages use the original records.'),
  row('showTotals', 'boolean · default true', 'جمع‌بندی سطرها و ستون‌ها را نمایش دهید. جدول تا ۱۰٬۰۰۰ خانهٔ داده پشتیبانی می‌کند.', 'Show row and column totals. The table supports up to 10,000 data cells.'), common,
];
const divergingApi = [
  row('values', 'readonly BaftDivergingBar[]', 'برای هر ردیف عنوان و مقدار عددی بدهید. مقدار null با متن بدون داده نمایش داده می‌شود.', 'Provide a label and numeric value for each row. Null is shown as missing data.'),
  row('description', 'string', 'توضیح کوتاه اختیاری برای نمودار بنویسید.', 'Provide an optional short chart description.'), common,
];
export const pivotGuide: ComponentGuide = {
  usage: 'رکوردهای طولی را بر اساس سطر و ستون گروه‌بندی کنید. ترتیب سطر و ستون از نخستین حضور در داده‌ها پیروی می‌کند.',
  accessibility: 'سرستون‌ها و عنوان سطرها در جدول مشخص‌اند. در عرض کم، ناحیهٔ جدول با صفحه‌کلید پیمایش می‌شود.',
  example: {...example(Pivot, PivotReact, PivotAngular, 'data'), english: example(PivotEn, PivotReactEn, PivotAngularEn, 'data')},
  frameworkApi: {React: {component: 'BaftPivotTable', members: pivotApi},
    Angular: {component: 'BaftPivotTableComponent', selector: 'baft-pivot-table', members: pivotApi},
    Vue: {component: 'BaftPivotTable', members: pivotApi}},
};
export const divergingGuide: ComponentGuide = {
  usage: 'مقدارهای مثبت و منفی را پیرامون صفر با مقیاس متقارن مقایسه کنید.',
  accessibility: 'عنوان و مقدار علامت‌دار هر ردیف به‌صورت متن ارائه می‌شود. مقیاس و راهنمای علامت‌ها نیز قابل خواندن‌اند.',
  example: {...example(Diverging, DivergingReact, DivergingAngular, 'display'),
    english: example(DivergingEn, DivergingReactEn, DivergingAngularEn, 'display')},
  frameworkApi: {React: {component: 'BaftDivergingBarChart', members: divergingApi},
    Angular: {component: 'BaftDivergingBarChartComponent', selector: 'baft-diverging-bar-chart', members: divergingApi},
    Vue: {component: 'BaftDivergingBarChart', members: divergingApi}},
};
