import {agendaModel, type BaftAgendaEvent} from './agenda';
import {calendarGrid, formatDate} from './calendar/grid';
import {shiftCalendarMonth} from './calendar/navigation';
import {dateEdges, dateMonthName, readDate, writeDate, type BaftCalendar, type BaftCalendarLocale} from './calendar/systems';

/** The month anchor and selection use Gregorian ISO civil dates in every calendar. */
export function scheduleCalendarModel(month: string, events: readonly BaftAgendaEvent[], selectedDate?: string,
  calendar: BaftCalendar = 'jalali', locale: BaftCalendarLocale = 'fa') {
  const text = locale === 'fa'
    ? {invalid: 'داده‌های تقویم برنامه معتبر نیستند.', previous: 'ماه قبل', next: 'ماه بعد',
      select: 'برای دیدن برنامه یک روز را انتخاب کنید.', empty: 'بدون رویداد', event: 'رویداد', events: 'رویداد',
      legend: 'عدد زیر هر روز تعداد رویدادهای آن روز است.'}
    : {invalid: 'The schedule calendar data is invalid.', previous: 'Previous month', next: 'Next month',
      select: 'Select a day to view its schedule.', empty: 'No events', event: 'event', events: 'events',
      legend: 'The number below a day shows its event count.'};
  if (!['jalali', 'gregorian', 'islamic-civil'].includes(calendar) || typeof month !== 'string') return {text, error: text.invalid} as const;
  const parts = readDate(calendar, month), agenda = agendaModel(events, locale);
  if (!parts || agenda.error !== null || (selectedDate !== undefined && !readDate(calendar, selectedDate))) return {text, error: text.invalid} as const;
  const {first, last} = dateEdges(calendar), min = writeDate(calendar, ...first)!, max = writeDate(calendar, ...last)!;
  const grid = calendarGrid(calendar, month, min, max, locale);
  const key = (iso: string) => readDate(calendar, iso)?.slice(0, 2).join('-');
  const move = (delta: number) => {
    const next = shiftCalendarMonth(calendar, month, delta);
    return next && key(next) !== key(month) ? next : null;
  };
  const groups = new Map(agenda.groups.map(g => [g.date, g.events]));
  const numbers = new Intl.NumberFormat(locale);
  const rows = grid.rows.map(row => row.map(cell => {
    if (!cell) return null;
    const count = groups.get(cell.iso)?.length ?? 0;
    const countLabel = numbers.format(count);
    return {...cell, count, countLabel, accessible: cell.label + ', ' + (count ? countLabel + ' ' + (count === 1 ? text.event : text.events) : text.empty)};
  }));
  const dates = rows.flat().flatMap(cell => cell ? [cell.iso] : []);
  const selected = selectedDate && dates.includes(selectedDate) ? selectedDate : null;
  const title = dateMonthName(calendar, parts[1], locale) + ' ' + new Intl.NumberFormat(locale, {useGrouping: false}).format(parts[0]);
  return {text, error: null, title, rows, dates, hasEvents: rows.some(row => row.some(cell => !!cell?.count)),
    weekdays: grid.weekdays, previous: move(-1), next: move(1),
    selected, selectedLabel: selected ? formatDate(selected, calendar, locale) : null,
    selectedEvents: selected ? groups.get(selected) ?? [] : []} as const;
}

/** Move focus within the visible month. Native buttons retain Enter and Space behavior. */
export function moveScheduleFocus(event: KeyboardEvent, dates: readonly string[], target?: HTMLButtonElement) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const button = target ?? event.currentTarget as HTMLButtonElement, index = dates.indexOf(button.dataset.date ?? '');
  if (index < 0) return;
  const rtl = button.ownerDocument.defaultView?.getComputedStyle(button).direction === 'rtl';
  const column = Number(button.dataset.column);
  const delta = ({ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1, ArrowUp: -7, ArrowDown: 7,
    Home: -column, End: 6 - column} as Record<string, number>)[event.key];
  if (delta === undefined) return;
  event.preventDefault();
  const next = dates[Math.max(0, Math.min(dates.length - 1, index + delta))];
  button.closest('table')?.querySelector<HTMLButtonElement>('[data-date="' + next + '"]')?.focus();
}
