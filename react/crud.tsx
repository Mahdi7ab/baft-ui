import {crudFieldIssueMessage, resolveCrudFormMessages, type CrudFormMessages} from '../shared/crud-form-messages';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {focusErrorField} from '../shared/error-summary';
import { formatGroupedNumber, normalizeNumericInput, restoreNumericCaret } from '../shared/crud/numeric-format';

export interface NumericInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> {
  value: number | null;
  onValueChange: (value: number | null) => void;
}
function NumericInput({value, onValueChange, allowNegative, onBlur, className, ...props}: NumericInputProps & {allowNegative: boolean}) {
  const [edit, setEdit] = useState<ReturnType<typeof normalizeNumericInput> | null>(null);
  // Keep intermediate text such as "1." until blur, but honor external resets.
  if (edit && edit.value !== value) setEdit(null);
  return <input {...props} className={['bf-input', className].filter(Boolean).join(' ')} type="text" inputMode="decimal" value={edit?.value === value ? edit.display : formatGroupedNumber(value, {allowNegative})}
    onBlur={e => { setEdit(null); onBlur?.(e); }} onChange={e => {
      const el = e.currentTarget, raw = el.value, caret = el.selectionStart ?? raw.length;
      const next = normalizeNumericInput(raw, {allowNegative});
      el.value = next.display;
      restoreNumericCaret(el, raw, caret);
      setEdit(next);
      onValueChange(next.value);
    }} />;
}
export function GroupedNumberInput(props: NumericInputProps) { return <NumericInput {...props} allowNegative />; }
export function PriceInput(props: NumericInputProps) { return <NumericInput {...props} allowNegative={false} />; }

import { advanceForm, fieldIssue, formPageIndex, formPages, formValues, reconcileFormPosition, type FormPosition, type CrudField, type CrudValue, type CrudValues } from '../shared/crud/form-model';
export type { CrudField, CrudValue, CrudValues };
export interface CrudFormProps {
  fields: readonly CrudField[];
  values: CrudValues;
  onValuesChange: (values: CrudValues) => void;
  onSave: (values: CrudValues) => void;
  onCancel?: () => void;
  busy?: boolean;
  messages?: Partial<CrudFormMessages>;
}
function FormEditor({fields, values, onValuesChange, onSave, onCancel, busy, messages, wizard}: CrudFormProps & {wizard: boolean}) {
  const [position, move] = useState<FormPosition>({step: null, errors: false});
  const id = React.useId(), draft = formValues(fields, values), pages = formPages(fields, draft, wizard);
  const active = reconcileFormPosition(pages, position);
  // Store the fallback during render so a reappearing step cannot reclaim the selection.
  if (active !== position) move(active);
  const index = formPageIndex(pages, active.step), page = pages[index].fields;
  const copy = resolveCrudFormMessages(messages);
  const summary = useRef<HTMLElement>(null), progress = useRef<HTMLParagraphElement>(null);
  const focus = useRef<'summary' | 'progress' | null>(null);
  useLayoutEffect(() => {
    if (focus.current) {
      (focus.current === 'summary' ? summary.current : progress.current)?.focus();
      focus.current = null;
    }
  });
  const fieldId = (key: string) => `${id}-${encodeURIComponent(key)}`;
  const issues = active.errors ? page.flatMap(f => {
    const issue = fieldIssue(f, draft[f.key]);
    return issue ? [{id: fieldId(f.key), label: f.header ?? f.key, message: crudFieldIssueMessage(issue, copy)}] : [];
  }) : [];
  return <form className="baft-crud" noValidate onSubmit={e => {
    e.preventDefault(); if (busy) return;
    const next = advanceForm(pages, index, draft);
    focus.current = next.errors ? 'summary' : !next.save && next.index !== index ? 'progress' : null;
    move({step: pages[next.index].step, errors: next.errors}); if (next.save) onSave(draft);
  }}>
    {wizard && <p ref={progress} tabIndex={-1} aria-live="polite">{copy.stepProgress(index + 1, pages.length, page.find(f => f.stepTitle)?.stepTitle)}</p>}
    {!!issues.length && !busy && <section ref={summary} className="baft-crud-error-summary" aria-label={copy.errorSummaryHeading} tabIndex={-1}>
      <strong>{copy.errorSummaryHeading}</strong><ul>{issues.map(issue => <li key={issue.id}>
        <button type="button" onClick={e => focusErrorField(e.currentTarget, issue.id)}>{issue.label}{issue.message && ` (${issue.message})`}</button>
      </li>)}</ul>
    </section>}
    <fieldset disabled={busy} className="baft-crud-fields">
      {page.map(f => {
        const value = draft[f.key], issue = active.errors ? fieldIssue(f, value) : undefined;
        const change = (v: CrudValue) => onValuesChange({...draft, [f.key]: v});
        const fid = fieldId(f.key);
        const attrs = {id: fid, disabled: f.readonly, required: f.required, 'aria-invalid': !!issue, 'aria-describedby': issue || f.hint ? `${fid}-help` : undefined};
        const Numeric = f.type === 'price' ? PriceInput : GroupedNumberInput;
        return <div key={f.key} className={f.type === 'toggle' ? 'baft-crud-toggle' : undefined}><label htmlFor={fid}>{f.header ?? f.key}{f.required && ' *'}</label>
          {f.type === 'textarea' ? <textarea {...attrs} value={String(value ?? '')} onChange={e => change(e.target.value)} />
          : f.type === 'select' ? <select {...attrs} value={f.options?.findIndex(o => o.value === value) ?? -1} onChange={e => change(f.options?.[Number(e.target.value)]?.value ?? null)}><option value={-1}>{copy.choose}</option>{f.options?.map((o,i) => <option key={i} value={i}>{o.label}</option>)}</select>
          : f.type === 'toggle' ? <input {...attrs} type="checkbox" checked={value === true} onChange={e => change(e.target.checked)} />
          : f.type === 'number' || f.type === 'price' ? <Numeric {...attrs} value={typeof value === 'number' ? value : null} onValueChange={change} />
          : <input {...attrs} type={f.type === 'date' ? 'date' : 'text'} value={String(value ?? '')} onChange={e => change(e.target.value)} />}
          {(issue || f.hint) && <small id={`${fid}-help`} className={issue ? 'baft-crud-field-error' : undefined}>{issue ? crudFieldIssueMessage(issue, copy) : f.hint}</small>}</div>;
      })}
    </fieldset><footer>{onCancel && <button type="button" disabled={busy} onClick={onCancel}>{copy.cancel}</button>}
    {index > 0 && <button type="button" disabled={busy} onClick={() => { focus.current = 'progress'; move({step: pages[index-1].step, errors: false}); }}>{copy.back}</button>}
    <button type="submit" disabled={busy}>{index+1 === pages.length ? copy.save : copy.next}</button></footer>
  </form>;
}
export function CrudSimpleForm(props: CrudFormProps) { return <FormEditor {...props} wizard={false} />; }
export function CrudWizard(props: CrudFormProps) { return <FormEditor {...props} wizard />; }

