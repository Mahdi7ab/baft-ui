import {controlLocale} from './control-locale';

export interface BaftOrgNode {id: string; name: string; role?: string; disabled?: boolean; children?: readonly BaftOrgNode[]}
export interface OrgNode extends BaftOrgNode {depth: number; children: OrgNode[]; reports: string}

export function orgChartModel(nodes: readonly BaftOrgNode[], locale = 'fa', defaultExpandedDepth = 1) {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'ساختار سازمانی معتبر نیست.', empty: 'عضوی برای نمایش وجود ندارد.', reports: 'گزارش‌های مستقیم',
      scroll: 'برای دیدن شاخه‌های دیگر نمودار را افقی پیمایش کنید.'}
    : {invalid: 'The organization structure is invalid.', empty: 'There are no members to display.', reports: 'Direct reports',
      scroll: 'Scroll horizontally to see other branches.'};
  const ids = new Set<string>();
  const visit = (items: readonly BaftOrgNode[], depth: number): OrgNode[] | null => {
    if (!Array.isArray(items) || depth > 32) return null;
    const result: OrgNode[] = [];
    for (const item of items) {
      if (!item || typeof item.id !== 'string' || !item.id.trim() || ids.has(item.id) ||
        typeof item.name !== 'string' || !item.name.trim() ||
        (item.role !== undefined && typeof item.role !== 'string')) return null;
      ids.add(item.id);
      const children = item.children === undefined ? [] : visit(item.children, depth + 1);
      if (!children) return null;
      result.push({...item, depth, children, reports: text.reports + ' (' + format.format(children.length) + ')'});
    }
    return result;
  };
  if (!Number.isInteger(defaultExpandedDepth) || defaultExpandedDepth < 0 || defaultExpandedDepth > 32) return {text, error: text.invalid} as const;
  const roots = visit(nodes, 0);
  if (!roots) return {text, error: text.invalid} as const;
  return {text, error: null, roots, defaultExpandedDepth} as const;
}
