/** Convert Persian and Arabic-Indic digits without stripping separators or losing leading zeroes. */
export function normalizeDigits(raw: string): string {
  return raw.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 0x0f));
}

export type IranValidationKind = 'national' | 'mobile' | 'landline' | 'postal' | 'card' | 'iban' | 'account';

export interface IranAccountPolicy {
  readonly minLength: number;
  readonly maxLength: number;
}

/** A demo policy only. Account-number formats depend on the bank or host. */
export const defaultIranAccountPolicy: IranAccountPolicy = Object.freeze({minLength: 6, maxLength: 20});

/** Local format/checksum checks only, not a lookup or proof of ownership. See RULES.md. */
export function validateIran(kind: IranValidationKind, raw: string,
  accountPolicy: IranAccountPolicy = defaultIranAccountPolicy): boolean {
  const text = normalizeDigits(raw).trim();
  switch (kind) {
    case 'national':
      return /^\d{10}$/.test(text) && !/^(\d)\1{9}$/.test(text);
    case 'postal':
      return /^\d{10}$/.test(text);
    case 'account':
      return Number.isSafeInteger(accountPolicy.minLength) && Number.isSafeInteger(accountPolicy.maxLength)
        && accountPolicy.minLength >= 1 && accountPolicy.maxLength >= accountPolicy.minLength
        && /^\d+$/.test(text) && text.length >= accountPolicy.minLength && text.length <= accountPolicy.maxLength;
    case 'mobile':
    case 'landline': {
      if (!/^\+?\d+(?:[\p{Zs}-]\d+)*$/u.test(text)) return false;
      const digits = text.replace(/[\p{Zs}-]/gu, '');
      const national = digits.replace(/^(?:\+98|0098|0)/, '');
      return national !== digits && (kind === 'mobile' ? /^9\d{9}$/ : /^\d{10}$/).test(national);
    }
    case 'card': {
      if (!/^\d+(?:[\p{Zs}-]\d+)*$/u.test(text)) return false;
      const digits = text.replace(/[\p{Zs}-]/gu, '');
      if (digits.length !== 16 || /^(\d)\1{15}$/.test(digits)) return false;
      let sum = 0;
      for (let i = 0; i < digits.length; i++) {
        const digit = Number(digits[i]);
        const weighted = i % 2 === 0 ? digit * 2 : digit;
        sum += weighted > 9 ? weighted - 9 : weighted;
      }
      return sum % 10 === 0;
    }
    case 'iban': {
      if (!/^[iI][rR]\d*(?:\p{Zs}\d+)*$/u.test(text)) return false;
      const digits = text.replace(/\p{Zs}/gu, '').slice(2);
      if (digits.length !== 24 || Number(digits.slice(0, 2)) < 2 || digits.startsWith('99')) return false;
      // Move IR and the check digits to the end; I = 18, R = 27. Stream MOD 97 without rounding.
      let remainder = 0;
      for (const digit of digits.slice(2) + '1827' + digits.slice(0, 2)) {
        remainder = (remainder * 10 + Number(digit)) % 97;
      }
      return remainder === 1;
    }
    default:
      return false;
  }
}
