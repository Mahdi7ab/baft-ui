import {controlLocale} from './control-locale';

/** Pass the same list and reference instant to server and client for deterministic hydration. */
export function supportedTimeZones(): string[] {
  const zones = typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') :
    ['Asia/Tehran', 'Asia/Dubai', 'Europe/London', 'America/New_York'];
  return ['UTC', ...zones.filter(zone => zone !== 'UTC')];
}

const regions: Record<string, [string, string]> = {
  Africa: ['آفریقا', 'Africa'], America: ['آمریکا', 'America'], Antarctica: ['جنوبگان', 'Antarctica'],
  Arctic: ['شمالگان', 'Arctic'], Asia: ['آسیا', 'Asia'], Atlantic: ['اقیانوس اطلس', 'Atlantic'],
  Australia: ['استرالیا', 'Australia'], Europe: ['اروپا', 'Europe'], Indian: ['اقیانوس هند', 'Indian'],
  Pacific: ['اقیانوس آرام', 'Pacific'], Etc: ['سایر', 'Other'], UTC: ['زمان هماهنگ جهانی', 'UTC'],
};
const compare = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0;
const formatters = new Map<string, Intl.DateTimeFormat>();
function zoneFormatter(id: string) {
  let formatter = formatters.get(id);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-US-u-nu-latn', {timeZone: id, timeZoneName: 'shortOffset'});
    if (formatters.size >= 1000) formatters.clear();
    formatters.set(id, formatter);
  }
  return formatter;
}

export function timeZonePickerModel(zones: readonly string[], value: string | null, locale = 'fa', referenceTime?: number) {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {placeholder: 'منطقهٔ زمانی را انتخاب کنید', invalid: 'فهرست منطقه‌های زمانی معتبر نیست.',
    empty: 'منطقهٔ زمانی در دسترس نیست.', unavailable: 'منطقهٔ زمانی انتخاب‌شده دیگر در دسترس نیست.',
    offsets: 'اختلاف ساعت در زمان مرجع'} :
    {placeholder: 'Select a time zone', invalid: 'The time zone list is invalid.', empty: 'No time zones are available.',
      unavailable: 'The selected time zone is no longer available.', offsets: 'Offsets at the reference time'};
  if (!Array.isArray(zones) || zones.length > 1000 || Array.from(zones).some(zone =>
    typeof zone !== 'string' || (zone !== 'UTC' && !/^[A-Za-z_]+(?:\/[A-Za-z0-9_+.\-]+)+$/.test(zone)))
    || new Set(zones).size !== zones.length || (referenceTime !== undefined &&
      (!Number.isSafeInteger(referenceTime) || !Number.isFinite(new Date(referenceTime).getTime())))) return {text, error: text.invalid} as const;
  const groups = new Map<string, {id: string; label: string}[]>();
  try {
    for (const id of [...zones].sort(compare)) {
      // Constructing the formatter also validates the identifier against the runtime's time-zone database.
      const formatter = zoneFormatter(id);
      const offset = referenceTime === undefined ? '' : formatter.formatToParts(referenceTime)
        .find(part => part.type === 'timeZoneName')?.value.replace(/^GMT/, 'UTC').replace(/^UTC[+-]0(?::00)?$/, 'UTC') ?? '';
      const region = id === 'UTC' ? 'UTC' : id.split('/')[0];
      const items = groups.get(region) ?? [];
      items.push({id, label: id.replaceAll('_', ' ') + (offset ? ' · ' + offset : '')});
      groups.set(region, items);
    }
  } catch {return {text, error: text.invalid} as const;}
  const reference = referenceTime === undefined ? null : new Intl.DateTimeFormat(format.resolvedOptions().locale,
    {timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'short'}).format(referenceTime) + ' UTC';
  const options = [...groups].sort(([a], [b]) => a === 'UTC' ? -1 : b === 'UTC' ? 1 : compare(a, b))
    .map(([region, items]) => ({region: regions[region]?.[fa ? 0 : 1] ?? region, items}));
  return {text, error: null, groups: options, reference, selected: value && zones.includes(value) ? value : '',
    unavailable: !!value && !zones.includes(value)} as const;
}
