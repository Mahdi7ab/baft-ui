import {controlLocale} from './control-locale';
import {sliderModel} from './slider';

export interface BaftRangeSliderValue {from: number; to: number}

/** Both handles use the same step grid and cannot cross. */
export function rangeSliderModel(value: BaftRangeSliderValue | null | undefined, min = 0, max = 100, step = 1, locale = 'fa') {
  const bounds = sliderModel(min, min, max, step, locale);
  const start = sliderModel(value?.from ?? bounds.min, bounds.min, bounds.max, bounds.step, locale);
  const end = sliderModel(value?.to ?? bounds.max, bounds.min, bounds.max, bounds.step, locale);
  const from = Math.min(start.value, end.value), to = Math.max(start.value, end.value);
  const {fa, format} = controlLocale(locale);
  return {min: bounds.min, max: bounds.max, step: bounds.step, from, to,
    fromText: format.format(from), toText: format.format(to),
    fromLabel: fa ? 'حداقل' : 'Minimum', toLabel: fa ? 'حداکثر' : 'Maximum'};
}

export function rangeSliderChange(model: ReturnType<typeof rangeSliderModel>, handle: 'from' | 'to', value: number) {
  if (!Number.isFinite(value)) return null;
  const next = sliderModel(value, model.min, model.max, model.step).value;
  const from = handle === 'from' ? Math.min(next, model.to) : model.from;
  const to = handle === 'to' ? Math.max(next, model.from) : model.to;
  return from === model.from && to === model.to ? null : {from, to};
}
