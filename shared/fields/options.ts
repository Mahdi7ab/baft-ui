import {searchMatcher} from '../search-text';

/** Keys must be unique within one field. Numeric keys are not coerced to strings. */
export type BaftFieldKey = string | number;
export interface BaftFieldOption {
  key: BaftFieldKey;
  label: string;
  group?: string;
  disabled?: boolean;
}
export function matchingOptions<T extends BaftFieldOption>(options: readonly T[], search: string): T[] {
  const matches = searchMatcher(search);
  return options.filter(o => matches(o.label) || (o.group !== undefined && matches(o.group)));
}
export function groupOptions(options: readonly BaftFieldOption[], search: string) {
  const groups = new Map<string, BaftFieldOption[]>();
  for (const option of matchingOptions(options, search)) {
    const name = option.group ?? '';
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name)!.push(option);
  }
  return Array.from(groups, ([name, items]) => ({name, items}));
}
export function setSelected(keys: readonly BaftFieldKey[], options: readonly BaftFieldOption[], selected: boolean) {
  const next = new Set(keys);
  for (const opt of options) if (!opt.disabled) selected ? next.add(opt.key) : next.delete(opt.key);
  return [...next];
}
