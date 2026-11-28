/** Masks return raw digits as a string: keep leading zeroes and long identifiers lossless. */
export type BaftInputMask = 'mobile' | 'integer' | 'grouped';
export function maskDigits(text: string, mask: BaftInputMask, caret = text.length) {
  const ascii = (s: string) => s.replace(/[۰-۹٠-٩]/g, d => String(d.charCodeAt(0) & 15)).replace(/\D/g, '');
  const digits = ascii(text), raw = mask === 'mobile' ? digits.slice(0, 11) : digits;
  const display = mask === 'grouped' ? raw.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : raw;
  let remaining = Math.min(raw.length, ascii(text.slice(0, caret)).length), position = 0;
  while (remaining && position < display.length) if (/\d/.test(display[position++])) remaining--;
  return { raw, display, caret: position };
}
const amount = new Intl.NumberFormat('fa-IR', {maximumFractionDigits: 12});
export function formatBaftNumber(value: number | bigint | null | undefined): string {
  return value == null || (typeof value === 'number' && !Number.isFinite(value)) ? '' : amount.format(value);
}
/** An instant (Date/epoch milliseconds), not a calendar date. Default timezone is deterministic across SSR and browsers. */
export function formatBaftTimestamp(value: Date | number | null | undefined, timeZone = 'Asia/Tehran'): string {
  if (value == null || !Number.isFinite(new Date(value).getTime())) return '';
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {dateStyle:'short', timeStyle:'short', timeZone}).format(value);
}

/** Localized, inclusive range for a zero-based page; callers can share this with MatPaginatorIntl. */
export function baftPageRange(page: number, pageSize: number, total: number): string {
  const integer = (n:number) => Number.isSafeInteger(n) && n > 0 ? n : 0;
  const length = integer(total), size = integer(pageSize);
  if (!length || !size) return `۰ از ${amount.format(length)}`;
  const start = Math.min(integer(page), Math.ceil(length / size) - 1) * size;
  return `${amount.format(start + 1)}–${amount.format(Math.min(length, start + size))} از ${amount.format(length)}`;
}
