import {controlLocale} from './control-locale';

export type BaftSparklineValue = number | null | undefined;

/** Fixed coordinates keep the graphic readable at any rendered width. Missing values break the line. */
export function sparklineModel(values: readonly BaftSparklineValue[]) {
  const valid = values.filter((value): value is number => typeof value === 'number' && Number.isFinite(value));
  if (!valid.length) return {path: '', dots: [] as {x: number; y: number}[], count: 0, min: 0, max: 0, last: 0, trend: 'steady' as const};
  let min = valid[0], max = valid[0];
  for (const value of valid) { min = Math.min(min, value); max = Math.max(max, value); }
  const first = valid[0], last = valid[valid.length - 1];
  const span = max - min;
  const coordinate = (n: number) => Math.round(n * 1000) / 1000;
  const points: ({x: number; y: number} | null)[] = values.map((value, index) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return null;
    // Scaling first also handles ranges whose subtraction overflows.
    const ratio = min === max ? .5 : Number.isFinite(span) ? (value - min) / span : (value / 2 - min / 2) / (max / 2 - min / 2);
    return {x: coordinate(values.length === 1 ? 80 : 3 + index * 154 / (values.length - 1)), y: coordinate(41 - ratio * 38)};
  });
  let path = '', previous = false;
  const dots: {x: number; y: number}[] = [];
  points.forEach((point, index) => {
    if (!point) { previous = false; return; }
    path += `${previous ? 'L' : 'M'}${point.x} ${point.y} `;
    previous = true;
    if (!points[index + 1] && !points[index - 1]) dots.push(point);
  });
  return {path: path.trim(), dots, count: valid.length, min, max, last, trend: first < last ? 'up' as const : first > last ? 'down' as const : 'steady' as const};
}

export function sparklineText(model: ReturnType<typeof sparklineModel>, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  if (!model.count) return {value: '—', summary: fa ? 'داده‌ای موجود نیست.' : 'No data available.'};
  const trend = fa ? {up: 'افزایشی', down: 'کاهشی', steady: 'بدون تغییر'} : {up: 'increasing', down: 'decreasing', steady: 'unchanged'};
  return {value: format.format(model.last), summary: fa
    ? `آخرین مقدار ${format.format(model.last)}، کمینه ${format.format(model.min)}، بیشینه ${format.format(model.max)}، روند ${trend[model.trend]}.`
    : `Latest ${format.format(model.last)}, minimum ${format.format(model.min)}, maximum ${format.format(model.max)}, trend ${trend[model.trend]}.`};
}
