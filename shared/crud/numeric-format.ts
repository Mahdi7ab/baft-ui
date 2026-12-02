export interface GroupedNumericValue {
  display: string;
  value: number | null;
}

export function normalizeNumericInput(
  rawValue: string,
  options: { allowNegative?: boolean; allowDecimal?: boolean } = {},
): GroupedNumericValue {
  const allowNegative = options.allowNegative ?? true;
  const allowDecimal = options.allowDecimal ?? true;
  const normalized = toEnglishDigits(rawValue)
    .replace(/[٬,\s\u00a0]/g, '')
    .replace(/٫/g, '.');
  const negative = allowNegative && normalized.trimStart().startsWith('-');
  const hasDecimal = allowDecimal && normalized.includes('.');
  const [integerPart = '', ...fractionParts] = normalized.split('.');
  const integerDigits = integerPart.replace(/\D/g, '');
  const fractionDigits = allowDecimal
    ? fractionParts.join('').replace(/\D/g, '').slice(0, 10)
    : '';
  const groupedInteger = integerDigits.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  if (!integerDigits && !fractionDigits) {
    return { display: negative ? '-' : '', value: null };
  }

  const display = `${negative ? '-' : ''}${groupedInteger || (hasDecimal ? '0' : '')}${hasDecimal ? `.${fractionDigits}` : ''}`;
  const numericText = `${negative ? '-' : ''}${integerDigits || '0'}${hasDecimal ? `.${fractionDigits || '0'}` : ''}`;
  const value = Number(numericText);

  return { display, value: Number.isFinite(value) ? value : null };
}

export function formatGroupedNumber(
  value: number | string | null | undefined,
  options: { allowNegative?: boolean; allowDecimal?: boolean } = {},
): string {
  if (value === null || value === undefined || value === '') return '';
  // Number#toString uses exponent notation for small fractions; the input
  // parser intentionally accepts digits, not exponents, while editing.
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return '';
    const signed = options.allowNegative === false ? Math.abs(value) : value;
    return signed.toLocaleString('en-US', {maximumFractionDigits: options.allowDecimal === false ? 0 : 10});
  }
  return normalizeNumericInput(value, options).display;
}

export function restoreNumericCaret(input: {readonly value: string; setSelectionRange(start: number, end: number): void}, oldValue: string, oldCaret: number): void {
  // Group separators are presentation-only, while the decimal separator and sign
  // are meaningful editing characters. Counting digits alone moved the caret back
  // in front of a newly typed decimal point (for example `1.|` became `1|.`).
  const meaningfulBeforeCaret = toEnglishDigits(oldValue.slice(0, oldCaret))
    .replace(/٫/g, '.')
    .replace(/[^\d.-]/g, '').length;

  if (meaningfulBeforeCaret === 0) {
    input.setSelectionRange(0, 0);
    return;
  }

  let meaningfulSeen = 0;
  let caret = input.value.length;
  for (let index = 0; index < input.value.length; index++) {
    if (/[\d.-]/.test(input.value[index])) meaningfulSeen++;
    if (meaningfulSeen >= meaningfulBeforeCaret) {
      caret = index + 1;
      break;
    }
  }
  input.setSelectionRange(caret, caret);
}

function toEnglishDigits(value: string): string {
  return value
    .replace(/[\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}
