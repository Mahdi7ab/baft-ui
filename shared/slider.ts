import {controlLocale} from './control-locale';

export function sliderModel(value = 0, min = 0, max = 100, step = 1, locale = 'fa') {
  const low = Number.isFinite(min) ? min : 0;
  const high = Number.isFinite(max) ? Math.max(low, max) : Math.max(low, 100);
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  const bounded = Math.min(high, Math.max(low, Number.isFinite(value) ? value : low));
  const units = (bounded - low) / increment, maxUnits = (high - low) / increment;
  const decimalPlaces = (n: number) => {
    const [coefficient, exponent = '0'] = String(n).split('e');
    return Math.max(0, (coefficient.split('.')[1]?.length ?? 0) - Number(exponent));
  };
  const raw = Number.isFinite(units) && Number.isFinite(maxUnits)
    ? low + Math.min(Math.floor(maxUnits + 1e-10), Math.round(units)) * increment : bounded;
  const places = Math.max(decimalPlaces(low), decimalPlaces(increment));
  const snapped = Number.isFinite(raw) && places <= 100 ? Number(raw.toFixed(places)) : bounded;
  const current = Math.min(high, Math.max(low, snapped));
  const {format} = controlLocale(locale);
  return {min: low, max: high, step: increment, value: current, formatted: format.format(current)};
}
