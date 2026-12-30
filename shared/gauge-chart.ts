import {controlLocale} from './control-locale';

export interface BaftGaugeOptions {
  value: number;
  min?: number;
  max?: number;
  target?: number;
  unit?: string;
  locale?: string;
}

/** Keep the scale fixed from left to right, even in an RTL interface. */
export function gaugeModel({value, min = 0, max = 100, target, unit = '', locale = 'fa'}: BaftGaugeOptions) {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {value: 'مقدار', target: 'هدف', scale: 'محدوده', invalid: 'مقدار یا محدودهٔ نشانگر معتبر نیست.'}
    : {value: 'Value', target: 'Target', scale: 'Range', invalid: 'The gauge value or range is invalid.'};
  const span = max - min;
  if (![min, max, value, span].every(Number.isFinite) || span <= 0 || value < min || value > max ||
    (target !== undefined && (!Number.isFinite(target) || target < min || target > max))) return {text, error: text.invalid} as const;
  const position = (number: number) => (number - min) / span;
  const point = (fraction: number, radius: number) => {
    const angle = Math.PI * (1 - fraction);
    return {x: +(110 + radius * Math.cos(angle)).toFixed(3), y: +(110 - radius * Math.sin(angle)).toFixed(3)};
  };
  const label = (number: number) => format.format(number) + (unit ? ' ' + unit : '');
  const fraction = position(value);
  return {text, error: null, percent: fraction * 100, end: point(fraction, 90),
    targetInner: target === undefined ? null : point(position(target), 79),
    targetOuter: target === undefined ? null : point(position(target), 101),
    value: label(value), target: target === undefined ? null : label(target), min: label(min), max: label(max)} as const;
}
