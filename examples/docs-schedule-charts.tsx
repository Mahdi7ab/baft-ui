import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Pareto from './docs-display/pareto-chart';
import ParetoEn from './docs-display/pareto-chart.en';
import ParetoReact from './docs-display/pareto-chart.tsx?raw';
import ParetoReactEn from './docs-display/pareto-chart.en.tsx?raw';
import ParetoAngular from './docs-display/pareto-chart.component.ts?raw';
import ParetoAngularEn from './docs-display/pareto-chart.en.component.ts?raw';
import Gantt from './docs-display/gantt-chart';
import GanttEn from './docs-display/gantt-chart.en';
import GanttReact from './docs-display/gantt-chart.tsx?raw';
import GanttReactEn from './docs-display/gantt-chart.en.tsx?raw';
import GanttAngular from './docs-display/gantt-chart.component.ts?raw';
import GanttAngularEn from './docs-display/gantt-chart.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string): ComponentGuide['example']['english'] =>
  ({preview: <div className="ref-docs-display-example"><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const common = [row('label / locale / dir', 'string', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.')];
const paretoApi = [row('items', 'readonly BaftParetoItem[]', 'نام و مقدار نامنفی هر دسته را وارد کنید.', 'Provide a label and non-negative value for each category.'), ...common];
const ganttApi = [row('tasks', 'readonly BaftGanttTask[]', 'شناسه، نام، تاریخ آغاز و پایان و پیشرفت اختیاری هر کار را وارد کنید.', 'Provide a unique ID, label, inclusive start and end dates, and optional progress for each task.'), ...common];

export const paretoGuide: ComponentGuide = {
  usage: 'دسته‌ها را بر اساس مقدار و سهم تجمعی مقایسه کنید. نمودار دسته‌ها را به‌ترتیب نزولی مرتب می‌کند.',
  accessibility: 'جدول بازشونده مقدار و سهم تجمعی هر دسته را نشان می‌دهد. نمودار در عرض کم با صفحه‌کلید پیمایش می‌شود.',
  example: {...example(Pareto, ParetoReact, ParetoAngular), english: example(ParetoEn, ParetoReactEn, ParetoAngularEn)},
  frameworkApi: {React: {component: 'BaftParetoChart', members: paretoApi},
    Angular: {component: 'BaftParetoChartComponent', selector: 'baft-pareto-chart', members: paretoApi},
    Vue: {component: 'BaftParetoChart', members: paretoApi}},
};
export const ganttGuide: ComponentGuide = {
  usage: 'بازهٔ زمانی و پیشرفت کارها را نمایش دهید. تاریخ‌ها به‌صورت میلادی YYYY-MM-DD و شامل روز پایان هستند.',
  accessibility: 'نام، تاریخ و پیشرفت هر کار به‌صورت متن در فهرست خوانده می‌شود.',
  example: {...example(Gantt, GanttReact, GanttAngular), english: example(GanttEn, GanttReactEn, GanttAngularEn)},
  frameworkApi: {React: {component: 'BaftGanttChart', members: ganttApi},
    Angular: {component: 'BaftGanttChartComponent', selector: 'baft-gantt-chart', members: ganttApi},
    Vue: {component: 'BaftGanttChart', members: ganttApi}},
};
