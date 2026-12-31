import React, {useEffect, useRef, useState} from 'react';
import {codeBlockLabels, copyCode} from '../shared/code-block';

export interface BaftCodeBlockProps {code: string; language?: string; label?: string; locale?: string; lineNumbers?: boolean; copyable?: boolean}
export function BaftCodeBlock({code, language, label, locale, lineNumbers = true, copyable = true}: BaftCodeBlockProps) {
  const t = codeBlockLabels(locale), [wrap, setWrap] = useState(false);
  const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'failed'>('idle'), request = useRef(0);
  useEffect(() => {
    request.current++; setStatus('idle');
    return () => {request.current++;};
  }, [code, locale, copyable]);
  async function copy() {
    if (status === 'copying') return;
    const token = ++request.current; setStatus('copying');
    const success = await copyCode(code);
    if (token === request.current) setStatus(success ? 'copied' : 'failed');
  }
  return <section className="bf-code-block" aria-label={label || t.code}>
    <header className="bf-code-header"><span>{label || t.code}{language && <small>{language}</small>}</span>
      <div className="bf-code-actions"><button type="button" aria-pressed={wrap} onClick={() => setWrap(!wrap)}>{t.wrap}</button>
        {copyable && <button type="button" aria-disabled={status === 'copying' || undefined} aria-busy={status === 'copying' || undefined} onClick={copy}>{t.copy}</button>}</div>
    </header>
    <pre className="bf-code-content" dir="ltr" data-wrap={wrap || undefined} tabIndex={0}><code>{code.split('\n').map((line, i) =>
      <span className="bf-code-line" key={i}>{lineNumbers && <span className="bf-code-number" aria-hidden="true">{i + 1}</span>}
        <span className="bf-code-text">{line || '\u200b'}</span></span>)}</code></pre>
    <span className="bf-code-status" role="status" aria-atomic="true">{status === 'idle' ? '' : t[status]}</span>
    {status === 'failed' && <textarea className="bf-code-fallback" readOnly dir="ltr" rows={6} aria-label={t.source} value={code}/>}
  </section>;
}
