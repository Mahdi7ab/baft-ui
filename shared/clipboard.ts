import {controlLocale} from './control-locale';

export async function copyText(text: string): Promise<boolean> {
  try {
    if (!globalThis.navigator?.clipboard?.writeText) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch { return false; }
}

export function copyButtonLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {copy: 'کپی', copied: 'متن کپی شد.', failed: 'کپی ممکن نشد.', manual: 'متن را برای کپی دستی انتخاب کنید.', source: 'متن برای کپی دستی'}
    : {copy: 'Copy', copied: 'Text copied.', failed: 'Copy failed.', manual: 'Select the text to copy it manually.', source: 'Text for manual copying'};
}
