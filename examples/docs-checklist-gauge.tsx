import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Checklist from './docs-forms/checklist';
import ChecklistReact from './docs-forms/checklist.tsx?raw';
import ChecklistAngular from './docs-forms/checklist.component.ts?raw';
import ChecklistEn from './docs-forms/checklist.en';
import ChecklistReactEn from './docs-forms/checklist.en.tsx?raw';
import ChecklistAngularEn from './docs-forms/checklist.en.component.ts?raw';
import Gauge from './docs-display/gauge-chart';
import GaugeReact from './docs-display/gauge-chart.tsx?raw';
import GaugeAngular from './docs-display/gauge-chart.component.ts?raw';
import GaugeEn from './docs-display/gauge-chart.en';
import GaugeReactEn from './docs-display/gauge-chart.en.tsx?raw';
import GaugeAngularEn from './docs-display/gauge-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, className: string): ComponentGuide['example']['english'] =>
  ({preview: <div className={className}><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.');
const checklistApi = [
  row('items / checkedIds', 'readonly BaftChecklistItem[] / readonly string[]', 'شناسه‌های یکتا و انتخاب‌های فعلی را بدهید. گزینهٔ غیرفعال در انتخاب گروهی تغییر نمی‌کند.', 'Provide unique IDs and current selections. Bulk selection leaves disabled items unchanged.'),
  row('onCheckedChange / checkedIdsChange / update:checkedIds', 'string[]', 'درخواست تغییر را دریافت و انتخاب‌ها را در برنامه به‌روز کنید.', 'Handle the change request and update selections in your app.'),
  row('selectAll / disabled', 'boolean', 'انتخاب گروهی را پنهان کنید یا فهرست را غیرفعال کنید.', 'Hide the bulk selection control or disable the checklist.'),
  common,
];
const gaugeApi = [
  row('value / min / max / target', 'number', 'مقدار و هدف اختیاری باید در محدوده باشند. پیش‌فرض محدوده صفر تا صد است.', 'The value and optional target must be within the range. The default range is 0 to 100.'),
  row('unit / description', 'string', 'واحد و توضیح اختیاری را اضافه کنید.', 'Add an optional unit and description.'),
  common,
];
export const checklistGuide: ComponentGuide = {
  usage: 'برای انتخاب چند مورد و نمایش پیشرفت انتخاب از فهرست استفاده کنید. انتخاب‌ها را در برنامه نگه دارید.',
  accessibility: 'چک‌باکس‌ها با صفحه‌کلید کار می‌کنند و انتخاب ناقص گروهی اعلام می‌شود.',
  example: {...example(Checklist, ChecklistReact, ChecklistAngular, 'ref-docs-form-example'),
    english: example(ChecklistEn, ChecklistReactEn, ChecklistAngularEn, 'ref-docs-form-example')},
  frameworkApi: {React: {component: 'BaftChecklist', members: checklistApi},
    Angular: {component: 'BaftChecklistComponent', selector: 'baft-checklist', members: checklistApi},
    Vue: {component: 'BaftChecklist', members: checklistApi}},
};
export const gaugeGuide: ComponentGuide = {
  usage: 'یک مقدار را در محدوده‌ای مشخص و همراه با هدف اختیاری نمایش دهید. مقیاس همیشه از چپ به راست افزایش می‌یابد.',
  accessibility: 'مقدار، هدف و محدوده به‌صورت متن در دسترس هستند. شکل نشانگر تزئینی است.',
  example: {...example(Gauge, GaugeReact, GaugeAngular, 'ref-docs-display-example'),
    english: example(GaugeEn, GaugeReactEn, GaugeAngularEn, 'ref-docs-display-example')},
  frameworkApi: {React: {component: 'BaftGaugeChart', members: gaugeApi},
    Angular: {component: 'BaftGaugeChartComponent', selector: 'baft-gauge-chart', members: gaugeApi},
    Vue: {component: 'BaftGaugeChart', members: gaugeApi}},
};
