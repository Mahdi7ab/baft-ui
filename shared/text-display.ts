export type BaftTimeValue = Date | number | string | null | undefined;

// A feed can render hundreds of timestamps. Bound the cache for applications
// that switch locales or time zones frequently.
const formatters = new Map<string, {relative: Intl.RelativeTimeFormat; absolute: Intl.DateTimeFormat}>();
function timeFormatters(locale: string, timeZone: string) {
  const key = JSON.stringify([locale, timeZone]);
  const cached = formatters.get(key);
  if (cached) { formatters.delete(key); formatters.set(key, cached); return cached; }
  let relative: Intl.RelativeTimeFormat;
  try { relative = new Intl.RelativeTimeFormat(locale, {numeric: 'auto'}); }
  catch { relative = new Intl.RelativeTimeFormat('fa', {numeric: 'auto'}); }
  const options: Intl.DateTimeFormatOptions = {year: 'numeric', month: 'long', day: 'numeric',
    hour: 'numeric', minute: '2-digit', timeZoneName: 'short', timeZone};
  let absolute: Intl.DateTimeFormat;
  try { absolute = new Intl.DateTimeFormat(locale, options); }
  catch {
    try { absolute = new Intl.DateTimeFormat('fa', options); }
    catch { absolute = new Intl.DateTimeFormat(relative.resolvedOptions().locale, {...options, timeZone: 'UTC'}); }
  }
  if (formatters.size >= 64) formatters.delete(formatters.keys().next().value!);
  const result = {relative, absolute};
  formatters.set(key, result);
  return result;
}

function timestamp(value: BaftTimeValue): number | undefined {
  let ms: number;
  if (value instanceof Date) ms = value.getTime();
  else if (typeof value === 'number') ms = value;
  else if (typeof value === 'string') {
    // Require an explicit offset so server and client agree on the instant.
    const parts = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/i.exec(value);
    if (!parts) return undefined;
    const [, y, m, d, h, min, sec] = parts;
    const year = Number(y), month = Number(m), day = Number(d);
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (month < 1 || month > 12 || day < 1 || day > days[month - 1] || +h > 23 || +min > 59 || +(sec || 0) > 59) return undefined;
    ms = Date.parse(value);
  } else return undefined;
  return Number.isFinite(ms) && Number.isFinite(new Date(ms).getTime()) ? new Date(ms).getTime() : undefined;
}

export function baftRelativeTime(value: BaftTimeValue, now: number, locale = 'fa', timeZone = 'UTC') {
  const ms = timestamp(value), reference = timestamp(now);
  if (ms === undefined || reference === undefined) return undefined;
  const {relative, absolute} = timeFormatters(locale, timeZone);
  const seconds = (ms - reference) / 1000, distance = Math.abs(seconds);
  const [unit, scale]: [Intl.RelativeTimeFormatUnit, number] = distance < 45 ? ['second', 1]
    : distance < 2700 ? ['minute', 60] : distance < 79200 ? ['hour', 3600]
    : distance < 518400 ? ['day', 86400] : distance < 2246400 ? ['week', 604800]
    : distance < 28908000 ? ['month', 2629800] : ['year', 31557600];
  const amount = Math.sign(seconds) * Math.round(distance / scale);
  return {iso: new Date(ms).toISOString(), relative: relative.format(amount, unit), absolute: absolute.format(ms),
    locale: relative.resolvedOptions().locale};
}

export function baftTextPreview(text: string, maxWords = 35) {
  const limit = Number.isFinite(maxWords) ? Math.max(1, Math.floor(maxWords)) : 35;
  const words = /\S+/gu;
  let count = 0, end = 0, match: RegExpExecArray | null;
  while ((match = words.exec(text))) {
    if (++count > limit) return {preview: text.slice(0, end) + '…', truncated: true};
    end = match.index + match[0].length;
  }
  return {preview: text, truncated: false};
}

export function baftTextDisplayLabels(locale = 'fa') {
  return locale.toLowerCase().startsWith('en')
    ? {more: 'Show more', less: 'Show less', unavailable: 'Time unavailable'}
    : {more: 'نمایش بیشتر', less: 'نمایش کمتر', unavailable: 'زمان در دسترس نیست'};
}
