import {controlLocale} from './control-locale';

export interface BaftBulletBand {
  label: string;
  /** Inclusive upper boundary on the chart scale. */
  end: number;
  tone: 'low' | 'medium' | 'high';
}
export interface BaftBulletOptions {
  value: number; target: number; min?: number; max?: number; bands?: readonly BaftBulletBand[]; locale?: string;
}

/** Compare an actual value and a target against optional ordered qualitative bands. */
export function bulletModel({value, target, min = 0, max = 100, bands = [], locale = 'fa'}: BaftBulletOptions) {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار معتبر نیستند.', actual: 'مقدار واقعی', target: 'هدف', scale: 'مقیاس', below: 'کمتر از مقیاس', above: 'بیشتر از مقیاس', bands: 'بازه‌های کیفیت'}
    : {invalid: 'The chart data is invalid.', actual: 'Actual', target: 'Target', scale: 'Scale', below: 'Below scale', above: 'Above scale', bands: 'Quality bands'};
  if (![value, target, min, max].every(Number.isFinite) || min >= max || !Array.isArray(bands)) return {text, error: text.invalid};
  let start = min;
  for (const band of bands) {
    if (!band || typeof band.label !== 'string' || !band.label.trim() || !Number.isFinite(band.end) ||
      band.end <= start || band.end > max || !['low', 'medium', 'high'].includes(band.tone)) return {text, error: text.invalid};
    start = band.end;
  }
  const span = max - min, scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  const position = (n: number) => {
    const bounded = Math.min(max, Math.max(min, n));
    const ratio = Number.isFinite(span) ? (bounded - min) / span : (bounded / scale - min / scale) / (max / scale - min / scale);
    return Math.max(0, Math.min(100, ratio * 100));
  };
  const status = (n: number) => n < min ? text.below : n > max ? text.above : null;
  start = min;
  const ranges = bands.map(band => {
    const offset = position(start), width = position(band.end) - offset;
    const range = {label: band.label, tone: band.tone, offset, width, from: format.format(start), to: format.format(band.end)};
    start = band.end; return range;
  });
  return {text, error: null, actual: format.format(value), target: format.format(target), min: format.format(min), max: format.format(max),
    actualPosition: position(value), targetPosition: position(target), actualStatus: status(value), targetStatus: status(target), ranges};
}
