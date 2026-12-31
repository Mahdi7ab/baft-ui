import {controlLocale} from './control-locale';

/** These are presentation checks. The host must enforce its own policy on the server. */
export interface BaftPasswordPolicy {
  minLength?: number; requireLetter?: boolean; requireNumber?: boolean; requireSymbol?: boolean;
}

export function passwordRequirementsModel(value: string, policy: BaftPasswordPolicy = {}, locale = 'fa') {
  const {fa, format} = controlLocale(locale);
  const text = fa ? {title: 'شرط‌های رمز عبور', invalid: 'سیاست رمز عبور معتبر نیست.', met: 'برآورده شده', pending: 'برآورده نشده',
    length: (n: string) => `دست‌کم ${n} نویسه`, letter: 'دست‌کم یک حرف', number: 'دست‌کم یک رقم', symbol: 'دست‌کم یک نشانه یا نماد',
    summary: (n: string, total: string) => `${n} از ${total} شرط برآورده شده است.`} :
    {title: 'Password requirements', invalid: 'The password policy is invalid.', met: 'Met', pending: 'Not met',
      length: (n: string) => `At least ${n} characters`, letter: 'At least one letter', number: 'At least one digit', symbol: 'At least one symbol or punctuation mark',
      summary: (n: string, total: string) => `${n} of ${total} requirements met.`};
  if (typeof value !== 'string' || !policy || typeof policy !== 'object' || Array.isArray(policy) ||
    (policy.minLength !== undefined && (!Number.isSafeInteger(policy.minLength) || policy.minLength < 1 || policy.minLength > 128)) ||
    [policy.requireLetter, policy.requireNumber, policy.requireSymbol].some(flag => flag !== undefined && typeof flag !== 'boolean')) {
    return {text, error: text.invalid} as const;
  }
  const min = policy.minLength ?? 12;
  const checks = [{id: 'length', label: text.length(format.format(min)), met: Array.from(value).length >= min}];
  if (policy.requireLetter) checks.push({id: 'letter', label: text.letter, met: /\p{L}/u.test(value)});
  if (policy.requireNumber) checks.push({id: 'number', label: text.number, met: /\p{Nd}/u.test(value)});
  if (policy.requireSymbol) checks.push({id: 'symbol', label: text.symbol, met: /[\p{P}\p{S}]/u.test(value)});
  const met = checks.filter(check => check.met).length;
  return {text, error: null, checks, met, summary: text.summary(format.format(met), format.format(checks.length))} as const;
}
