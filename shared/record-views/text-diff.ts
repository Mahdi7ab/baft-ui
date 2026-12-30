import {controlLocale} from '../control-locale';

export type BaftDiffKind = 'unchanged' | 'added' | 'removed';
export interface BaftDiffLine {kind: BaftDiffKind; text: string; before?: number; after?: number}
export interface BaftTextDiff {lines: BaftDiffLine[]; added: number; removed: number; truncated: boolean; coarse: boolean}

/** Compare literal lines. Bound the LCS table and report any omitted input explicitly. */
export function textDiff(before: string, after: string, maxLines = 2000): BaftTextDiff {
  const limit = Number.isFinite(maxLines) ? Math.min(10000, Math.max(1, Math.trunc(maxLines))) : 2000;
  const split = (text: string) => text === '' ? [] : text.replace(/\r\n?/g, '\n').split('\n');
  const original = split(before), revised = split(after), truncated = original.length > limit || revised.length > limit;
  const a = original.slice(0, limit), b = revised.slice(0, limit), lines: BaftDiffLine[] = [];
  let start = 0, endA = a.length, endB = b.length;
  while (start < endA && start < endB && a[start] === b[start]) start++;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {endA--; endB--;}
  const n = endA - start, m = endB - start, coarse = n * m > 250000;
  const push = (kind: BaftDiffKind, i?: number, j?: number) => lines.push({kind,
    text: i === undefined ? b[j!] : a[i], before: i === undefined ? undefined : i + 1, after: j === undefined ? undefined : j + 1});
  for (let i = 0; i < start; i++) push('unchanged', i, i);
  if (coarse || !n || !m) {
    for (let i = start; i < endA; i++) push('removed', i);
    for (let j = start; j < endB; j++) push('added', undefined, j);
  } else {
    const width = m + 1, table = new Uint16Array((n + 1) * width);
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
      table[i * width + j] = a[start + i] === b[start + j] ? 1 + table[(i + 1) * width + j + 1]
        : Math.max(table[(i + 1) * width + j], table[i * width + j + 1]);
    }
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[start + i] === b[start + j]) {push('unchanged', start + i++, start + j++);}
      else if (i < n && (j === m || table[(i + 1) * width + j] >= table[i * width + j + 1])) {push('removed', start + i++);}
      else {push('added', undefined, start + j++);}
    }
  }
  for (let i = endA, j = endB; i < a.length; i++, j++) push('unchanged', i, j);
  return {lines, added: lines.filter(line => line.kind === 'added').length,
    removed: lines.filter(line => line.kind === 'removed').length, truncated, coarse};
}

export function diffLabels(locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  return fa ? {title: 'مقایسهٔ متن', table: 'تغییرات خط‌ها', before: 'پیشین', after: 'جدید', change: 'تغییر', text: 'متن',
    unchanged: 'بدون تغییر', added: 'افزوده', removed: 'حذف‌شده', empty: 'متنی برای مقایسه وجود ندارد.',
    truncated: 'تنها ابتدای متن تا حد تعیین‌شده نمایش داده می‌شود.', coarse: 'برای متن بزرگ، بخش تغییرکرده به صورت حذف و افزودن نمایش داده می‌شود.',
    summary: (added: number, removed: number) => `${format.format(added)} خط افزوده، ${format.format(removed)} خط حذف‌شده`}
    : {title: 'Text comparison', table: 'Line changes', before: 'Before', after: 'After', change: 'Change', text: 'Text',
      unchanged: 'Unchanged', added: 'Added', removed: 'Removed', empty: 'No text to compare.',
      truncated: 'Only the beginning of each text is shown, up to the configured limit.',
      coarse: 'For large texts, the changed section is shown as removed and added lines.',
      summary: (added: number, removed: number) => `${format.format(added)} ${added === 1 ? 'line' : 'lines'} added, ${format.format(removed)} ${removed === 1 ? 'line' : 'lines'} removed`};
}
