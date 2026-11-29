export type BaftChartType = 'column' | 'bar' | 'line' | 'area' | 'pie' | 'donut';

export interface BaftChartSeries {
  readonly label: string;
  /** Values align with categories by index. Missing and non-finite values are treated as gaps. */
  readonly values: readonly (number | null | undefined)[];
}

export interface BaftChartOptions {
  label: string;
  description?: string;
  categories: readonly string[];
  series: readonly BaftChartSeries[];
  type?: BaftChartType;
  locale?: string;
  dir?: 'rtl' | 'ltr';
  emptyMessage?: string;
}

interface Tick { text: string; position: number }
interface Mark { kind: 'shape' | 'line' | 'area' | 'dot' | 'slice'; color: number; path: string; title?: string }

export const defaultChartType: BaftChartType = 'column';
export const defaultChartLocale = 'fa';
const width = 640;
const height = 240;
const paletteSize = 6;
const xy = (x: number, y: number) => `${+x.toFixed(5)} ${+y.toFixed(5)}`;

function numericScale(values: readonly number[]) {
  let min = 0, max = 0;
  for (const value of values) { min = Math.min(min, value); max = Math.max(max, value); }
  if (min === max) max = 1;
  const magnitude = Math.max(-min, max);
  const unit = 10 ** Math.floor(Math.log10(magnitude)) || magnitude;
  const low = min / unit, high = max / unit;
  const estimate = (high - low) / 4;
  const power = 10 ** Math.floor(Math.log10(estimate));
  const step = ([1, 2, 2.5, 5, 10].find(value => value * power >= estimate) ?? 10) * power;
  const first = Math.floor(low / step), last = Math.ceil(high / step);
  const ticks = Array.from({length: last - first + 1}, (_, index) => (first + index) * step * unit);
  if (ticks.some(value => !Number.isFinite(value)) || new Set(ticks).size !== ticks.length) {
    // At the edges of IEEE 754, extending a rounded domain can overflow or round adjacent ticks together.
    return {ticks: [min, 0, max].filter((value, index, all) => all.indexOf(value) === index),
      position: (value: number) => (value / magnitude - min / magnitude) / (max / magnitude - min / magnitude)};
  }
  return {ticks, position: (value: number) => (value / unit / step - first) / (last - first)};
}

function arcPath(start: number, end: number, donut: boolean) {
  const center = 120, radius = 112, inner = 68;
  const point = (r: number, fraction: number) => {
    const angle = 2 * Math.PI * fraction - Math.PI / 2;
    return xy(center + r * Math.cos(angle), center + r * Math.sin(angle));
  };
  const full = end - start >= 1 - Number.EPSILON;
  const arc = (r: number, from: number, to: number, sweep: 0 | 1) => {
    const command = (target: number, large: boolean) => `A${r} ${r} 0 ${+large} ${sweep} ${point(r, target)}`;
    return full ? `${command((from + to) / 2, false)} ${command(to, false)}` : command(to, Math.abs(to - from) > .5);
  };
  const outer = `M${point(radius, start)} ${arc(radius, start, end, 1)}`;
  if (full) return donut ? `${outer}Z M${point(inner, end)} ${arc(inner, end, start, 0)}Z` : `${outer}Z`;
  return donut ? `${outer} L${point(inner, end)} ${arc(inner, end, start, 0)}Z` : `${outer} L120 120Z`;
}

function chartFormatters(locale: string) {
  function make(locale: string) {
    return {
      fa: new Intl.Locale(locale).language === 'fa',
      exact: new Intl.NumberFormat(locale, {maximumSignificantDigits: 17}),
      axis: new Intl.NumberFormat(locale, {notation: 'compact', maximumSignificantDigits: 4}),
      scientificAxis: new Intl.NumberFormat(locale, {notation: 'scientific', maximumSignificantDigits: 4}),
      scientific: new Intl.NumberFormat(locale, {notation: 'scientific', maximumSignificantDigits: 17}),
      percent: new Intl.NumberFormat(locale, {style: 'percent', maximumFractionDigits: 1}),
    };
  }
  try { return make(locale); } catch { return make(defaultChartLocale); }
}

