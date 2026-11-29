import {useRef, useState} from 'react';
import {Button} from '../react/primitives';

export interface DocsSnippet {
  framework: 'React' | 'Angular';
  code: string;
}

const messages = {
  idle: '',
  copying: 'در حال کپی…',
  copied: 'کد کپی شد.',
  failed: 'کپی خودکار انجام نشد. متن کد را انتخاب و دستی کپی کنید.',
};

export function DocsCodeSnippet({framework, code}: DocsSnippet) {
  const copying = useRef(false);
  const [status, setStatus] = useState<keyof typeof messages>('idle');

  async function copy() {
    if (copying.current) return;
    copying.current = true;
    setStatus('copying');
    try {
      const clipboard = navigator.clipboard;
      if (!clipboard?.writeText) {
        setStatus('failed');
        return;
      }
      await clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('failed');
    } finally {
      copying.current = false;
    }
  }

  return <div className="ref-docs-snippet" data-framework={framework}>
    <div className="ref-docs-snippet-header">
      <h3><bdi lang="en">{framework}</bdi></h3>
      <Button variant="secondary" size="lg" aria-label={`کپی کد ${framework}`}
        aria-disabled={status === 'copying' || undefined} onClick={copy}>کپی کد</Button>
    </div>
    <p className="ref-docs-copy-status" role="status" aria-atomic="true">{messages[status]}</p>
    <pre dir="ltr" lang="en"><code>{code}</code></pre>
  </div>;
}
