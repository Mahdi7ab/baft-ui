import React, {useId, useRef, useState} from 'react';
import {addTags, tagLabels, type TagIssue} from '../shared/tag-input';
export interface BaftTagInputProps {
  label: string; value: readonly string[]; maxTags?: number; locale?: string;
  disabled?: boolean; onValueChange?: (value: string[]) => void;
}
export function BaftTagInput({label, value, maxTags = 20, locale = 'fa', disabled, onValueChange}: BaftTagInputProps) {
  const id = useId(), input = useRef<HTMLInputElement>(null), [draft, setDraft] = useState(''), [issue, setIssue] = useState<TagIssue>(null);
  const t = tagLabels(locale);
  function add() {
    if (disabled || !draft.trim()) return;
    const result = addTags(value, draft, maxTags);
    if (result.tags.length !== value.length) onValueChange?.(result.tags);
    setDraft(result.remainder); setIssue(result.issue); input.current?.focus();
  }
  function remove(index: number) {
    if (disabled) return;
    onValueChange?.(value.filter((_, i) => i !== index)); setIssue(null); input.current?.focus();
  }
  return <div className="bf-tag-input"><label htmlFor={id}>{label}</label>
    <div className="bf-tag-entry"><input ref={input} id={id} value={draft} disabled={disabled} aria-invalid={issue ? true : undefined}
      aria-describedby={`${id}-hint${issue ? ` ${id}-issue` : ''}`}
      onChange={e => { setDraft(e.target.value); setIssue(null); }} onKeyDown={e => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter' || e.key === ',' || e.key === '،') { e.preventDefault(); add(); }
        else if (e.key === 'Backspace' && !draft && value.length) { e.preventDefault(); remove(value.length - 1); }
      }}/><button type="button" disabled={disabled || !draft.trim()} onClick={add}>{t.add}</button></div>
    <span id={`${id}-hint`} className="bf-tag-hint">{t.hint}</span>
    <span id={`${id}-issue`} className="bf-tag-issue" role="status">{issue ? t[issue] : ''}</span>
    {value.length > 0 && <ul className="bf-tag-list">{value.map((tag, index) => <li key={`${tag}-${index}`}><bdi>{tag}</bdi>
      <button type="button" disabled={disabled} aria-label={`${t.remove} ${tag}`} onClick={() => remove(index)}>
        <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
      </button></li>)}</ul>}
  </div>;
}
