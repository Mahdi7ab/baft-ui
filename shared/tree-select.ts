import {searchMatcher} from './search-text';
import {isEnglishLocale} from './control-locale';
import type {BaftTreeNode} from './tree-view';

export function treeSelectModel(nodes: readonly BaftTreeNode[], selectedId?: string, query = '', locale = 'fa') {
  const fa = !isEnglishLocale(locale);
  const text = fa ? {search: 'جست‌وجوی گزینه‌ها', empty: 'گزینه‌ای پیدا نشد.', placeholder: 'یک گزینه انتخاب کنید',
    invalid: 'داده‌های درخت معتبر نیستند.'} : {search: 'Search options', empty: 'No matching options.',
    placeholder: 'Select an option', invalid: 'The tree data is invalid.'};
  const index = new Map<string, {node: BaftTreeNode; path: string[]; disabled: boolean}>();
  function visit(items: readonly BaftTreeNode[], path: string[], disabled: boolean): boolean {
    if (!Array.isArray(items)) return false;
    for (const node of items) {
      if (!node || typeof node.id !== 'string' || !node.id.trim() || typeof node.label !== 'string' ||
        !node.label.trim() || index.has(node.id)) return false;
      index.set(node.id, {node, path, disabled: disabled || !!node.disabled});
      if (node.children !== undefined && !visit(node.children, [...path, node.id], disabled || !!node.disabled)) return false;
    }
    return true;
  }
  if (!visit(nodes, [], false)) return {text, error: text.invalid} as const;
  const selected = selectedId ? index.get(selectedId) : undefined;
  const leaf = selected && !selected.node.children?.length ? selected : undefined;
  const matches = searchMatcher(query), searching = !!query.trim();
  function filter(items: readonly BaftTreeNode[], inherited = false): BaftTreeNode[] {
    return items.flatMap(node => {
      const match = inherited || matches(node.label);
      const children = node.children?.length ? filter(node.children, match) : undefined;
      return match || children?.length ? [{...node, ...(children ? {children} : {})}] : [];
    });
  }
  const visible = searching ? filter(nodes) : nodes;
  const branches: string[] = [];
  function collect(items: readonly BaftTreeNode[]) {
    for (const node of items) if (node.children?.length) {branches.push(node.id); collect(node.children);}
  }
  collect(visible);
  return {text, error: null, nodes: visible, branches, selectedPath: leaf?.path ?? [],
    selectedLabel: leaf ? [...leaf.path.map(id => index.get(id)!.node.label), leaf.node.label].join(' / ') : null,
    canSelect: (id: string) => {const entry = index.get(id); return !!entry && !entry.disabled && !entry.node.children?.length;},
  } as const;
}

export function closeTreeSelect(details: HTMLDetailsElement | null) {
  if (!details) return;
  details.open = false;
  details.querySelector<HTMLElement>('summary')?.focus();
}
