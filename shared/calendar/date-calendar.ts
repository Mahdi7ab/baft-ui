import {limits, validation, validationMessage} from './composition';
import {dateBounds} from './grid';
import type {BaftCalendar, BaftCalendarLocale} from './systems';

/** Shared validation and civil-date bounds for the always-visible calendar. */
export function dateCalendarState(value: unknown, min?: string, max?: string, calendar?: BaftCalendar, locale?: BaftCalendarLocale) {
  const bounds = limits('date', min, max, calendar);
  const issue = validation('date', value, bounds);
  const range = dateBounds('date', [], 0, bounds);
  return {
    ...range, calendar: bounds.calendar, invalidBounds: bounds.invalid,
    selected: !issue && typeof value === 'string' && value ? value : null,
    message: validationMessage('date', issue, locale),
  };
}

export function dateCalendarTitle(locale?: BaftCalendarLocale) {
  return locale === 'en' ? 'Calendar' : 'تقویم';
}
