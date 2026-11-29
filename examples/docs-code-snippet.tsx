import {useState} from 'react';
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
  const [feedback, setFeedback] = useState<{code: string; status: keyof typeof messages}>({code, status: 'idle'});
  if (feedback.code !== code) setFeedback({...feedback, code, status: feedback.status === 'copying' ? 'copying' : 'idle'});

  async function copy() {
    if (feedback.status === 'copying') return;
    const attempt = {code, status: 'copying'} as const;
    setFeedback(attempt);
    let status: 'copied' | 'failed' = 'failed';
    try {
      const clipboard = navigator.clipboard;
      if (clipboard?.writeText) {
        await clipboard.writeText(code);
        status = 'copied';
      }
    } catch {
      // Leave the manual-copy fallback in the live region.
    }
    // A prop edit replaces the attempt; don't describe an outdated snippet as copied.
    setFeedback(current => ({...current, status: current === attempt ? status : 'idle'}));
  }

  return <div className="ref-docs-snippet" data-framework={framework}>
    <div className="ref-docs-snippet-header">
      <h3><bdi lang="en">{framework}</bdi></h3>
      <Button variant="secondary" size="lg" aria-label={`کپی کد ${framework}`}
        aria-disabled={feedback.status === 'copying' || undefined} onClick={copy}>کپی کد</Button>
    </div>
    <p className="ref-docs-copy-status" role="status" aria-atomic="true">{messages[feedback.status]}</p>
    <pre dir="ltr" lang="en"><code>{code}</code></pre>
  </div>;
}
