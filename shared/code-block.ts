import {controlLocale} from './control-locale';

export function codeBlockLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {copy: 'کپی کد', copied: 'کد کپی شد.', failed: 'کپی ممکن نشد. متن کد را انتخاب کنید.', wrap: 'شکستن خط‌ها', code: 'کد'}
    : {copy: 'Copy code', copied: 'Code copied.', failed: 'Copy failed. Select the code to copy it.', wrap: 'Wrap lines', code: 'Code'};
}

export async function copyCode(code: string): Promise<boolean> {
  try {
    if (!globalThis.navigator?.clipboard?.writeText) return false;
    await navigator.clipboard.writeText(code);
    return true;
  } catch { return false; }
}
