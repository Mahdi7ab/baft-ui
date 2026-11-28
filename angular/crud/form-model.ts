export type CrudValue = string | number | boolean | null;
export type CrudValues = Record<string, CrudValue>;
export interface CrudField {
  key: string;
  header?: string;
  type?: 'text' | 'textarea' | 'date' | 'number' | 'price' | 'select' | 'toggle' | 'hidden';
  required?: boolean;
  readonly?: boolean;
  showOnForm?: boolean;
  hint?: string;
  defaultValue?: CrudValue;
  options?: readonly {label: string; value: string | number}[];
  dependsOn?: string;
  dependsValue?: CrudValue;
  step?: number;
  stepTitle?: string;
  min?: number;
  max?: number;
}
export function formValues(fields: readonly CrudField[], values: CrudValues): CrudValues {
  const defaults = fields.filter(f => f.showOnForm !== false).map(f => [f.key, f.defaultValue ?? (f.type === 'toggle' ? false : null)]);
  return {...Object.fromEntries(defaults), ...values};
}
export function visibleFields(fields: readonly CrudField[], values: CrudValues) {
  return fields.filter(f => f.type !== 'hidden' && f.showOnForm !== false && (!f.dependsOn || values[f.dependsOn] === f.dependsValue));
}
export function fieldIssue(f: CrudField, value: CrudValue) {
  if (f.readonly) return '';
  if (value == null || (typeof value === 'string' && !value.trim())) return f.required ? 'Required' : '';
  if (f.type === 'select' && !f.options?.some(o => o.value === value)) return 'Choose an available option';
  if (f.type === 'number' || f.type === 'price') {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 'Enter a number';
    const min = f.type === 'price' ? Math.max(0, f.min ?? 0) : f.min;
    if (min != null && value < min) return `Minimum: ${min}`;
    if (f.max != null && value > f.max) return `Maximum: ${f.max}`;
  }
  return '';
}
export function formPages(fields: readonly CrudField[], values: CrudValues, wizard: boolean) {
  const visible = visibleFields(fields, values);
  if (!wizard) return [visible];
  const steps = [...new Set(visible.map(f => f.step ?? 1))].sort((a,b) => a-b);
  return steps.length ? steps.map(step => visible.filter(f => (f.step ?? 1) === step)) : [[]];
}
/** Validate the current page on Next, all pages on Save (including earlier invalidated fields). */
export function advanceForm(pages: CrudField[][], index: number, values: CrudValues) {
  const last = index === pages.length - 1;
  const invalid = pages.findIndex((page,i) => (last || i === index) && page.some(f => fieldIssue(f, values[f.key])));
  return invalid >= 0 ? {index: invalid, errors: true, save: false} : {index: last ? index : index+1, errors: false, save: last};
}
