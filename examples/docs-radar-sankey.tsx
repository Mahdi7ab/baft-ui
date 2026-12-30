import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Radar from './docs-display/radar-chart';
import RadarReact from './docs-display/radar-chart.tsx?raw';
import RadarAngular from './docs-display/radar-chart.component.ts?raw';
import RadarEn from './docs-display/radar-chart.en';
import RadarReactEn from './docs-display/radar-chart.en.tsx?raw';
import RadarAngularEn from './docs-display/radar-chart.en.component.ts?raw';
import Sankey from './docs-display/sankey-chart';
import SankeyReact from './docs-display/sankey-chart.tsx?raw';
import SankeyAngular from './docs-display/sankey-chart.component.ts?raw';
import SankeyEn from './docs-display/sankey-chart.en';
import SankeyReactEn from './docs-display/sankey-chart.en.tsx?raw';
import SankeyAngularEn from './docs-display/sankey-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.');
const radarApi = [
  row('axes', 'readonly string[]', '۳ تا ۱۲ شاخص یکتا را به ترتیب مشخص کنید.', 'Provide 3 to 12 unique metrics in order.'),
  row('series', 'readonly BaftRadarSeries[]', 'تا چهار مجموعه با عنوان و مقدارهای هم‌تعداد شاخص‌ها بدهید.', 'Provide up to four series with one value per metric.'),
  row('max', 'number', 'حد بالای مثبت مقیاس مشترک را تعیین کنید. پیش‌فرض ۱۰۰ است.', 'Set the positive maximum of the shared scale. The default is 100.'), common,
];
const sankeyApi = [
  row('sources / targets', 'readonly BaftFlowNode[]', 'مبدأها و مقصدها را با شناسه و عنوان مشخص کنید.', 'Provide source and target nodes with IDs and labels.'),
  row('links', 'readonly BaftFlowLink[]', 'مبدأ، مقصد و مقدار نامنفی هر پیوند را بدهید. هر جفت باید یکتا باشد.', 'Provide unique source and target pairs with non-negative values.'), common,
];
export const radarGuide: ComponentGuide = {
  usage: 'مجموعه‌ها را روی شاخص‌های مشترک و مقیاس یکسان مقایسه کنید.',
  accessibility: 'شمارهٔ شاخص‌ها و الگوی خط‌ها مجموعه‌ها را مشخص می‌کنند. جدول بازشونده مقدارهای دقیق را نشان می‌دهد.',
  example: {...example(Radar, RadarReact, RadarAngular), english: example(RadarEn, RadarReactEn, RadarAngularEn)},
  frameworkApi: {React: {component: 'BaftRadarChart', members: radarApi},
    Angular: {component: 'BaftRadarChartComponent', selector: 'baft-radar-chart', members: radarApi},
    Vue: {component: 'BaftRadarChart', members: radarApi}},
};
export const sankeyGuide: ComponentGuide = {
  usage: 'جریان وزن‌دار بین مبدأها و مقصدها را نمایش دهید. پیوندهای با مقدار صفر نمایش داده نمی‌شوند.',
  accessibility: 'ناحیهٔ نمودار با صفحه‌کلید پیمایش می‌شود. جدول بازشونده جزئیات پیوندها را فراهم می‌کند.',
  example: {...example(Sankey, SankeyReact, SankeyAngular), english: example(SankeyEn, SankeyReactEn, SankeyAngularEn)},
  frameworkApi: {React: {component: 'BaftSankeyChart', members: sankeyApi},
    Angular: {component: 'BaftSankeyChartComponent', selector: 'baft-sankey-chart', members: sankeyApi},
    Vue: {component: 'BaftSankeyChart', members: sankeyApi}},
};
