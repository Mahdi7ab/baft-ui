import {controlLocale} from './control-locale';

export function numberStepperModel(value: number, min = 0, max?: number, step = 1) {
  const lower = Number.isFinite(min) ? min : 0;
  const upper = typeof max === 'number' && Number.isFinite(max) ? Math.max(lower, max) : Number.MAX_VALUE;
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  const clamp = (n: number) => Math.min(upper, Math.max(lower, n));
  const current = clamp(Number.isFinite(value) ? value : lower);
  const decimalPlaces = (n: number) => {
    const [mantissa, exponent = '0'] = String(n).toLowerCase().split('e');
    return Math.max(0, (mantissa.split('.')[1]?.length ?? 0) - Number(exponent));
  };
  const precision = Math.max(decimalPlaces(current), decimalPlaces(increment));
  const advance = (direction: -1 | 1) => {
    const raw = current + direction * increment;
    if (!Number.isFinite(raw)) return direction > 0 ? upper : lower;
    // Round to the inputs' decimal precision when the number fits toFixed's range.
    return clamp(precision <= 100 && !Number.isInteger(raw) ? Number(raw.toFixed(precision)) : raw);
  };
  return {current, previous: advance(-1), next: advance(1)};
}

export function numberStepperText(value: number, label: string, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return {value: format.format(value), decrease: fa ? `کاهش ${label}` : `Decrease ${label}`, increase: fa ? `افزایش ${label}` : `Increase ${label}`};
}
