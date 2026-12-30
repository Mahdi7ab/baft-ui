import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Agenda from './docs-display/agenda';
import AgendaReact from './docs-display/agenda.tsx?raw';
import AgendaAngular from './docs-display/agenda.component.ts?raw';
import AgendaEn from './docs-display/agenda.en';
import AgendaReactEn from './docs-display/agenda.en.tsx?raw';
import AgendaAngularEn from './docs-display/agenda.en.component.ts?raw';
import Treemap from './docs-display/treemap';
import TreemapReact from './docs-display/treemap.tsx?raw';
import TreemapAngular from './docs-display/treemap.component.ts?raw';
import TreemapEn from './docs-display/treemap.en';
import TreemapReactEn from './docs-display/treemap.en.tsx?raw';
import TreemapAngularEn from './docs-display/treemap.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.');
const agendaApi = [
  row('events', 'readonly BaftAgendaEvent[]', 'شناسه، عنوان و تاریخ YYYY-MM-DD را بدهید. ساعت‌های اختیاری HH:mm هستند و بر اساس زمان محلی میزبان تفسیر می‌شوند.', 'Provide unique IDs, titles and YYYY-MM-DD dates. Optional HH:mm times use the host’s civil time zone.'),
  row('selectable / selectedId', 'boolean / string', 'انتخاب رویداد را فعال و شناسهٔ انتخاب‌شده را تعیین کنید.', 'Enable event selection and provide the selected ID.'),
  row('onEventSelect / eventSelect', '(id: string) => void', 'شناسهٔ انتخاب‌شده را در برنامه نگه دارید.', 'Store the requested event ID in your app.'),
  common,
];
const treemapApi = [
  row('nodes', 'readonly BaftTreemapNode[]', 'هر برگ مقدار نامنفی دارد و هر گروه فرزندان دارد. شناسه‌ها در کل درخت یکتا هستند.', 'Leaves have non-negative values and groups have children. IDs must be unique across the tree.'),
  common,
];
export const agendaGuide: ComponentGuide = {
  usage: 'رویدادها را با تاریخ و ساعت محلی نمایش دهید. برای انتخاب رویداد، شناسه را در برنامه نگه دارید.',
  accessibility: 'گروه‌ها و زمان‌ها ساختار معنایی دارند. در حالت انتخاب، دکمه‌ها با صفحه‌کلید کار می‌کنند.',
  example: {...example(Agenda, AgendaReact, AgendaAngular), english: example(AgendaEn, AgendaReactEn, AgendaAngularEn)},
  frameworkApi: {React: {component: 'BaftAgenda', members: agendaApi},
    Angular: {component: 'BaftAgendaComponent', selector: 'baft-agenda', members: agendaApi},
    Vue: {component: 'BaftAgenda', members: agendaApi}},
};
export const treemapGuide: ComponentGuide = {
  usage: 'سهم داده‌های سلسله‌مراتبی را با مساحت مستطیل‌ها نمایش دهید. مقدار گروه از مجموع برگ‌ها محاسبه می‌شود.',
  accessibility: 'جدول بازشونده نام، مقدار و سهم همهٔ گره‌ها را برای فناوری‌های کمکی فراهم می‌کند.',
  example: {...example(Treemap, TreemapReact, TreemapAngular), english: example(TreemapEn, TreemapReactEn, TreemapAngularEn)},
  frameworkApi: {React: {component: 'BaftTreemap', members: treemapApi},
    Angular: {component: 'BaftTreemapComponent', selector: 'baft-treemap', members: treemapApi},
    Vue: {component: 'BaftTreemap', members: treemapApi}},
};
