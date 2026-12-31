import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Cohort from './docs-data/cohort-table';
import CohortReact from './docs-data/cohort-table.tsx?raw';
import CohortAngular from './docs-data/cohort-table.component.ts?raw';
import CohortEn from './docs-data/cohort-table.en';
import CohortReactEn from './docs-data/cohort-table.en.tsx?raw';
import CohortAngularEn from './docs-data/cohort-table.en.component.ts?raw';
import Bump from './docs-display/bump-chart';
import BumpReact from './docs-display/bump-chart.tsx?raw';
import BumpAngular from './docs-display/bump-chart.component.ts?raw';
import BumpEn from './docs-display/bump-chart.en';
import BumpReactEn from './docs-display/bump-chart.en.tsx?raw';
import BumpAngularEn from './docs-display/bump-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: string) => ({
  preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
  snippets: [{framework: 'React' as const, code: react}, {framework: 'Angular' as const, code: angular}],
});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت نمایش را تعیین کنید.', 'Set the title, locale and direction.');
const periods = row('periods', 'readonly string[]', 'عنوان دوره‌ها را به ترتیب زمانی وارد کنید.', 'Provide period labels in chronological order.');
const cohortApi = [periods,
  row('cohorts', 'readonly BaftCohort[]', 'هر گروه شامل label، size و retained است. تعداد باقی‌مانده باید بین صفر و اندازهٔ گروه باشد. مقدار null یعنی هنوز مشاهده نشده.', 'Each cohort has a label, positive integer size and retained counts between zero and size. Null means not observed.'),
  row('showCounts', 'boolean · default true', 'تعداد باقی‌مانده را کنار درصد نگهداشت نمایش دهید. حداکثر ۵۰ گروه و ۲۴ دوره پشتیبانی می‌شود.', 'Show retained counts alongside percentages. Up to 50 cohorts and 24 periods are supported.'), common,
];
const bumpApi = [periods,
  row('series', 'readonly BaftRankSeries[]', 'هر مجموعه یک label و آرایهٔ ranks به طول دوره‌ها دارد. رتبه‌ها از ۱ تا ۱۰ هستند و null اتصال خط را قطع می‌کند. حداکثر ۴ مجموعه و ۸ دوره پشتیبانی می‌شود.', 'Each series has a label and ranks matching the periods. Ranks range from 1 to 10 and null breaks the line. Up to 4 series and 8 periods are supported.'), common,
];
export const cohortGuide: ComponentGuide = {
  usage: 'درصد نگهداشت هر گروه را نسبت به اندازهٔ اولیهٔ آن در دوره‌های بعدی مقایسه کنید.',
  accessibility: 'هر خانه درصد و تعداد را به‌صورت متن نشان می‌دهد. جدول سرسطر و سرستون دارد و در عرض کم با صفحه‌کلید پیمایش می‌شود.',
  example: {...example(Cohort, CohortReact, CohortAngular, 'data'), english: example(CohortEn, CohortReactEn, CohortAngularEn, 'data')},
  frameworkApi: {React: {component: 'BaftCohortTable', members: cohortApi}, Angular: {component: 'BaftCohortTableComponent', selector: 'baft-cohort-table', members: cohortApi}, Vue: {component: 'BaftCohortTable', members: cohortApi}},
};
export const bumpGuide: ComponentGuide = {
  usage: 'تغییر رتبهٔ مجموعه‌ها را در چند دوره دنبال کنید. رتبهٔ ۱ در بالای نمودار قرار می‌گیرد.',
  accessibility: 'الگوی خط و عنوان، مجموعه‌ها را مشخص می‌کنند. جدول رتبه‌ها از طریق کنترل بازشونده در دسترس است.',
  example: {...example(Bump, BumpReact, BumpAngular, 'display'), english: example(BumpEn, BumpReactEn, BumpAngularEn, 'display')},
  frameworkApi: {React: {component: 'BaftBumpChart', members: bumpApi}, Angular: {component: 'BaftBumpChartComponent', selector: 'baft-bump-chart', members: bumpApi}, Vue: {component: 'BaftBumpChart', members: bumpApi}},
};