import { cellText, crudTableMessages, cycleSort, tableRows, type CrudColumn, type CrudAction, type CrudSort, type CrudTableLocale } from '../shared/crud/table-model';
import {gridIcons} from '../grid/icons';
import {observeScrollOverflow} from '../shared/scroll';
export type { CrudColumn, CrudAction, CrudSort, CrudTableLocale };
export interface GenericCrudTableProps<T> {
  rows: readonly T[];
  columns: readonly CrudColumn<T>[];
  rowKey: (row: T) => string | number;
  title?: string;
  description?: string;
  locale?: CrudTableLocale;
  loading?: boolean;
  error?: string;
  actions?: readonly CrudAction<T>[];
  onAction?: (id: string, row: T) => void;
  onAdd?: () => void;
  toolbar?: React.ReactNode;
}
export function GenericCrudTable<T>({rows, columns, rowKey, title, description, locale = 'en', loading, error, actions = [], onAction, onAdd, toolbar}: GenericCrudTableProps<T>) {
  const [query, search] = useState(''), [sort, order] = useState<CrudSort | null>(null);
  const visible = columns.filter(c => c.showOnTable !== false), data = tableRows(rows, visible, query, sort);
  const messages = crudTableMessages[locale], scroll = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false), hasTable = !error && !loading && !!data.length;
  useEffect(() => {
    if (scroll.current) return observeScrollOverflow(scroll.current, setScrollable);
    setScrollable(false);
  }, [hasTable]);
  return <section className="baft-crud" aria-busy={!!loading}>
    {title && <h2>{title}</h2>}{description && <p>{description}</p>}
    <div className="baft-crud-tools"><label>{messages.search}<input type="search" value={query} onChange={e => search(e.target.value)} /></label>{toolbar}{onAdd && <button type="button" onClick={onAdd}>{messages.add}</button>}</div>
    {error ? <p role="alert">{error}</p> : loading ? <p role="status">{messages.loading}</p> : !data.length ? <p role="status">{query.trim() ? messages.noMatches : messages.noRecords}</p> : <>
    {scrollable && <p className="baft-crud-scroll-hint">{messages.scroll}</p>}
    <div ref={scroll} className="baft-crud-scroll" tabIndex={scrollable ? 0 : undefined} role={scrollable ? 'region' : undefined}
      aria-label={scrollable ? messages.region(title || messages.records) : undefined}>
    <table aria-label={title || messages.records}><thead><tr>{visible.map(c => <th key={c.key} scope="col" aria-sort={sort?.key === c.key ? sort.descending ? 'descending' : 'ascending' : undefined}>
      <button className="baft-crud-sort" type="button" aria-label={messages.sort(c.header ?? c.key)} onClick={() => order(cycleSort(sort,c.key))}>
        {c.header ?? c.key}<svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d={sort?.key === c.key ? sort.descending ? gridIcons.desc : gridIcons.asc : gridIcons.sort} stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button></th>)}
    {!!actions.length && <th scope="col">{messages.actions}</th>}</tr></thead><tbody>{data.map(row => <tr key={rowKey(row)}>{visible.map(c => <td key={c.key}>{cellText(row,c)}</td>)}
    {!!actions.length && <td><div className="baft-crud-actions">{actions.filter(a => !a.visible || a.visible(row)).map(a => <button key={a.id} type="button" disabled={!onAction || a.disabled?.(row)} onClick={() => onAction?.(a.id,row)}>{a.label}</button>)}</div></td>}</tr>)}</tbody></table></div></>}
  </section>;
}