export function buildChart(options: BaftChartOptions) {
  const {categories, type = defaultChartType, locale = defaultChartLocale} = options;
  const radial = type === 'pie' || type === 'donut';
  const horizontal = type === 'bar';
  const series = radial ? options.series.slice(0, 1) : options.series;
  const fmt = chartFormatters(locale);
  const text = fmt.fa
    ? {category: 'دسته', table: 'مشاهدهٔ داده‌ها', empty: 'داده‌ای برای نمایش وجود ندارد.', radialEmpty: 'برای نمایش سهم‌ها دست‌کم یک مقدار مثبت لازم است.'}
    : {category: 'Category', table: 'View data', empty: 'No data to display.', radialEmpty: 'At least one positive value is needed to show shares.'};
  const exact = (value: number) => (value !== 0 && (Math.abs(value) < 1e-6 || Math.abs(value) >= 1e15) ? fmt.scientific : fmt.exact).format(value);
  const rows = categories.map((label, index) => ({label, cells: series.map(item => {
    const input = item.values[index];
    const value = typeof input === 'number' && Number.isFinite(input) ? (input === 0 ? 0 : input) : null;
    return {value, text: value === null ? '\u2014' : exact(value)};
  })}));
  const categoryTicks = rows.map(({label}, index): Tick => ({text: label, position: (index + .5) / rows.length * 100}));
  const marks: Mark[] = [];
  const ticks: Tick[] = [];
  let zero = 0;
  let legend = series.map(({label}, index) => ({label, color: index % paletteSize, detail: '', dashed: (type === 'line' || type === 'area') && index % 2 === 1}));
  let empty: string | null = null;

  if (radial) {
    const positive = rows.flatMap(({label, cells}, index) => {
      const cell = cells[0];
      return cell?.value != null && cell.value > 0 ? [{label, value: cell.value, display: cell.text, color: index % paletteSize}] : [];
    });
    if (!positive.length) empty = options.emptyMessage ?? text.radialEmpty;
    else {
      const max = positive.reduce((value, item) => Math.max(value, item.value), 0);
      const total = positive.reduce((sum, item) => sum + item.value / max, 0);
      let start = 0;
      legend = positive.map(({label, value, display, color}, index) => {
        const fraction = value / max / total;
        const end = index === positive.length - 1 ? 1 : Math.min(1, start + fraction);
        if (end > start) marks.push({kind: 'slice', color, path: arcPath(start, end, type === 'donut'), title: `${label}: ${display}`});
        start = end;
        return {label, color, detail: fraction < .001 ? `< ${fmt.percent.format(.001)}` : fmt.percent.format(fraction), dashed: false};
      });
    }
  } else {
    const values = rows.flatMap(({cells}) => cells.flatMap(({value}) => value === null ? [] : [value]));
    if (!values.length) empty = options.emptyMessage ?? text.empty;
    else {
      const scale = numericScale(values);
      const axis = (value: number) => (value !== 0 && (Math.abs(value) < .001 || Math.abs(value) >= 1e15)
        ? fmt.scientificAxis : fmt.axis).format(value);
      ticks.push(...scale.ticks.map(value => ({text: axis(value), position: scale.position(value) * 100})));
      zero = scale.position(0) * 100;
      const hasBars = type === 'column' || horizontal;
      const extent = horizontal ? height : width;
      const band = extent / rows.length;
      const group = Math.min(band * .8, extent * .24);
      const slot = group / series.length;
      const baseline = height * (1 - zero / 100);
      series.forEach(({label}, seriesIndex) => {
        const color = seriesIndex % paletteSize;
        let segment: {x: number; y: number}[] = [];
        const flush = () => {
          if (!segment.length) return;
          const first = segment[0], last = segment[segment.length - 1];
          const path = segment.map(({x, y}, index) => `${index ? 'L' : 'M'}${xy(x, y)}`).join(' ');
          if (type === 'area' && segment.length > 1) marks.push({kind: 'area', color, path: `${path} L${xy(last.x, baseline)} L${xy(first.x, baseline)}Z`});
          if (segment.length > 1) marks.push({kind: 'line', color, path});
          segment = [];
        };
        rows.forEach((row, index) => {
          const cell = row.cells[seriesIndex];
          if (cell.value === null) { flush(); return; }
          const position = scale.position(cell.value);
          const title = `${row.label} · ${label}: ${cell.text}`;
          const middle = (index + .5) * band;
          const y = height * (1 - position);
          if (!hasBars) {
            segment.push({x: middle, y});
            marks.push({kind: 'dot', color, path: `M${xy(middle, y)} h.001`, title});
          } else {
            const a = middle - group / 2 + (seriesIndex + .09) * slot;
            const b = a + slot * .82;
            const x0 = width * zero / 100, x1 = width * position;
            const corners = horizontal ? [xy(x0, a), xy(x1, a), xy(x1, b), xy(x0, b)]
              : [xy(a, baseline), xy(a, y), xy(b, y), xy(b, baseline)];
            marks.push({kind: 'shape', color, path: `M${corners.join(' L')}Z`, title});
          }
        });
        flush();
      });
      const layers = {area: 0, shape: 1, line: 2, dot: 3, slice: 1};
      marks.sort((a, b) => layers[a.kind] - layers[b.kind]);
    }
  }

  return {radial, horizontal, type, marks, categoryTicks, ticks, zero, legend, rows, columns: series.map(item => item.label),
    text, empty, viewBox: radial ? '0 0 240 240' : `0 0 ${width} ${height}`};
}

export const chartBarMin = (categories: number) => `${Math.max(7, categories * 2.5)}rem`;
export const chartPosition = (position: number) => `${position}%`;
