import React, {useEffect, useId, useRef, useState} from 'react';
import {copyText} from '../shared/clipboard';
import {copyFieldLabels, selectCopyField} from '../shared/copy-field';

export interface BaftCopyFieldProps {label: string; value: string; locale?: string; copyLabel?: string}

export function BaftCopyField({label, value, locale = 'fa', copyLabel}: BaftCopyFieldProps) {
  const id = useId(), input = useRef<HTMLInputElement>(null), request = useRef(0);
  const [status, setStatus] = useState(''), [pending, setPending] = useState(false), t = copyFieldLabels(locale);
  useEffect(() => {request.current++; setStatus(''); setPending(false); return () => {request.current++;};}, [value, locale]);
  async function copy() {
    if (pending) return;
    const token = ++request.current;
    const origin = input.current?.ownerDocument.activeElement ?? null;
    setPending(true); setStatus('');
    const success = await copyText(value);
    if (token !== request.current) return;
    const selected = !success && selectCopyField(input.current, origin);
    setPending(false); setStatus(success ? t.copied : selected ? t.selected : t.manual);
  }
  return <div className="bf-copy-field">
    <label htmlFor={id}>{label}</label>
    <div className="bf-copy-field__control"><input ref={input} id={id} value={value} readOnly dir="auto"/>
      <button type="button" aria-label={`${copyLabel || t.copy} · ${label}`} aria-busy={pending || undefined}
        aria-disabled={pending || undefined} onClick={copy}>{copyLabel || t.copy}</button>
    </div>
    <span className="bf-copy-field__status" role="status">{status}</span>
  </div>;
}
