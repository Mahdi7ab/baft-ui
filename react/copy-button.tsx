import React, {useEffect, useRef, useState} from 'react';
import {copyButtonLabels, copyText} from '../shared/clipboard';

export interface BaftCopyButtonProps {text: string; label?: string; locale?: string; disabled?: boolean}
export function BaftCopyButton({text, label, locale = 'fa', disabled = false}: BaftCopyButtonProps) {
  const labels = copyButtonLabels(locale), [status, setStatus] = useState(''), [pending, setPending] = useState(false);
  const request = useRef(0);
  useEffect(() => {
    request.current++; setPending(false); setStatus('');
    return () => {request.current++;};
  }, [text, locale]);
  async function copy() {
    if (disabled || pending) return;
    const token = ++request.current; setPending(true); setStatus('');
    const success = await copyText(text);
    if (token === request.current) {setPending(false); setStatus(success ? labels.copied : labels.failed);}
  }
  return <span className="bf-copy-control">
    <button className="bf-copy-button" type="button" disabled={disabled} aria-busy={pending || undefined} aria-disabled={pending || undefined} onClick={copy}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>
      {label || labels.copy}
    </button><span className="bf-copy-status" role="status">{status}</span>
  </span>;
}
