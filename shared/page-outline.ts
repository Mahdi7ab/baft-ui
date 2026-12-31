import {controlLocale} from './control-locale';

export interface BaftOutlineItem {
  id: string;
  label: string;
  /** Heading depth relative to the first heading, from 0 to 5. */
  depth?: number;
}
export interface BaftOutlineNavigation {id: string; event: MouseEvent}
export interface BaftOutlineNode {
  id: string; label: string; depth: number; href: string; active: boolean; ancestor: boolean; children: BaftOutlineNode[];
}

export function outlineModel(items: readonly BaftOutlineItem[], activeId?: string, locale = 'fa') {
  const {fa} = controlLocale(locale);
  const text = fa ? {empty: 'عنوانی برای نمایش وجود ندارد.', invalid: 'ساختار فهرست معتبر نیست.'}
    : {empty: 'No headings to display.', invalid: 'The outline structure is invalid.'};
  if (!Array.isArray(items as unknown)) return {error: text.invalid, roots: []} as const;
  if (!items.length) return {error: text.empty, roots: []} as const;
  const roots: BaftOutlineNode[] = [], stack: BaftOutlineNode[] = [], ids = new Set<string>();
  for (const item of items) {
    if (!item || typeof item.id !== 'string' || !item.id || /\s/.test(item.id) ||
      typeof item.label !== 'string' || !item.label.trim() || ids.has(item.id)) return {error: text.invalid, roots: []} as const;
    const depth = item.depth ?? 0;
    if (!Number.isInteger(depth) || depth < 0 || depth > 5 || depth > stack.length) return {error: text.invalid, roots: []} as const;
    let href: string;
    try { href = '#' + encodeURIComponent(item.id); } catch { return {error: text.invalid, roots: []} as const; }
    const node: BaftOutlineNode = {id: item.id, label: item.label, depth, href, active: item.id === activeId, ancestor: false, children: []};
    ids.add(item.id);
    if (node.active) for (let i = 0; i < depth; i++) stack[i].ancestor = true;
    if (depth === 0) roots.push(node); else stack[depth - 1].children.push(node);
    stack.length = depth;
    stack.push(node);
  }
  return {error: null, roots} as const;
}

export function isOutlineNavigation(event: MouseEvent) {
  return !event.defaultPrevented && event.button === 0 && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}
