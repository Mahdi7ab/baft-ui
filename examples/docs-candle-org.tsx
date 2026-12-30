import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Candle from './docs-display/candlestick-chart';
import CandleReact from './docs-display/candlestick-chart.tsx?raw';
import CandleAngular from './docs-display/candlestick-chart.component.ts?raw';
import CandleEn from './docs-display/candlestick-chart.en';
import CandleReactEn from './docs-display/candlestick-chart.en.tsx?raw';
import CandleAngularEn from './docs-display/candlestick-chart.en.component.ts?raw';
import Org from './docs-display/org-chart';
import OrgReact from './docs-display/org-chart.tsx?raw';
import OrgAngular from './docs-display/org-chart.component.ts?raw';
import OrgEn from './docs-display/org-chart.en';
import OrgReactEn from './docs-display/org-chart.en.tsx?raw';
import OrgAngularEn from './docs-display/org-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.');
const candleApi = [
  row('values', 'readonly BaftCandle[]', 'برای هر تاریخ یکتا، قیمت‌های باز، بیشترین، کمترین و بسته‌شدن را بدهید.', 'Provide unique dates and open, high, low and close prices.'),
  row('unit', 'string', 'واحد نمایش اختیاری است.', 'Optionally provide a display unit.'), common,
];
export const candlestickGuide: ComponentGuide = {
  usage: 'قیمت باز، بیشترین، کمترین و بسته‌شدن هر روز را نمایش دهید. تاریخ‌ها به‌ترتیب زمانی نمایش داده می‌شوند.',
  accessibility: 'ناحیهٔ نمودار با صفحه‌کلید پیمایش می‌شود. جدول بازشونده مقدارهای دقیق را نشان می‌دهد.',
  example: {...example(Candle, CandleReact, CandleAngular), english: example(CandleEn, CandleReactEn, CandleAngularEn)},
  frameworkApi: {React: {component: 'BaftCandlestickChart', members: candleApi},
    Angular: {component: 'BaftCandlestickChartComponent', selector: 'baft-candlestick-chart', members: candleApi},
    Vue: {component: 'BaftCandlestickChart', members: candleApi}},
};
const orgApi = [
  row('nodes', 'readonly BaftOrgNode[]', 'اعضا و زیرمجموعه‌ها را با شناسهٔ یکتا مشخص کنید.', 'Provide members and their reports with unique IDs.'),
  row('defaultExpandedDepth', 'number', 'تعداد سطح‌های باز اولیه را تعیین کنید. پیش‌فرض یک است.', 'Set the initial number of expanded levels. The default is one.'),
  row('selectable / selectedId', 'boolean / string', 'انتخاب عضو و شناسهٔ انتخاب‌شده را تعیین کنید.', 'Enable member selection and provide the selected ID.'),
  row('onNodeSelect / nodeSelect', '(id: string) => void', 'درخواست انتخاب را در برنامه مدیریت کنید.', 'Handle selection requests in your app.'), common,
];
export const orgChartGuide: ComponentGuide = {
  usage: 'رابطهٔ سرپرست و اعضای تیم را با شاخه‌های بازشونده نمایش دهید.',
  accessibility: 'شاخه‌ها با جزئیات بومی باز می‌شوند. انتخاب اعضا از طریق دکمه‌های صفحه‌کلید انجام می‌شود.',
  example: {...example(Org, OrgReact, OrgAngular), english: example(OrgEn, OrgReactEn, OrgAngularEn)},
  frameworkApi: {React: {component: 'BaftOrgChart', members: orgApi},
    Angular: {component: 'BaftOrgChartComponent', selector: 'baft-org-chart', members: orgApi},
    Vue: {component: 'BaftOrgChart', members: orgApi}},
};
