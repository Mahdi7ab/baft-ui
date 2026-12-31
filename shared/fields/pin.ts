import {isEnglishLocale} from '../control-locale';

/** The code remains a string so leading zeroes survive. */
export function pinLength(length = 6) {
  return Number.isFinite(length) ? Math.min(8, Math.max(4, Math.trunc(length))) : 6;
}

export function pinDigits(raw: string, length = 6, caret = raw.length) {
  const digits = (text: string) => text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)).replace(/\D/g, '');
  const value = digits(raw).slice(0, pinLength(length));
  return {value, caret: Math.min(value.length, digits(raw.slice(0, caret)).length)};
}

export function pinHint(length: number, locale = 'fa') {
  const english = isEnglishLocale(locale);
  const count = pinLength(length).toLocaleString(english ? 'en-US' : 'fa-IR');
  return english ? `Enter the ${count}-digit code.` : `کد ${count} رقمی را وارد کنید.`;
}
