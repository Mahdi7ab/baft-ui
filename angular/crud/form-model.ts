import type {CrudFieldIssue} from '../../shared/crud-form-messages';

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
export function fieldIssue(f: CrudField, value: CrudValue): CrudFieldIssue | undefined {
  if (f.readonly) return;
  if (value == null || (typeof value === 'string' && !value.trim())) return f.required ? {kind: 'required'} : undefined;
  if (f.type === 'select' && !f.options?.some(o => o.value === value)) return {kind: 'invalidOption'};
  if (f.type === 'number' || f.type === 'price') {
    if (typeof value !== 'number' || !Number.isFinite(value)) return {kind: 'invalidNumber'};
    const min = f.type === 'price' ? Math.max(0, f.min ?? 0) : f.min;
    if (min != null && value < min) return {kind: 'minimum', limit: min};
    if (f.max != null && value > f.max) return {kind: 'maximum', limit: f.max};
  }
}
export interface FormPage {
  step: number | null;
  fields: CrudField[];
}

export function formPages(fields: readonly CrudField[], values: CrudValues, wizard: boolean): FormPage[] {
  const visible = visibleFields(fields, values);
  if (!wizard) return [{step: null, fields: visible}];
  const byStep = new Map<number, CrudField[]>();
  for (const field of visible) {
    const step = field.step ?? 1;
    const group = byStep.get(step);
    if (group) group.push(field);
    else byStep.set(step, [field]);
  }
  return byStep.size
    ? [...byStep].sort(([a], [b]) => a-b).map(([step, fields]) => ({step, fields}))
    : [{step: null, fields: []}];
}

export interface FormPosition {
  step: number | null;
  errors: boolean;
}

export function formPageIndex(pages: FormPage[], step: FormPosition['step']) {
  const current = pages.findIndex(page => Object.is(page.step, step));
  if (current >= 0) return current;
  if (step === null) return 0;
  // Prefer the next visible step in configured order, otherwise the last earlier step.
  const successor = pages.findIndex(page => page.step !== null && page.step > step);
  return successor >= 0 ? successor : pages.length - 1;
}

export function reconcileFormPosition(pages: FormPage[], position: FormPosition): FormPosition {
  const step = pages[formPageIndex(pages, position.step)].step;
  // Commit the fallback as the new active step, without carrying over the old page's errors.
  return Object.is(step, position.step) ? position : {step, errors: false};
}
/** Validate the current page on Next, all pages on Save (including earlier invalidated fields). */
export function advanceForm(pages: FormPage[], index: number, values: CrudValues) {
  const last = index === pages.length - 1;
  const invalid = pages.findIndex((page,i) => (last || i === index) && page.fields.some(f => fieldIssue(f, values[f.key])));
  return invalid >= 0 ? {index: invalid, errors: true, save: false} : {index: last ? index : index+1, errors: false, save: last};
}
