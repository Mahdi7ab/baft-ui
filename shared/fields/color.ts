import {isEnglishLocale} from '../control-locale';

export const defaultColorPalette = ['#2563EB', '#0F766E', '#15803D', '#CA8A04', '#C2410C', '#DC2626', '#9333EA', '#475569'] as const;

/** Native color controls use opaque sRGB colors in six-digit hex notation. */
export function colorHex(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(raw.trim());
  if (!match) return null;
  const hex = match[1];
  return `#${(hex.length === 3 ? [...hex].map(c => c + c).join('') : hex).toUpperCase()}`;
}

export function colorPalette(colors: readonly string[] = defaultColorPalette) {
  return [...new Set(colors.map(colorHex).filter((color): color is string => color !== null))];
}

/** Select the higher-contrast black or white mark for a swatch. */
export function colorMark(hex: string) {
  const rgb = (colorHex(hex) ?? '#000000').slice(1).match(/../g)!.map(channel => {
    const n = parseInt(channel, 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  return luminance > 0.179 ? '#000000' : '#FFFFFF';
}

export function colorLabels(locale = 'fa') {
  return isEnglishLocale(locale)
    ? {custom: 'Custom color', select: 'Select color', hex: 'Hex color', hint: 'Enter 3 or 6 hex digits, such as #2563EB.', error: 'Enter a valid hex color.'}
    : {custom: 'رنگ دلخواه', select: 'انتخاب رنگ', hex: 'کد رنگ', hint: '۳ یا ۶ رقم هگز وارد کنید، مانند \u2066#2563EB\u2069.', error: 'یک کد رنگ هگز معتبر وارد کنید.'};
}
