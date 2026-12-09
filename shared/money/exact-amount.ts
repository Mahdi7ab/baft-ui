/** Exact amounts for financial UI. The host owns the unit, scale and permitted range. */
export interface ExactAmountPolicy {
  readonly unit: string;
  readonly scale: number;
  readonly allowNegative?: boolean;
}

export interface ExactAmount {
  readonly unit: string;
  readonly scale: number;
  readonly minorUnits: string;
}

export type ExactAmountError = 'policy' | 'syntax' | 'negative' | 'precision' | 'range' | 'model';
export type ExactAmountDraft = {kind: 'empty' | 'incomplete'} |
  {kind: 'invalid'; error: ExactAmountError} | {kind: 'valid'; amount: ExactAmount};

const MAX_MINOR_DIGITS = 38;
const MAX_INPUT_LENGTH = 128;
const validPolicy = ({unit, scale}: ExactAmountPolicy) =>
  typeof unit === 'string' && unit.length > 0 && unit === unit.trim() && Number.isInteger(scale) && scale >= 0 && scale <= 18;

function asciiDigits(text: string): string {
  return text.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15));
}

/** Never coerce malformed input or use floating point. Grouping is accepted only in complete groups. */
export function parseExactAmount(raw: string, policy: ExactAmountPolicy): ExactAmountDraft {
  if (!validPolicy(policy)) return {kind: 'invalid', error: 'policy'};
  if (raw.length > MAX_INPUT_LENGTH) return {kind: 'invalid', error: 'range'};
  const text = asciiDigits(raw.trim()).replace(/^−/, '-');
  if (text === '') return {kind: 'empty'};
  const negative = text.startsWith('-');
  if (negative && !policy.allowNegative) return {kind: 'invalid', error: 'negative'};
  const unsigned = negative ? text.slice(1) : text;
  if (unsigned === '') return {kind: 'incomplete'};
  const arabicSeparators = /[٬٫]/.test(unsigned);
  const match = arabicSeparators
    ? /^(\d+|\d{1,3}(?:٬\d{3})+)(?:٫(\d*))?$/.exec(unsigned)
    : /^(\d+|\d{1,3}(?:,\d{3})+)(?:\.(\d*))?$/.exec(unsigned);
  if (!match) return {kind: 'invalid', error: 'syntax'};
  const [, whole, decimal] = match;
  if (decimal !== undefined && (policy.scale === 0 || decimal.length > policy.scale)) {
    return {kind: 'invalid', error: 'precision'};
  }
  if (decimal === '') return {kind: 'incomplete'};
  const magnitude = (whole.replace(/[,٬]/g, '') + (decimal ?? '').padEnd(policy.scale, '0')).replace(/^0+(?=\d)/, '');
  if (magnitude.length > MAX_MINOR_DIGITS) return {kind: 'invalid', error: 'range'};
  return {kind: 'valid', amount: {unit: policy.unit, scale: policy.scale,
    minorUnits: negative && magnitude !== '0' ? '-' + magnitude : magnitude}};
}

/** Format canonical model values for editing, or return null if the model cannot be used with this policy. */
export function formatExactAmount(amount: ExactAmount, policy: ExactAmountPolicy): string | null {
  if (!validPolicy(policy) || amount?.unit !== policy.unit || amount.scale !== policy.scale ||
    typeof amount.minorUnits !== 'string' || !/^(?:0|-?[1-9]\d{0,37})$/.test(amount.minorUnits)) return null;
  const negative = amount.minorUnits.startsWith('-');
  if (negative && !policy.allowNegative) return null;
  const sign = negative ? '-' : '';
  const digits = amount.minorUnits.slice(sign.length).padStart(policy.scale + 1, '0');
  return sign + (policy.scale ? `${digits.slice(0, -policy.scale)}.${digits.slice(-policy.scale)}` : digits);
}
