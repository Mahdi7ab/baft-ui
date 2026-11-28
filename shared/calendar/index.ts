export type PickerKind = 'date' | 'time';
export type Parts = readonly (number | null)[];
const sequence = (start: number, length: number) => Array.from({ length }, (_, i) => start + i);
const years = sequence(1200, 400), months = sequence(1, 12);
const hours = sequence(0, 24), minutes = sequence(0, 60);
const monthNames = 'فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند'.split(' ');
const dayMs = 86_400_000;
const pad = (n: number) => String(n).padStart(2, '0');
const persian = (s: string) => s.replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const calendar = new Intl.DateTimeFormat('en', { calendar: 'persian', numberingSystem: 'latn', timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });

function jalali(stamp: number): number[] {
  if (calendar.resolvedOptions().calendar !== 'persian') throw new Error('Persian calendar support is required');
  const parts = calendar.formatToParts(stamp);
  return ['year', 'month', 'day'].map(key => Number(parts.find(p => p.type === key)?.value));
}

// March 25 is in Farvardin throughout the selectable range. Count back to Nowruz
// with UTC day arithmetic; never interpret a model string as a local instant.
const starts = new Map<number, number>();
function yearStart(y: number): number {
  if (!starts.has(y)) {
    const anchor = Date.UTC(y + 621, 2, 25);
    const [year, month, day] = jalali(anchor);
    if (year !== y || month !== 1) throw new Error('Unsupported Persian calendar mapping');
    starts.set(y, anchor - (day - 1) * dayMs);
  }
  return starts.get(y)!;
}
function monthLength(y: number, m: number) {
  return m <= 6 ? 31 : m < 12 ? 30 : (yearStart(y + 1) - yearStart(y)) / dayMs - 336;
}
export function readValue(kind: PickerKind, value: unknown): Parts {
  if (typeof value === 'string') {
    if (kind === 'time' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return value.split(':').map(Number);
    if (kind === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split('-').map(Number);
      const stamp = Date.UTC(y, m - 1, d);
      if (new Date(stamp).toISOString().slice(0, 10) === value) {
        const parts = jalali(stamp);
        if (years.includes(parts[0])) return parts;
      }
    }
  }
  return kind === 'date' ? [null, null, null] : [null, null];
}
export function writeValue(kind: PickerKind, parts: Parts): string | null {
  const [a, b, c] = parts;
  if (a == null || b == null) return null;
  if (kind === 'time') return hours.includes(a) && minutes.includes(b) ? `${pad(a)}:${pad(b)}` : null;
  if (!years.includes(a) || !months.includes(b) || c == null || !Number.isInteger(c) || c < 1 || c > monthLength(a, b)) return null;
  const offset = Math.min(b - 1, 6) * 31 + Math.max(b - 7, 0) * 30 + c - 1;
  return new Date(yearStart(a) + offset * dayMs).toISOString().slice(0, 10);
}
export function choices(kind: PickerKind, parts: Parts, index: number): readonly number[] {
  if (kind === 'time') return index === 0 ? hours : minutes;
  if (index === 0) return years;
  if (index === 1) return months;
  return parts[0] == null || parts[1] == null ? [] : sequence(1, monthLength(parts[0], parts[1]));
}
export function selectPart(kind: PickerKind, parts: Parts, index: number, raw: string): Parts {
  if (raw === '') return readValue(kind, null);
  const next = [...parts];
  if (!choices(kind, parts, index).includes(Number(raw))) return parts;
  next[index] = Number(raw);
  if (kind === 'date' && next[0] != null && next[1] != null && next[2] != null) {
    next[2] = Math.min(next[2], monthLength(next[0], next[1]));
  }
  return next;
}
export const labels = { date: ['سال', 'ماه', 'روز'], time: ['ساعت', 'دقیقه'] };
export const titles = { date: 'تاریخ', time: 'زمان' };
export function optionText(kind: PickerKind, index: number, n: number) {
  return kind === 'date' && index === 1 ? monthNames[n - 1] : persian(kind === 'time' ? pad(n) : String(n));
}
