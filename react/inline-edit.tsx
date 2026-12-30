import React, {useEffect, useId, useLayoutEffect, useRef} from 'react';
import {connectInlineEdit, inlineEditLabels, type BaftInlineSave} from '../shared/fields/inline-edit';
export type {BaftInlineSave} from '../shared/fields/inline-edit';

export interface BaftInlineEditProps {
  label: string; value: string; onSave: BaftInlineSave; required?: boolean; disabled?: boolean;
  maxLength?: number; locale?: string; errorMessage?: string;
}
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function BaftInlineEdit({label, value, onSave, required, disabled, maxLength, locale = 'fa', errorMessage}: BaftInlineEditProps) {
  const id = useId(), root = useRef<HTMLDivElement>(null), latest = useRef({value, save: onSave, required, disabled, locale, errorMessage});
  latest.current = {value, save: onSave, required, disabled, locale, errorMessage};
  useBrowserLayoutEffect(() => connectInlineEdit(root.current!, () => latest.current), []);
  const t = inlineEditLabels(label, locale);
  return <div ref={root} className="bf-inline-edit" lang={locale}>
    <strong>{label}</strong>
    <div className="bf-inline-edit__display" data-inline-display><bdi className="bf-inline-edit__value">{value || t.empty}</bdi>
      <button type="button" data-inline-trigger disabled={disabled} aria-label={t.editName}>{t.edit}</button>
    </div>
    <div className="bf-inline-edit__editor" data-inline-editor hidden>
      <label className="bf-inline-edit__input-label" htmlFor={id}>{label}</label>
      <input id={id} data-inline-input dir="auto" maxLength={maxLength} aria-required={required || undefined}/>
      <p id={id + '-error'} className="bf-inline-edit__error" data-inline-error role="alert" hidden/>
      <div className="bf-inline-edit__actions"><button type="button" data-inline-save>{t.save}</button>
        <button type="button" data-inline-cancel>{t.cancel}</button></div>
      <span className="bf-inline-edit__status" data-inline-status role="status"/>
    </div>
  </div>;
}
