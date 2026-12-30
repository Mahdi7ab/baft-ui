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
    ? {copy: 'کپی', copied: 'متن کپی شد.', failed: 'کپی ممکن نشد.'}
    : {copy: 'Copy', copied: 'Text copied.', failed: 'Copy failed.'};
}
