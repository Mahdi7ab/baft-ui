import {controlLocale} from './control-locale';

export interface BaftTreemapNode {
  id: string;
  label: string;
  /** Supply a non-negative value for a leaf, or children for a group. */
  value?: number;
  children?: readonly BaftTreemapNode[];
}

interface Node {id: string; label: string; value: number; children: Node[]; path: string; depth: number; tone: number}
interface Rect {x: number; y: number; width: number; height: number}
const width = 640, height = 320;

/** Squarify siblings, keeping larger areas first and preserving input order for ties. */
function rectangles(nodes: Node[], bounds: Rect): {node: Node; rect: Rect}[] {
  const total = nodes.reduce((sum, node) => sum + node.value, 0);
  if (!total || bounds.width <= 0 || bounds.height <= 0) return [];
  const area = bounds.width * bounds.height;
  const pending = nodes.filter(node => node.value > 0).sort((a, b) => b.value - a.value)
    .map(node => ({node, area: node.value / total * area})).filter(item => item.area > 1e-8);
  type Item = (typeof pending)[number];
  const result: {node: Node; rect: Rect}[] = [];
  const space = {...bounds};
  const worst = (row: Item[], side: number) => {
    if (!row.length || side <= 0) return Infinity;
    const sum = row.reduce((n, item) => n + item.area, 0);
    const min = Math.min(...row.map(item => item.area)), max = Math.max(...row.map(item => item.area));
    return Math.max(side * side * max / (sum * sum), sum * sum / (side * side * min));
  };
  const flush = (row: Item[]) => {
    const sum = row.reduce((n, item) => n + item.area, 0);
    const vertical = space.width >= space.height;
    const side = vertical ? space.height : space.width;
    if (side <= 0) return;
    const strip = Math.min(vertical ? space.width : space.height, sum / side);
    if (strip <= 0) return;
    let offset = 0;
    row.forEach((item, i) => {
      const length = i === row.length - 1 ? side - offset : Math.min(side - offset, item.area / strip);
      result.push({node: item.node, rect: vertical
        ? {x: space.x, y: space.y + offset, width: strip, height: length}
        : {x: space.x + offset, y: space.y, width: length, height: strip}});
      offset += length;
    });
    if (vertical) {space.x += strip; space.width -= strip;}
    else {space.y += strip; space.height -= strip;}
  };
  let row: Item[] = [];
  for (const item of pending) {
    const side = Math.min(space.width, space.height);
    if (row.length && worst([...row, item], side) > worst(row, side)) {flush(row); row = [];}
    row.push(item);
  }
  if (row.length) flush(row);
  return result;
}

export function treemapModel(input: readonly BaftTreemapNode[], locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'داده‌های نمودار معتبر نیستند.', empty: 'مقدار مثبتی برای نمایش وجود ندارد.', total: 'مجموع',
      details: 'مشاهدهٔ داده‌ها', name: 'عنوان', value: 'مقدار', share: 'سهم از کل'}
    : {invalid: 'The treemap data is invalid.', empty: 'There are no positive values to display.', total: 'Total',
      details: 'View data', name: 'Name', value: 'Value', share: 'Share of total'};
  const ids = new Set<string>();
  const normalize = (nodes: readonly BaftTreemapNode[], depth: number, path: string, tone: number): Node[] | null => {
    if (!Array.isArray(nodes) || depth > 32) return null;
    const result: Node[] = [];
    for (const [index, node] of nodes.entries()) {
      if (!node || typeof node.id !== 'string' || !node.id.trim() || ids.has(node.id) ||
        typeof node.label !== 'string' || !node.label.trim()) return null;
      ids.add(node.id);
      const name = path ? path + ' / ' + node.label : node.label, color = depth === 0 ? index % 6 : tone;
      let children: Node[] = [], value = node.value;
      if (node.children !== undefined) {
        if (value !== undefined || !Array.isArray(node.children) || !node.children.length) return null;
        const normalized = normalize(node.children, depth + 1, name, color);
        if (!normalized) return null;
        children = normalized; value = children.reduce((sum, child) => sum + child.value, 0);
      }
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
      result.push({id: node.id, label: node.label, value, children, path: name, depth, tone: color});
    }
    return result;
  };
  const nodes = normalize(input, 0, '', 0);
  if (!nodes) return {text, error: text.invalid} as const;
  const total = nodes.reduce((sum, node) => sum + node.value, 0);
  if (!Number.isFinite(total)) return {text, error: text.invalid} as const;
  const percent = new Intl.NumberFormat(format.resolvedOptions().locale, {style: 'percent', maximumFractionDigits: 1});
  const rows: {id: string; label: string; path: string; depth: number; value: string; share: string}[] = [];
  const tiles: {id: string; label: string; path: string; value: string; tone: number; left: number; top: number; width: number; height: number}[] = [];
  const list = (items: Node[]) => {for (const node of items) {
    rows.push({id: node.id, label: node.label, path: node.path, depth: node.depth,
      value: format.format(node.value), share: percent.format(total ? node.value / total : 0)});
    list(node.children);
  }};
  const draw = (items: Node[], bounds: Rect) => {for (const {node, rect} of rectangles(items, bounds)) {
    if (node.children.length) {
      const inset = Math.min(2, rect.width / 4, rect.height / 4);
      draw(node.children, {x: rect.x + inset, y: rect.y + inset, width: rect.width - 2 * inset, height: rect.height - 2 * inset});
    } else {
      tiles.push({id: node.id, label: node.label, path: node.path, value: format.format(node.value), tone: node.tone,
        left: rect.x / width * 100, top: rect.y / height * 100, width: rect.width / width * 100, height: rect.height / height * 100});
    }
  }};
  list(nodes);
  if (total) draw(nodes, {x: 0, y: 0, width, height});
  return {text, error: null, total: format.format(total), hasArea: total > 0, rows, tiles} as const;
}
