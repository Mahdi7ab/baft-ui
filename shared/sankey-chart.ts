import {controlLocale} from './control-locale';

export interface BaftFlowNode {id: string; label: string}
export interface BaftFlowLink {source: string; target: string; value: number}

/** A two-stage flow diagram. Each link connects a source to a target. */
export function sankeyModel(sources: readonly BaftFlowNode[], targets: readonly BaftFlowNode[], links: readonly BaftFlowLink[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار جریان معتبر نیستند.', empty: 'جریانی برای نمایش وجود ندارد.', total: 'مجموع جریان',
      details: 'مشاهدهٔ داده‌ها', source: 'مبدأ', target: 'مقصد', value: 'مقدار', scroll: 'در صورت نیاز نمودار را افقی پیمایش کنید.'}
    : {invalid: 'The flow chart data is invalid.', empty: 'There is no flow to display.', total: 'Total flow',
      details: 'View data', source: 'Source', target: 'Target', value: 'Value', scroll: 'Scroll horizontally if needed.'};
  const invalid = () => ({text, error: text.invalid} as const);
  const index = (nodes: readonly BaftFlowNode[]) => {
    if (!Array.isArray(nodes)) return null;
    const map = new Map<string, {id: string; label: string; value: number}>();
    for (const n of nodes) {
      if (!n || typeof n.id !== 'string' || !n.id.trim() || map.has(n.id) || typeof n.label !== 'string' || !n.label.trim()) return null;
      map.set(n.id, {id: n.id, label: n.label.trim(), value: 0});
    }
    return map;
  };
  const from = index(sources), to = index(targets);
  if (!from || !to || !Array.isArray(links)) return invalid();
  const seen = new Map<string, Set<string>>();
  let total = 0;
  for (const link of links) {
    if (!link || !from.has(link.source) || !to.has(link.target) || !Number.isFinite(link.value) || link.value < 0) return invalid();
    const destinations = seen.get(link.source) ?? new Set<string>();
    if (destinations.has(link.target)) return invalid();
    destinations.add(link.target); seen.set(link.source, destinations);
    from.get(link.source)!.value += link.value; to.get(link.target)!.value += link.value; total += link.value;
    if (!Number.isFinite(total) || !Number.isFinite(from.get(link.source)!.value) || !Number.isFinite(to.get(link.target)!.value)) return invalid();
  }
  if (!total) return {text, error: text.empty} as const;
  const language = format.resolvedOptions().locale;
  const scientific = new Intl.NumberFormat(language, {notation: 'scientific', maximumSignificantDigits: 17});
  const number = (n: number) => (n !== 0 && (n < .0001 || n >= 1e9) ? scientific : format).format(n);
  const activeFrom = [...from.values()].filter(n => n.value > 0), activeTo = [...to.values()].filter(n => n.value > 0);
  // Reserve label space independently of the proportional flow thickness.
  const count = Math.max(activeFrom.length, activeTo.length), height = Math.max(192, count * 64), area = height - count * 40;
  const place = (nodes: typeof activeFrom) => {
    let cursor = (height - nodes.length * 40 - area) / 2;
    return nodes.map((n, i) => {
      const size = n.value / total * area, start = cursor + 20, band = size + 40;
      const node = {...n, index: i, start, size, top: cursor / height * 100, band: band / height * 100};
      cursor += band; return node;
    });
  };
  const left = place(activeFrom), right = place(activeTo);
  const leftIndex = new Map(left.map(n => [n.id, n])), rightIndex = new Map(right.map(n => [n.id, n]));
  const positive = links.filter(link => link.value > 0);
  const sourceOffset = new Map<string, number>(), targetOffset = new Map<string, number>();
  const ribbons = [...positive].sort((a, b) => leftIndex.get(a.source)!.index - leftIndex.get(b.source)!.index ||
    rightIndex.get(a.target)!.index - rightIndex.get(b.target)!.index).map(link => {
    const a = leftIndex.get(link.source)!, b = rightIndex.get(link.target)!, size = link.value / total * area;
    const sy = a.start + (sourceOffset.get(a.id) ?? 0), ty = b.start + (targetOffset.get(b.id) ?? 0);
    sourceOffset.set(a.id, (sourceOffset.get(a.id) ?? 0) + size);
    targetOffset.set(b.id, (targetOffset.get(b.id) ?? 0) + size);
    const path = 'M0 ' + sy + ' C40 ' + sy + ' 60 ' + ty + ' 100 ' + ty + ' L100 ' + (ty + size) +
      ' C60 ' + (ty + size) + ' 40 ' + (sy + size) + ' 0 ' + (sy + size) + ' Z';
    return {path, sourceIndex: a.index, sourceY: sy, targetY: ty, size};
  });
  const rows = positive.map(link => ({source: from.get(link.source)!.label, target: to.get(link.target)!.label, value: number(link.value)}));
  return {text, error: null, total: number(total), height, left, right, ribbons, rows} as const;
}
