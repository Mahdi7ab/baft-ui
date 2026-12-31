import {isEnglishLocale} from './control-locale';

export type BaftFilterFieldType = 'text' | 'number' | 'date' | 'choice';
export type BaftFilterOperator = 'contains' | 'eq' | 'neq' | 'gt' | 'lt' | 'empty' | 'not-empty';
export interface BaftFilterField {
  id: string; label: string; type: BaftFilterFieldType; options?: readonly {value: string; label: string}[];
}
export interface BaftFilterRule {id: string; field: string; operator: BaftFilterOperator; value: string}
export interface BaftFilterExpression {match: 'all' | 'any'; rules: readonly BaftFilterRule[]}

export const filterOperators: Record<BaftFilterFieldType, readonly BaftFilterOperator[]> = {
  text: ['contains', 'eq', 'neq', 'empty', 'not-empty'],
  number: ['eq', 'neq', 'gt', 'lt', 'empty', 'not-empty'],
  date: ['eq', 'neq', 'gt', 'lt', 'empty', 'not-empty'],
  choice: ['eq', 'neq', 'empty', 'not-empty'],
};
export const filterNeedsValue = (operator: BaftFilterOperator) => operator !== 'empty' && operator !== 'not-empty';
const isArray = (value: unknown): boolean => Array.isArray(value);

/** Accept Persian and Arabic digits while keeping the expression portable. */
export function normalizeFilterNumber(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)).replace(/٫/g, '.').replace(/−/g, '-');
}

export function filterBuilderModel(fields: readonly BaftFilterField[], value: BaftFilterExpression, locale = 'fa') {
  const fa = !isEnglishLocale(locale);
  const text = fa ? {match: 'تطبیق', condition: 'شرط', all: 'همهٔ شرط‌ها', any: 'هر یک از شرط‌ها', field: 'فیلد', operator: 'عملگر',
    value: 'مقدار', choose: 'انتخاب مقدار', add: 'افزودن شرط', remove: 'حذف شرط', clear: 'پاک کردن',
    apply: 'اعمال فیلتر', empty: 'هنوز شرطی اضافه نشده است.', required: 'مقدار معتبر وارد کنید.',
    invalid: 'داده‌های سازندهٔ فیلتر معتبر نیستند.', operators: {contains: 'شامل', eq: 'برابر', neq: 'نابرابر',
      gt: 'بزرگ‌تر یا بعد از', lt: 'کوچک‌تر یا قبل از', empty: 'خالی', 'not-empty': 'غیرخالی'}} :
    {match: 'Match', condition: 'Condition', all: 'All conditions', any: 'Any condition', field: 'Field', operator: 'Operator',
      value: 'Value', choose: 'Select a value', add: 'Add condition', remove: 'Remove condition', clear: 'Clear',
      apply: 'Apply filters', empty: 'No conditions added yet.', required: 'Enter a valid value.',
      invalid: 'The filter builder data is invalid.', operators: {contains: 'Contains', eq: 'Equals', neq: 'Does not equal',
        gt: 'Greater than or after', lt: 'Less than or before', empty: 'Is empty', 'not-empty': 'Is not empty'}};
  const validId = (id: unknown): id is string => typeof id === 'string' && !!id.trim();
  if (!isArray(fields) || !fields.length || fields.some(f => !f || !validId(f.id) || !validId(f.label) ||
    !Object.hasOwn(filterOperators, f.type) || (f.type === 'choice' && (!isArray(f.options) || !f.options?.length ||
      f.options.some(o => !o || !validId(o.value) || !validId(o.label)) || new Set(f.options.map(o => o.value)).size !== f.options.length))) ||
    new Set(fields.map(f => f.id)).size !== fields.length || !value || !['all', 'any'].includes(value.match) ||
    !isArray(value.rules) || value.rules.some(r => !r || !validId(r.id) || typeof r.value !== 'string' ||
      !fields.some(f => f.id === r.field && filterOperators[f.type].includes(r.operator))) ||
    new Set(value.rules.map(r => r.id)).size !== value.rules.length) return {text, error: text.invalid} as const;
  const rules = value.rules.map(rule => {
    const field = fields.find(f => f.id === rule.field)!;
    const raw = rule.value.trim();
    const date = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(raw + 'T00:00:00Z') : null;
    const numeric = normalizeFilterNumber(raw);
    const valid = !filterNeedsValue(rule.operator) || (!!raw && (field.type === 'number' ?
      /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(numeric) && Number.isFinite(Number(numeric)) :
      field.type === 'date' ? !!date && Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === raw :
      field.type === 'choice' ? !!field.options?.some(o => o.value === rule.value) : true));
    return {rule, field, operators: filterOperators[field.type], needsValue: filterNeedsValue(rule.operator), valid};
  });
  return {text, error: null, rules, valid: rules.every(r => r.valid)} as const;
}

export function addFilterRule(value: BaftFilterExpression, field: BaftFilterField): BaftFilterExpression {
  const ids = new Set(value.rules.map(r => r.id));
  let n = 1;
  while (ids.has('rule-' + n)) n++;
  return {...value, rules: [...value.rules, {id: 'rule-' + n, field: field.id, operator: filterOperators[field.type][0], value: ''}]};
}
export function updateFilterRule(value: BaftFilterExpression, fields: readonly BaftFilterField[], id: string,
  change: Partial<Pick<BaftFilterRule, 'field' | 'operator' | 'value'>>): BaftFilterExpression {
  return {...value, rules: value.rules.map(rule => {
    if (rule.id !== id) return rule;
    if (change.field !== undefined && change.field !== rule.field) {
      const field = fields.find(f => f.id === change.field);
      return field ? {...rule, field: field.id, operator: filterOperators[field.type][0], value: ''} : rule;
    }
    const next = {...rule, ...change};
    if (fields.find(field => field.id === next.field)?.type === 'number') next.value = normalizeFilterNumber(next.value);
    return filterNeedsValue(next.operator) ? next : {...next, value: ''};
  })};
}
/** Wait for the controlled value to render before moving focus after a row is added or removed. */
export function focusFilterRule(root: HTMLElement | null, id?: string) {
  if (!root) return;
  root.ownerDocument.defaultView?.requestAnimationFrame(() => {
    const rows = [...root.querySelectorAll<HTMLElement>('[data-filter-rule]')];
    const row = rows.find(el => el.dataset.filterRule === id);
    (row?.querySelector<HTMLElement>('select') ?? root.querySelector<HTMLElement>('[data-filter-add]'))?.focus();
  });
}
