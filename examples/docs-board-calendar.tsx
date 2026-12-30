import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Board from './docs-data/kanban-board';
import BoardReact from './docs-data/kanban-board.tsx?raw';
import BoardAngular from './docs-data/kanban-board.component.ts?raw';
import BoardEn from './docs-data/kanban-board.en';
import BoardReactEn from './docs-data/kanban-board.en.tsx?raw';
import BoardAngularEn from './docs-data/kanban-board.en.component.ts?raw';
import Calendar from './docs-display/calendar-heatmap';
import CalendarReact from './docs-display/calendar-heatmap.tsx?raw';
import CalendarAngular from './docs-display/calendar-heatmap.component.ts?raw';
import CalendarEn from './docs-display/calendar-heatmap.en';
import CalendarReactEn from './docs-display/calendar-heatmap.en.tsx?raw';
import CalendarAngularEn from './docs-display/calendar-heatmap.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, className = 'ref-docs-display-example'): ComponentGuide['example']['english'] =>
  ({preview: <div className={className}><Preview/></div>, snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] => ({name, values, description, descriptionEn});
const common = [row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را تعیین کنید.', 'Set the title, locale and direction.')];
const boardApi = [
  row('columns / cards', 'readonly BaftBoardColumn[] / readonly BaftBoardCard[]', 'ستون‌ها و کارت‌ها باید شناسهٔ یکتا داشته باشند. هر کارت به یک ستون موجود اشاره می‌کند.', 'Provide unique column and card IDs. Each card must reference an existing column.'),
  row('movable / disabled', 'boolean', 'امکان انتقال کارت را فعال یا غیرفعال کنید.', 'Enable card movement or disable the controls.'),
  row('onCardMove / cardMove', 'BaftBoardMove', 'درخواست انتقال را دریافت و آرایهٔ کارت‌ها را در برنامه به‌روز کنید.', 'Handle the move request and update the cards in your app.'),
  ...common,
];
const calendarApi = [
  row('year / values', 'number / readonly BaftCalendarHeatmapValue[]', 'سال میلادی و مقدار نامنفی هر تاریخ یکتای YYYY-MM-DD را بدهید.', 'Provide a Gregorian year and a non-negative value for each unique YYYY-MM-DD date.'),
  row('weekStartsOn', '0 | 1 | 2 | 3 | 4 | 5 | 6', 'روز آغاز هفته از یکشنبه برابر صفر است. پیش‌فرض با زبان هماهنگ است.', 'Set the first weekday, with Sunday as zero. The default follows the locale.'),
  ...common,
];
export const kanbanGuide: ComponentGuide = {
  usage: 'کارت‌ها را در ستون‌های روند کار نمایش دهید. پس از دریافت درخواست انتقال، داده‌های کارت را در برنامه به‌روز کنید.',
  accessibility: 'هر کارت یک فهرست انتخاب برای انتقال با صفحه‌کلید دارد. درخواست انتقال برای فناوری‌های کمکی اعلام می‌شود.',
  example: {...example(Board, BoardReact, BoardAngular, 'ref-docs-data-example'),
    english: example(BoardEn, BoardReactEn, BoardAngularEn, 'ref-docs-data-example')},
  frameworkApi: {React: {component: 'BaftKanbanBoard', members: boardApi},
    Angular: {component: 'BaftKanbanBoardComponent', selector: 'baft-kanban-board', members: boardApi},
    Vue: {component: 'BaftKanbanBoard', members: boardApi}},
};
export const calendarHeatmapGuide: ComponentGuide = {
  usage: 'فعالیت روزانه را در یک سال میلادی نمایش دهید. روزهای بدون داده از روزهای دارای مقدار صفر جدا می‌شوند.',
  accessibility: 'ناحیهٔ تقویم با صفحه‌کلید پیمایش می‌شود. جزئیات روزانه در جدول بازشونده قابل خواندن است.',
  example: {...example(Calendar, CalendarReact, CalendarAngular), english: example(CalendarEn, CalendarReactEn, CalendarAngularEn)},
  frameworkApi: {React: {component: 'BaftCalendarHeatmap', members: calendarApi},
    Angular: {component: 'BaftCalendarHeatmapComponent', selector: 'baft-calendar-heatmap', members: calendarApi},
    Vue: {component: 'BaftCalendarHeatmap', members: calendarApi}},
};
