import {normalizeProgress} from './feedback/progress';
import {controlLocale} from './control-locale';

export function progressRingModel(value?: number | null, max = 100, locale = 'fa') {
  const progress = normalizeProgress(value, max);
  const {fa, format} = controlLocale(locale);
  const fraction = progress ? progress.value / progress.max : null;
  return {progress, fraction, text: fraction === null ? (fa ? 'در حال انجام' : 'In progress')
    : `${format.format(Math.round(fraction * 100))}${fa ? '٪' : '%'}`};
}
