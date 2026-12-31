import React, {useId, useRef} from 'react';
import {controlLocale} from '../shared/control-locale';
import {addFilterRule, filterBuilderModel, focusFilterRule, updateFilterRule, type BaftFilterExpression,
  type BaftFilterField, type BaftFilterOperator} from '../shared/filter-builder';
export type {BaftFilterExpression, BaftFilterField, BaftFilterRule, BaftFilterOperator, BaftFilterFieldType} from '../shared/filter-builder';

export interface BaftFilterBuilderProps {
  label: string; fields: readonly BaftFilterField[]; value: BaftFilterExpression; locale?: string; dir?: 'rtl' | 'ltr';
  onChange: (value: BaftFilterExpression) => void; onApply?: (value: BaftFilterExpression) => void;
}
export function BaftFilterBuilder({label, fields, value, locale = 'fa', dir, onChange, onApply}: BaftFilterBuilderProps) {
  const id = useId(), root = useRef<HTMLElement>(null), m = filterBuilderModel(fields, value, locale);
  const change = (id: string, patch: Parameters<typeof updateFilterRule>[3]) => onChange(updateFilterRule(value, fields, id, patch));
  const add = () => {if (!fields[0]) return; const next = addFilterRule(value, fields[0]);
    focusFilterRule(root.current, next.rules.at(-1)?.id); onChange(next);};
  const remove = (id: string) => {const index = value.rules.findIndex(r => r.id === id), rules = value.rules.filter(r => r.id !== id);
    focusFilterRule(root.current, (rules[index] ?? rules[index - 1])?.id); onChange({...value, rules});};
  const {format} = controlLocale(locale);
  const number = (n: number) => format.format(n);
  return <section ref={root} className="bf-filter-builder" lang={locale} dir={dir} aria-label={label}>
    <strong className="bf-filter-builder__title">{label}</strong>
    {m.error !== null ? <p role="status">{m.error}</p> : <>
      <label className="bf-filter-builder__match">{m.text.match}<select value={value.match}
        onChange={event => onChange({...value, match: event.target.value as 'all' | 'any'})}>
        <option value="all">{m.text.all}</option><option value="any">{m.text.any}</option></select></label>
      {!m.rules.length && <p>{m.text.empty}</p>}
      {m.rules.map(({rule, field, operators, needsValue, valid}, index) => <fieldset key={rule.id} data-filter-rule={rule.id}>
        <legend>{m.text.condition} {number(index + 1)}</legend>
        <div className="bf-filter-builder__row">
          <label>{m.text.field}<select value={rule.field} onChange={e => change(rule.id, {field: e.target.value})}>
            {fields.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}</select></label>
          <label>{m.text.operator}<select value={rule.operator} onChange={e => change(rule.id, {operator: e.target.value as BaftFilterOperator})}>
            {operators.map(op => <option key={op} value={op}>{m.text.operators[op]}</option>)}</select></label>
          {needsValue && <label>{m.text.value}{field.type === 'choice' ? <select value={rule.value} aria-invalid={!valid}
            aria-describedby={!valid ? id + '-error-' + index : undefined}
            onChange={e => change(rule.id, {value: e.target.value})}><option value="">{m.text.choose}</option>
            {field.options!.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select> :
            <input type={field.type === 'number' ? 'text' : field.type} inputMode={field.type === 'number' ? 'decimal' : undefined} value={rule.value}
              aria-invalid={!valid} aria-describedby={!valid ? id + '-error-' + index : undefined} onChange={e => change(rule.id, {value: e.target.value})}/>}</label>}
          <button type="button" className="bf-filter-builder__remove" onClick={() => remove(rule.id)}
            aria-label={m.text.remove + ' ' + number(index + 1)}>{m.text.remove}</button>
        </div>
        {!valid && <small id={id + '-error-' + index} className="bf-filter-builder__error">{m.text.required}</small>}
      </fieldset>)}
      <footer><button type="button" data-filter-add onClick={add}>{m.text.add}</button>
        <button type="button" disabled={!value.rules.length} onClick={() => {focusFilterRule(root.current); onChange({...value, rules: []});}}>{m.text.clear}</button>
        <button type="button" className="bf-filter-builder__apply" disabled={!m.valid} onClick={() => onApply?.(value)}>{m.text.apply}</button></footer>
    </>}
  </section>;
}
