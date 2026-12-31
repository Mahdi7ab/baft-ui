import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Tree from './docs-navigation/tree-select';
import TreeReact from './docs-navigation/tree-select.tsx?raw';
import TreeAngular from './docs-navigation/tree-select.component.ts?raw';
import TreeEn from './docs-navigation/tree-select.en';
import TreeReactEn from './docs-navigation/tree-select.en.tsx?raw';
import TreeAngularEn from './docs-navigation/tree-select.en.component.ts?raw';
import Filter from './docs-data/filter-builder';
import FilterReact from './docs-data/filter-builder.tsx?raw';
import FilterAngular from './docs-data/filter-builder.component.ts?raw';
import FilterEn from './docs-data/filter-builder.en';
import FilterReactEn from './docs-data/filter-builder.en.tsx?raw';
import FilterAngularEn from './docs-data/filter-builder.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: string) => ({
  preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را مشخص کنید.', 'Set the label, locale and direction.');
const treeApi = [
  row('nodes', 'readonly BaftTreeNode[]', 'شناسهٔ یکتا و عنوان هر گزینه را بدهید. غیرفعال بودن به فرزندان نیز منتقل می‌شود.', 'Give each node a unique ID and label. Disabled branches also disable their descendants.'),
  row('selectedId / onSelect / selectChange / select', 'string / callback / output / event', 'شناسهٔ گزینهٔ نهایی را در برنامه نگه دارید. انتخاب شاخه فقط آن را باز یا بسته می‌کند.', 'Keep the selected leaf ID in your app. Selecting a branch expands or collapses it.'),
  row('placeholder', 'string', 'متن جایگزین هنگام نبود انتخاب را تعیین کنید.', 'Set the text shown before a leaf is selected.'), common,
];
const filterApi = [
  row('fields', 'readonly BaftFilterField[]', 'فیلدهای متنی، عددی، تاریخ یا انتخابی را با شناسهٔ یکتا تعریف کنید. فیلد انتخابی به options نیاز دارد.', 'Define unique text, number, date or choice fields. Choice fields require options.'),
  row('value', 'BaftFilterExpression', 'حالت all یا any و فهرست شرط‌های دارای شناسه را کنترل کنید.', 'Control the all/any match mode and the list of rules with unique IDs.'),
  row('onChange / valueChange / value-change', 'callback / output / event', 'با هر تغییر، عبارت جدید را در برنامه ذخیره کنید.', 'Store the updated expression after each change.'),
  row('onApply / apply', 'callback / output / event', 'هنگام اعمال شرط‌های معتبر، عبارت را دریافت کنید.', 'Receive the valid expression when the user applies it.'), common,
];
export const treeSelectGuide: ComponentGuide = {
  usage: 'برای انتخاب یک گزینهٔ نهایی از ساختار سلسله‌مراتبی، فهرست را با جست‌وجو و مسیر انتخاب نمایش دهید.',
  accessibility: 'با Tab به عنوان فهرست بروید و با Enter آن را باز کنید. با کلیدهای جهت‌دار در درخت حرکت کنید و با Escape به عنوان بازگردید.',
  example: {...example(Tree, TreeReact, TreeAngular, 'navigation'), english: example(TreeEn, TreeReactEn, TreeAngularEn, 'navigation')},
  frameworkApi: {React: {component: 'BaftTreeSelect', members: treeApi},
    Angular: {component: 'BaftTreeSelectComponent', selector: 'baft-tree-select', members: treeApi},
    Vue: {component: 'BaftTreeSelect', members: treeApi}},
};
export const filterBuilderGuide: ComponentGuide = {
  usage: 'شرط‌ها را از فیلدها و عملگرهای مناسب بسازید. برنامه عبارت را نگه می‌دارد و هنگام اعمال از آن استفاده می‌کند.',
  accessibility: 'هر شرط گروهی با برچسب و کنترل‌های بومی است. پس از افزودن یا حذف، فوکوس به شرط بعدی یا دکمهٔ افزودن منتقل می‌شود.',
  example: {...example(Filter, FilterReact, FilterAngular, 'data'), english: example(FilterEn, FilterReactEn, FilterAngularEn, 'data')},
  frameworkApi: {React: {component: 'BaftFilterBuilder', members: filterApi},
    Angular: {component: 'BaftFilterBuilderComponent', selector: 'baft-filter-builder', members: filterApi},
    Vue: {component: 'BaftFilterBuilder', members: filterApi}},
};
