import {controlLocale} from './control-locale';

export interface BaftScatterPoint {x: number; y: number; label?: string}

/** Coordinates are normalized independently on each axis. A constant axis is centered. */
export function scatterPlotModel(points: readonly BaftScatterPoint[] | null | undefined, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {empty: 'نقطه‌ای برای نمایش وجود ندارد.', invalid: 'مختصات نقطه‌ها معتبر نیست.', details: 'مشاهدهٔ داده‌های نقطه‌ها', point: 'نقطه'}
    : {empty: 'No points to display.', invalid: 'The point coordinates are invalid.', details: 'View point data', point: 'Point'};
  if (points == null || (Array.isArray(points) && !points.length)) return {text, error: text.empty};
  if (!Array.isArray(points) || points.some(p => !p || !Number.isFinite(p.x) || !Number.isFinite(p.y) ||
    (p.label != null && typeof p.label !== 'string'))) return {text, error: text.invalid};
  let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
  for (const {x, y} of points) {xMin = Math.min(xMin, x); xMax = Math.max(xMax, x); yMin = Math.min(yMin, y); yMax = Math.max(yMax, y);}
  const position = (n: number, low: number, high: number) => {
    if (low === high) return .5;
    const span = high - low, scale = Math.max(Math.abs(low), Math.abs(high));
    return Math.max(0, Math.min(1, Number.isFinite(span) ? (n - low) / span : (n / scale - low / scale) / (high / scale - low / scale)));
  };
  const scientific = new Intl.NumberFormat(format.resolvedOptions().locale, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (Math.abs(n) < .0001 || Math.abs(n) >= 1e7) ? scientific : format).format(n);
  return {text, error: null, xMin: number(xMin), xMax: number(xMax), yMin: number(yMin), yMax: number(yMax),
    xConstant: xMin === xMax, yConstant: yMin === yMax,
    points: points.map((p, i) => ({label: p.label?.trim() || `${text.point} ${format.format(i + 1)}`, x: number(p.x), y: number(p.y),
      cx: 3 + 94 * position(p.x, xMin, xMax), cy: 57 - 54 * position(p.y, yMin, yMax)}))};
}

export const scatterGridPath = 'M3 3H97M3 16.5H97M3 30H97M3 43.5H97M3 57H97M3 3V57M26.5 3V57M50 3V57M73.5 3V57M97 3V57';
