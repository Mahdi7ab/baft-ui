import type {ComponentType} from 'react';
import type {ComponentGuide, DocsApiRows} from './docs-component-guide';
import Schedule from './docs-display/schedule-calendar';
import ScheduleReact from './docs-display/schedule-calendar.tsx?raw';
import ScheduleAngular from './docs-display/schedule-calendar.component.ts?raw';
import ScheduleEn from './docs-display/schedule-calendar.en';
import ScheduleReactEn from './docs-display/schedule-calendar.en.tsx?raw';
import ScheduleAngularEn from './docs-display/schedule-calendar.en.component.ts?raw';
import Command from './docs-navigation/command-palette';
import CommandReact from './docs-navigation/command-palette.tsx?raw';
import CommandAngular from './docs-navigation/command-palette.component.ts?raw';
import CommandEn from './docs-navigation/command-palette.en';
import CommandReactEn from './docs-navigation/command-palette.en.tsx?raw';
import CommandAngularEn from './docs-navigation/command-palette.en.component.ts?raw';

const example = (Preview: ComponentType, react: string, angular: string, category: 'display' | 'navigation' = 'display'): ComponentGuide['example']['english'] =>
  ({preview: <div className={`ref-docs-${category}-example`}><Preview/></div>,
    snippets: [{framework: 'React', code: react}, {framework: 'Angular', code: angular}]});
const row = (name: string, values: string, description: string, descriptionEn: string): DocsApiRows[number] =>
  ({name, values, description, descriptionEn});
const common = row('label / locale / dir', 'string / string / rtl | ltr', 'عنوان، زبان و جهت را مشخص کنید.', 'Set the title, locale and direction.');
const scheduleApi = [
  row('month / selectedDate', 'string', 'تاریخ ISO میلادی را برای ماه و روز انتخابی بدهید.', 'Provide Gregorian ISO dates for the month anchor and selected day.'),
  row('calendar', 'jalali | gregorian | islamic-civil', 'نوع تقویم نمایشی را تعیین کنید. پیش‌فرض جلالی است.', 'Choose the display calendar. The default is Jalali.'),
  row('events', 'readonly BaftAgendaEvent[]', 'رویدادها باید شناسهٔ یکتا داشته باشند. چند رویداد می‌توانند در یک روز باشند.', 'Provide events with unique IDs. Multiple events may share a date.'),
  row('onMonthChange / monthChange · onDateSelect / dateSelect', '(date: string) => void', 'تغییر ماه و انتخاب روز را در برنامه مدیریت کنید.', 'Handle month navigation and date selection in your app.'),
  row('selectableEvents / selectedId / onEventSelect', 'boolean / string / callback', 'انتخاب رویداد را فعال و شناسه را مدیریت کنید.', 'Enable event selection and manage the selected ID.'), common,
];
const commandApi = [
  row('commands', 'readonly BaftCommand[]', 'فرمان‌ها را با شناسهٔ یکتا، عنوان و گروه یا کلیدواژهٔ اختیاری بدهید.', 'Provide unique IDs, labels and optional groups or keywords.'),
  row('open', 'boolean', 'باز بودن پنجره را در برنامه کنترل کنید.', 'Control whether the modal is open.'),
  row('onOpenChange / openChange · onCommandSelect / commandSelect', 'callbacks / outputs', 'درخواست بستن و شناسهٔ فرمان را مدیریت کنید.', 'Handle close requests and selected command IDs.'), common,
];
export const scheduleGuide: ComponentGuide = {
  usage: 'ماه را با تاریخ ISO مشخص کنید. انتخاب روز، برنامهٔ همان روز را نشان می‌دهد.',
  accessibility: 'با Tab به کنترل‌های ماه و تقویم بروید. کلیدهای جهت‌دار بین روزها حرکت می‌کنند و رویدادها با صفحه‌کلید انتخاب می‌شوند.',
  example: {...example(Schedule, ScheduleReact, ScheduleAngular), english: example(ScheduleEn, ScheduleReactEn, ScheduleAngularEn)},
  frameworkApi: {React: {component: 'BaftScheduleCalendar', members: scheduleApi},
    Angular: {component: 'BaftScheduleCalendarComponent', selector: 'baft-schedule-calendar', members: scheduleApi},
    Vue: {component: 'BaftScheduleCalendar', members: scheduleApi}},
};
export const commandGuide: ComponentGuide = {
  usage: 'پنجرهٔ فرمان‌ها را با وضعیت open باز کنید و شناسهٔ فرمان انتخاب‌شده را در برنامه مدیریت کنید.',
  accessibility: 'با Tab به دکمهٔ بازکردن بروید. پنجرهٔ بومی فوکوس را نگه می‌دارد. کلیدهای جهت‌دار بین نتایج حرکت می‌کنند و Escape درخواست بستن می‌دهد.',
  example: {...example(Command, CommandReact, CommandAngular, 'navigation'), english: example(CommandEn, CommandReactEn, CommandAngularEn, 'navigation')},
  frameworkApi: {React: {component: 'BaftCommandPalette', members: commandApi},
    Angular: {component: 'BaftCommandPaletteComponent', selector: 'baft-command-palette', members: commandApi},
    Vue: {component: 'BaftCommandPalette', members: commandApi}},
};
