import {controlLocale} from '../control-locale';

export type BaftFileStatus = 'queued' | 'uploading' | 'complete' | 'error';
export interface BaftFileListItem {
  id: string;
  name: string;
  size?: number;
  status: BaftFileStatus;
  /** Percentage from 0 to 100. Omit for an indeterminate upload. */
  progress?: number;
  error?: string;
}

export function fileListText(locale = 'fa') {
  const {fa} = controlLocale(locale);
  const status: Record<BaftFileStatus, string> = fa
    ? {queued: 'در انتظار', uploading: 'در حال بارگذاری', complete: 'بارگذاری شد', error: 'ناموفق'}
    : {queued: 'Queued', uploading: 'Uploading', complete: 'Uploaded', error: 'Failed'};
  const units = fa ? ['بایت', 'کیلوبایت', 'مگابایت', 'گیگابایت'] : ['B', 'KB', 'MB', 'GB'];
  const decimals = new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US', {maximumFractionDigits: 1});
  return {
    title: fa ? 'فایل‌ها' : 'Files', empty: fa ? 'فایلی برای نمایش وجود ندارد.' : 'No files to display.', status,
    retry: fa ? 'تلاش دوباره' : 'Retry', remove: fa ? 'حذف' : 'Remove',
    retryName: (name: string) => fa ? `تلاش دوباره برای ${name}` : `Retry ${name}`,
    removeName: (name: string) => fa ? `حذف ${name}` : `Remove ${name}`,
    progressName: (name: string) => fa ? `پیشرفت بارگذاری ${name}` : `Upload progress for ${name}`,
    percent: (value: number) => new Intl.NumberFormat(fa ? 'fa-IR' : 'en-US', {style: 'percent', maximumFractionDigits: 0}).format(value / 100),
    size: (bytes?: number) => {
      if (bytes === undefined || !Number.isSafeInteger(bytes) || bytes < 0) return '';
      const index = Math.min(units.length - 1, bytes ? Math.floor(Math.log(bytes) / Math.log(1000)) : 0);
      return `${decimals.format(bytes / 1000 ** index)} ${units[index]}`;
    },
  };
}

export function fileProgress(value?: number): number | undefined {
  return value !== undefined && Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : undefined;
}

/** Keep focus on the file when retrying removes its retry button. */
export function focusAfterFileRetry(button: HTMLButtonElement) {
  button.closest<HTMLElement>('li')?.focus();
}

/** Move focus before the host removes the row containing the active button. */
export function focusAfterFileRemoval(button: HTMLButtonElement) {
  const row = button.closest('li'), section = button.closest<HTMLElement>('.bf-file-status-list');
  if (!row || !section) return;
  for (const direction of ['nextElementSibling', 'previousElementSibling'] as const) {
    for (let sibling = row[direction]; sibling; sibling = sibling[direction]) {
      const target = sibling.querySelector<HTMLButtonElement>('button:not(:disabled)');
      if (target) {target.focus(); return;}
    }
  }
  section.focus();
}
