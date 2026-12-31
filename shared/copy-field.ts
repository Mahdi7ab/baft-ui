import {controlLocale} from './control-locale';

export function copyFieldLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {copy: 'کپی', copied: 'متن کپی شد.', selected: 'کپی خودکار ممکن نشد. متن برای کپی دستی انتخاب شد.',
      manual: 'کپی خودکار ممکن نشد. برای کپی دستی متن را انتخاب کنید.'}
    : {copy: 'Copy', copied: 'Text copied.', selected: 'Automatic copy failed. Text selected for manual copying.',
      manual: 'Automatic copy failed. Select the text to copy it manually.'};
}

/** Select the value after a failed copy while the user remains at the control. */
export function selectCopyField(input: HTMLInputElement | null, origin: Element | null) {
  if (!input?.isConnected || ![origin, input].includes(input.ownerDocument.activeElement)) return false;
  input.focus();
  input.select();
  return true;
}
