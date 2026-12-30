import {controlLocale} from './control-locale';

/** Dates and times are civil values in the host's chosen time zone. */
export interface BaftAgendaEvent {
  id: string;
  title: string;
  date: string;
  start?: string;
  end?: string;
  description?: string;
  location?: string;
  disabled?: boolean;
}

const validDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
};
const validTime = (value: string) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);

export function agendaModel(events: readonly BaftAgendaEvent[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'برنامه‌ای برای نمایش وجود ندارد.', invalid: 'داده‌های برنامه معتبر نیستند.', allDay: 'تمام روز'}
    : {empty: 'There are no scheduled events.', invalid: 'The agenda data is invalid.', allDay: 'All day'};
  if (!Array.isArray(events) || events.some(event => !event || typeof event.id !== 'string' || !event.id.trim() ||
    typeof event.title !== 'string' || !event.title.trim() || typeof event.date !== 'string' || !validDate(event.date) ||
    (event.start !== undefined && (typeof event.start !== 'string' || !validTime(event.start))) ||
    (event.end !== undefined && (typeof event.end !== 'string' || !validTime(event.end) || !event.start || event.end < event.start))) ||
    new Set(events.map(event => event.id)).size !== events.length) return {text, error: text.invalid} as const;
  const language = format.resolvedOptions().locale;
  const dateFormat = new Intl.DateTimeFormat(language, {calendar: fa ? 'persian' : 'gregory', timeZone: 'UTC',
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'});
  const timeFormat = new Intl.DateTimeFormat(language, {timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
  const timeLabel = (time?: string) => time ? timeFormat.format(new Date('2000-01-01T' + time + ':00Z')) : null;
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date) || (a.start ?? '').localeCompare(b.start ?? ''));
  const groups: {date: string; label: string; events: (BaftAgendaEvent & {startLabel: string | null; endLabel: string | null})[]}[] = [];
  for (const event of sorted) {
    let group = groups[groups.length - 1];
    if (!group || group.date !== event.date) {
      group = {date: event.date, label: dateFormat.format(new Date(event.date + 'T00:00:00Z')), events: []};
      groups.push(group);
    }
    group.events.push({...event, startLabel: timeLabel(event.start), endLabel: timeLabel(event.end)});
  }
  return {text, error: null, groups} as const;
}
