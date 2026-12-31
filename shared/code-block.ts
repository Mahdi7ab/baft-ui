import {controlLocale} from './control-locale';
export {copyText as copyCode} from './clipboard';

export function codeBlockLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {copy: 'کپی کد', copying: 'در حال کپی…', copied: 'کد کپی شد.', failed: 'کپی ممکن نشد. متن زیر را برای کپی دستی انتخاب کنید.',
      source: 'متن کد برای کپی دستی', wrap: 'شکستن خط‌ها', code: 'کد'}
    : {copy: 'Copy code', copying: 'Copying…', copied: 'Code copied.', failed: 'Copy failed. Select the text below to copy it.',
      source: 'Source code for manual copying', wrap: 'Wrap lines', code: 'Code'};
}
