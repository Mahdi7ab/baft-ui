import {controlLocale} from '../control-locale';

export type BaftPasswordAutocomplete = 'current-password' | 'new-password' | 'off';

export function passwordInputLabels(locale = 'fa') {
  return controlLocale(locale).fa
    ? {show: 'نمایش', hide: 'پنهان کردن', showName: (label: string) => `نمایش ${label}`, hideName: (label: string) => `پنهان کردن ${label}`}
    : {show: 'Show', hide: 'Hide', showName: (label: string) => `Show ${label}`, hideName: (label: string) => `Hide ${label}`};
}
