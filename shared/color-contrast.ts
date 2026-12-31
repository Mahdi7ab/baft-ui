import {controlLocale} from './control-locale';

/** Accept opaque CSS hex colors so the measured colors match the preview. */
export function normalizeHexColor(color: unknown): string | null {
  if (typeof color !== 'string' || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color.trim())) return null;
  const hex = color.trim().slice(1).toUpperCase();
  return '#' + (hex.length === 3 ? [...hex].map(digit => digit + digit).join('') : hex);
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map(index => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
  });
  return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
}

export function colorContrastModel(foreground: unknown, background: unknown, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa
    ? {invalid: 'دو رنگ هگز سه یا شش رقمی وارد کنید.', foreground: 'رنگ متن', background: 'رنگ زمینه', normal: 'متن معمولی', large: 'متن بزرگ', pass: 'قبول', fail: 'رد', ratio: 'نسبت کنتراست', table: 'نتیجهٔ معیارهای خوانایی متن', aa: 'سطح AA', aaa: 'سطح AAA'}
    : {invalid: 'Enter two three- or six-digit hex colors.', foreground: 'Text color', background: 'Background color', normal: 'Normal text', large: 'Large text', pass: 'Pass', fail: 'Fail', ratio: 'Contrast ratio', table: 'Text contrast requirements', aa: 'Level AA', aaa: 'Level AAA'};
  const fg = normalizeHexColor(foreground), bg = normalizeHexColor(background);
  if (!fg || !bg) return {text, valid: false as const};
  const a = luminance(fg), b = luminance(bg);
  const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  // Truncate the displayed value so a failing ratio never appears to meet a threshold.
  const displayFormat = new Intl.NumberFormat(format.resolvedOptions().locale, {minimumFractionDigits: 2, maximumFractionDigits: 2});
  return {text, valid: true as const, foreground: fg, background: bg, ratio,
    displayRatio: displayFormat.format(Math.floor(ratio * 100) / 100),
    normal: {aa: ratio >= 4.5, aaa: ratio >= 7}, large: {aa: ratio >= 3, aaa: ratio >= 4.5}};
}
