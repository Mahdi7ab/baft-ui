import React, {useEffect, useId, useLayoutEffect, useRef, useState} from 'react';
import {flushSync} from 'react-dom';
import {addTags, focusAfterTagRemoval, observeTagInputDeparture, tagLabels, type TagIssue} from '../shared/tag-input';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
export interface BaftTagInputProps {
  label: string; value: readonly string[]; maxTags?: number; locale?: string;
  disabled?: boolean; commitOnBlur?: boolean; onValueChange?: (value: string[]) => void;
}
export function BaftTagInput({label, value, maxTags = 20, locale = 'fa', disabled, commitOnBlur = true, onValueChange}: BaftTagInputProps) {
  const id = useId(), root = useRef<HTMLDivElement>(null), input = useRef<HTMLInputElement>(null), [draft, setDraft] = useState(''), [issue, setIssue] = useState<TagIssue>(null);
  const leave = useRef<(beforeClick?: boolean) => void>(() => {});
  leave.current = beforeClick => {
    if (!commitOnBlur || disabled || !draft.trim()) return;
    // A native submit click can run before React batches the host's value update.
    if (beforeClick) flushSync(() => add(false)); else add(false);
  };
  useBrowserLayoutEffect(() => observeTagInputDeparture(root.current!, click => leave.current(click)), []);
  const t = tagLabels(locale, commitOnBlur);
  function add(focus = true) {
    if (disabled || !draft.trim()) return;
    const result = addTags(value, draft, maxTags);
    if (result.tags.length !== value.length) onValueChange?.(result.tags);
    setDraft(result.remainder); setIssue(result.issue); if (focus) input.current?.focus();
  }
  function remove(index: number, button?: HTMLButtonElement) {
    if (disabled) return;
    if (button) focusAfterTagRemoval(button, index);
    onValueChange?.(value.filter((_, i) => i !== index)); setIssue(null); if (!button) input.current?.focus();
  }
  return <div ref={root} className="bf-tag-input"><label htmlFor={id}>{label}</label>
    <div className="bf-tag-entry"><input ref={input} id={id} value={draft} disabled={disabled} aria-invalid={issue ? true : undefined}
      aria-describedby={`${id}-hint${issue ? ` ${id}-issue` : ''}`}
      onChange={e => { setDraft(e.target.value); setIssue(null); }} onKeyDown={e => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if ((e.key === 'Enter' && draft.trim()) || e.key === ',' || e.key === '،') { e.preventDefault(); add(); }
        else if (e.key === 'Backspace' && !draft && value.length) { e.preventDefault(); remove(value.length - 1); }
      }}/><button type="button" disabled={disabled || !draft.trim()} onClick={() => add()}>{t.add}</button></div>
    <span id={`${id}-hint`} className="bf-tag-hint">{t.hint}</span>
    <span id={`${id}-issue`} className="bf-tag-issue" role="status">{issue ? t[issue] : ''}</span>
    {value.length > 0 && <ul className="bf-tag-list">{value.map((tag, index) => <li key={`${tag}-${index}`}><bdi>{tag}</bdi>
      <button type="button" data-tag-remove="" disabled={disabled} aria-label={`${t.remove} ${tag}`} onClick={event => remove(index, event.currentTarget)}>
        <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"/></svg>
      </button></li>)}</ul>}
  </div>;
}
