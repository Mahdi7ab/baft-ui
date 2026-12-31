import {controlLocale} from './control-locale';
import {formatDate} from './calendar/grid';
import {readDate, type BaftCalendar, type BaftCalendarLocale} from './calendar/systems';

/** Civil date and time in the time zone chosen by the host. */
export interface BaftAvailabilitySlot {id: string; date: string; time: string; disabled?: boolean}

export function availabilityModel(slots: readonly BaftAvailabilitySlot[], value: string | null, locale = 'fa', calendar?: BaftCalendar) {
  const {fa, format} = controlLocale(locale);
  const language: BaftCalendarLocale = fa ? 'fa' : 'en';
  const system = calendar ?? (fa ? 'jalali' : 'gregorian');
  const text = fa ? {empty: 'زمان قابل انتخابی وجود ندارد.', invalid: 'زمان‌های ارائه‌شده معتبر نیستند.',
    unavailable: 'زمان انتخاب‌شده دیگر در دسترس نیست. زمان دیگری انتخاب کنید.', zone: 'منطقهٔ زمانی'} :
    {empty: 'No times are available.', invalid: 'The available times are invalid.',
      unavailable: 'The selected time is no longer available. Choose another time.', zone: 'Time zone'};
  if (!['jalali', 'gregorian', 'islamic-civil'].includes(system) || !Array.isArray(slots) || slots.length > 500 ||
    Array.from(slots).some(slot => !slot || typeof slot.id !== 'string' || !slot.id.trim() || typeof slot.date !== 'string' ||
      !readDate(system, slot.date) || typeof slot.time !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(slot.time) ||
      (slot.disabled !== undefined && typeof slot.disabled !== 'boolean')) ||
    new Set(slots.map(slot => slot.id)).size !== slots.length || new Set(slots.map(slot => slot.date + 'T' + slot.time)).size !== slots.length) {
    return {text, error: text.invalid} as const;
  }
  const data = slots as readonly BaftAvailabilitySlot[];
  const timeFormat = new Intl.DateTimeFormat(format.resolvedOptions().locale, {timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'});
  const groups: {date: string; label: string; slots: {id: string; label: string; accessible: string; disabled: boolean}[]}[] = [];
  for (const slot of [...data].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))) {
    let group = groups.at(-1);
    if (!group || group.date !== slot.date) {
      group = {date: slot.date, label: formatDate(slot.date, system, language), slots: []}; groups.push(group);
    }
    const label = timeFormat.format(new Date('2000-01-01T' + slot.time + ':00Z'));
    group.slots.push({id: slot.id, label, accessible: group.label + (fa ? '، ' : ', ') + label, disabled: !!slot.disabled});
  }
  const selected = data.find(slot => slot.id === value && !slot.disabled)?.id ?? null;
  return {text, error: null, groups, selected, noneAvailable: !!data.length && data.every(slot => slot.disabled),
    unavailable: !!value && selected === null} as const;
}
