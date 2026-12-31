export type BaftChartType = 'column' | 'bar' | 'line' | 'area' | 'pie' | 'donut' | 'stacked-column' | 'stacked-bar' | 'step';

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
  showTooltip?: boolean;
  interactive?: boolean;
  animated?: boolean;
}

interface Tick { text: string; position: number }
export interface BaftChartPoint {
  readonly categoryIndex: number;
  readonly seriesIndex: number;
  readonly category: string;
  readonly series: string;
  readonly value: number;
  readonly formattedValue: string;
  /** Formatted share of positive values, for pie and donut only. */
  readonly share?: string;
}

interface PointMark {
  key: string;
  point: BaftChartPoint;
  x: number;
  y: number;
  hitPath?: string;
}
interface Mark { kind: 'shape' | 'line' | 'area' | 'dot' | 'slice'; color: number; path: string; datum?: PointMark }
export const chartPointLabel = ({category, series, formattedValue, share}: BaftChartPoint) =>
  `${category} · ${series}: ${formattedValue}${share ? ` (${share})` : ''}`;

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
  const horizontal = type === 'bar' || type === 'stacked-bar';
  const stacked = type === 'stacked-column' || type === 'stacked-bar';
  const series = radial ? options.series.slice(0, 1) : options.series;
  const fmt = chartFormatters(locale);
  const text = fmt.fa
    ? {category: 'دسته', table: 'مشاهدهٔ داده‌ها', plot: 'ناحیهٔ نمودار', scroll: 'برای دیدن ادامهٔ نمودار افقی پیمایش کنید.', tableScroll: 'برای دیدن ادامهٔ داده‌ها افقی پیمایش کنید.', empty: 'داده‌ای برای نمایش وجود ندارد.', radialEmpty: 'برای نمایش سهم‌ها دست‌کم یک مقدار مثبت لازم است.'}
    : {category: 'Category', table: 'View data', plot: 'Chart plot', scroll: 'Scroll horizontally to see the rest of the chart.', tableScroll: 'Scroll horizontally to see the rest of the data.', empty: 'No data to display.', radialEmpty: 'At least one positive value is needed to show shares.'};
  const exact = (value: number) => (value !== 0 && (Math.abs(value) < 1e-6 || Math.abs(value) >= 1e15) ? fmt.scientific : fmt.exact).format(value);
  const rows = categories.map((label, index) => ({label, cells: series.map(item => {
    const input = item.values[index];
    const value = typeof input === 'number' && Number.isFinite(input) ? (input === 0 ? 0 : input) : null;
    return {value, text: value === null ? '\u2014' : exact(value)};
  })}));
  const categoryTicks = rows.map(({label}, index): Tick => ({text: label, position: (index + .5) / rows.length * 100}));
  const marks: Mark[] = [];
  const points = new Map<string, PointMark>();
  function datum(categoryIndex: number, seriesIndex: number, x: number, y: number, hitPath?: string, share?: string) {
    const row = rows[categoryIndex], cell = row.cells[seriesIndex];
    const key = `${seriesIndex}:${categoryIndex}`;
    const mark: PointMark = {key, x, y, hitPath, point: {categoryIndex, seriesIndex, category: row.label,
      series: series[seriesIndex].label, value: cell.value!, formattedValue: cell.text, ...(share === undefined ? {} : {share})}};
    points.set(key, mark);
    return mark;
  }
  const ticks: Tick[] = [];
  let zero = 0;
  let legend = series.map(({label}, index) => ({label, color: index % paletteSize, detail: '', dashed: (type === 'line' || type === 'area' || type === 'step') && index % 2 === 1}));
  let empty: string | null = null;

  if (radial) {
    const positive = rows.flatMap(({label, cells}, index) => {
      const cell = cells[0];
      return cell?.value != null && cell.value > 0 ? [{label, value: cell.value, categoryIndex: index, color: index % paletteSize}] : [];
    });
    if (!positive.length) empty = options.emptyMessage ?? text.radialEmpty;
    else {
      const max = positive.reduce((value, item) => Math.max(value, item.value), 0);
      const total = positive.reduce((sum, item) => sum + item.value / max, 0);
      let start = 0;
      legend = positive.map(({label, value, categoryIndex, color}, index) => {
        const fraction = value / max / total;
        const end = index === positive.length - 1 ? 1 : Math.min(1, start + fraction);
        const share = fraction < .001 ? `< ${fmt.percent.format(.001)}` : fmt.percent.format(fraction);
        if (end > start) {
          const angle = Math.PI * (start + end) - Math.PI / 2;
          const radius = type === 'donut' ? 90 : 74;
          marks.push({kind: 'slice', color, path: arcPath(start, end, type === 'donut'),
            datum: datum(categoryIndex, 0, 50 + Math.cos(angle) * radius / 2.4, 50 + Math.sin(angle) * radius / 2.4, undefined, share)});
        }
        start = end;
        return {label, color, detail: share, dashed: false};
      });
    }
  } else {
    const stackRanges = stacked ? rows.map(({cells}) => {
      let positive = 0, negative = 0;
      return cells.map(({value}) => {
        if (value === null) return null;
        const start = value < 0 ? negative : positive;
        const end = start + value;
        if (value < 0) negative = end; else positive = end;
        return {start, end};
      });
    }) : [];
    const values = stacked
      ? stackRanges.flatMap(row => row.flatMap(range => range ? [range.start, range.end] : []))
      : rows.flatMap(({cells}) => cells.flatMap(({value}) => value === null ? [] : [value]));
    if (!values.length) empty = options.emptyMessage ?? text.empty;
    else if (values.some(value => !Number.isFinite(value))) empty = options.emptyMessage ?? (fmt.fa
      ? 'مجموع مقادیر از محدودهٔ عددی نمودار خارج است.' : 'Stacked totals exceed the chart’s numeric range.');
    else {
      const scale = numericScale(values);
      const axis = (value: number) => (value !== 0 && (Math.abs(value) < .001 || Math.abs(value) >= 1e15)
        ? fmt.scientificAxis : fmt.axis).format(value);
      ticks.push(...scale.ticks.map(value => ({text: axis(value), position: scale.position(value) * 100})));
      zero = scale.position(0) * 100;
      const hasBars = type === 'column' || horizontal || stacked;
      const extent = horizontal ? height : width;
      const band = extent / rows.length;
      const group = Math.min(band * .8, extent * .24);
      const slot = group / series.length;
      const baseline = height * (1 - zero / 100);
      series.forEach((_, seriesIndex) => {
        const color = seriesIndex % paletteSize;
        let segment: {x: number; y: number}[] = [];
        const flush = () => {
          if (!segment.length) return;
          const first = segment[0], last = segment[segment.length - 1];
          const path = segment.map(({x, y}, index) => type === 'step' && index
            ? `H${+x.toFixed(5)} V${+y.toFixed(5)}` : `${index ? 'L' : 'M'}${xy(x, y)}`).join(' ');
          if (type === 'area' && segment.length > 1) marks.push({kind: 'area', color, path: `${path} L${xy(last.x, baseline)} L${xy(first.x, baseline)}Z`});
          if (segment.length > 1) marks.push({kind: 'line', color, path});
          segment = [];
        };
        rows.forEach((row, index) => {
          const cell = row.cells[seriesIndex];
          if (cell.value === null) { flush(); return; }
          const position = scale.position(cell.value);
          const middle = (index + .5) * band;
          const y = height * (1 - position);
          if (!hasBars) {
            segment.push({x: middle, y});
            marks.push({kind: 'dot', color, path: `M${xy(middle, y)} h.001`,
              // A two-dimensional hit path remains focusable in WebKit, even for a single point.
              datum: datum(index, seriesIndex, middle / width * 100, (1 - position) * 100,
                `M${xy(middle - .5, y - .5)} L${xy(middle + .5, y + .5)}`)});
          } else {
            const a = stacked ? middle - group * .41 : middle - group / 2 + (seriesIndex + .09) * slot;
            const b = a + (stacked ? group : slot) * .82;
            const range = stacked ? stackRanges[index][seriesIndex]! : {start: 0, end: cell.value};
            const start = scale.position(range.start), end = scale.position(range.end);
            const x0 = width * start, x1 = width * end;
            const startY = height * (1 - start), endY = height * (1 - end);
            const corners = horizontal ? [xy(x0, a), xy(x1, a), xy(x1, b), xy(x0, b)]
              : [xy(a, startY), xy(a, endY), xy(b, endY), xy(b, startY)];
            const center = (a + b) / 2;
            const hit = cell.value === 0 ? horizontal
              ? `M${xy(x0 - .5, a)} L${xy(x0 + .5, b)}`
              : `M${xy(a, startY - .5)} L${xy(b, startY + .5)}` : undefined;
            const path = `M${corners.join(' L')}Z`;
            marks.push({kind: 'shape', color, path, datum: horizontal
              ? datum(index, seriesIndex, (stacked ? (start + end) / 2 : position) * 100, center / height * 100, hit)
              : datum(index, seriesIndex, center / width * 100, (1 - (stacked ? (start + end) / 2 : position)) * 100, hit)});
          }
        });
        flush();
      });
      const layers = {area: 0, shape: 1, line: 2, dot: 3, slice: 1};
      marks.sort((a, b) => layers[a.kind] - layers[b.kind]);
    }
  }

  const pointOrder = [...points.values()].sort((a, b) => a.point.categoryIndex - b.point.categoryIndex || a.point.seriesIndex - b.point.seriesIndex).map(({key}) => key);
  return {radial, horizontal, type, marks, points, pointOrder, categoryTicks, ticks, zero, legend, rows, columns: series.map(item => item.label),
    text, empty, viewBox: radial ? '0 0 240 240' : `0 0 ${width} ${height}`};
}

export const chartBarMin = (categories: number, series = 1) =>
  `max(7rem, calc(${categories} * max(2.5rem, ${series} * var(--bf-chart-slot))))`;
/** Preserve space for category labels and grouped marks in narrow chart containers. */
export function chartPlotMin(chart: ReturnType<typeof buildChart>): string | undefined {
  if (chart.radial || chart.horizontal) return;
  const slots = chart.type === 'column' ? Math.max(1, chart.columns.length) : 1;
  return `calc(var(--bf-chart-axis-size) + var(--ui-space-2) + max(12rem, ${chart.categoryTicks.length * slots} * var(--bf-chart-slot)))`;
}
export const chartPosition = (position: number) => `${position}%`;
