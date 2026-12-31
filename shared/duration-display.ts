import {controlLocale} from './control-locale';

export type BaftDurationFormat = 'clock' | 'units';

/** Elapsed seconds are rounded down to a whole second. Invalid values remain unavailable. */
export function durationDisplayModel(seconds: number | null | undefined, locale = 'fa') {
  const {fa} = controlLocale(locale);
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0 || !Number.isSafeInteger(Math.floor(seconds)))
    return {dateTime: undefined, clock: '—', units: fa ? 'مدت نامشخص' : 'Duration unavailable', available: false};
  const whole = Math.floor(seconds), hours = Math.floor(whole / 3600), minutes = Math.floor(whole % 3600 / 60), remainder = whole % 60;
  let language = locale;
  try {new Intl.NumberFormat(language);} catch {language = 'fa';}
  const number = new Intl.NumberFormat(language, {useGrouping: false});
  const pad = new Intl.NumberFormat(language, {useGrouping: false, minimumIntegerDigits: 2});
  const clock = hours ? [number.format(hours), pad.format(minutes), pad.format(remainder)].join(':')
    : [number.format(minutes), pad.format(remainder)].join(':');
  const parts: string[] = [];
  for (const [value, unit] of [[hours, 'hour'], [minutes, 'minute'], [remainder, 'second']] as const) {
    if (value || (!whole && unit === 'second'))
      parts.push(new Intl.NumberFormat(language, {style: 'unit', unit, unitDisplay: 'long', useGrouping: false}).format(value));
  }
  const units = typeof Intl.ListFormat === 'function' ? new Intl.ListFormat(language, {style: 'long', type: 'conjunction'}).format(parts) : parts.join('، ');
  const dateTime = 'PT' + (hours ? hours + 'H' : '') + (minutes ? minutes + 'M' : '') + (remainder || !whole ? remainder + 'S' : '');
  return {dateTime, clock, units, available: true};
}
