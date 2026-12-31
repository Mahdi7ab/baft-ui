import {controlLocale} from './control-locale';

export interface BaftCompareImage {src: string; alt: string; label: string}

/** The percentage describes the amount of the first image visible from the inline start. */
export function compareValue(value: number) {
  return Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 50;
}

export function comparePointerValue(clientX: number, left: number, width: number, rtl: boolean) {
  if (!Number.isFinite(width) || width <= 0) return 50;
  const fraction = (clientX - left) / width;
  return compareValue((rtl ? 1 - fraction : fraction) * 100);
}

export function compareLabels(locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return fa ? {position: 'مرز مقایسه', failed: 'تصویر بارگذاری نشد',
    value: (n: number, label: string) => `${label}، ${format.format(n)} درصد`}
    : {position: 'Comparison position', failed: 'Image could not be loaded',
      value: (n: number, label: string) => `${label}, ${format.format(n)} percent`};
}
