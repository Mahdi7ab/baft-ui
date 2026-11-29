import {useEffect, useId, useState} from 'react';
import {Button, Textarea} from '../react/primitives';
import {RefIcon} from './ref-icon';

export interface DocsSnippet {
  framework: 'React' | 'Angular' | 'Vue';
  code: string;
}

const messages = {
  idle: '',
  copying: 'در حال کپی…',
  copied: 'کد کپی شد.',
  failed: 'کپی خودکار انجام نشد. متن کد را در کادر زیر انتخاب و دستی کپی کنید.',
};

export function DocsCodeSnippet({framework, code, onCopyResult}: DocsSnippet & {
  onCopyResult: (framework: DocsSnippet['framework'], message: string) => void;
}) {
  const statusId = useId();
  const [feedback, setFeedback] = useState<{code: string; status: keyof typeof messages}>({code, status: 'idle'});
  if (feedback.code !== code) setFeedback({...feedback, code, status: feedback.status === 'copying' ? 'copying' : 'idle'});

  useEffect(() => {
    if (feedback.code === code && (feedback.status === 'copied' || feedback.status === 'failed')) {
      onCopyResult(framework, messages[feedback.status]);
    }
  }, [code, feedback, framework, onCopyResult]);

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
        aria-disabled={feedback.status === 'copying' || undefined} onClick={copy}><RefIcon name={feedback.status === 'copied' ? 'checkmark' : 'copy'} />کپی کد</Button>
    </div>
    <p id={statusId} className="ref-docs-copy-status">{messages[feedback.status]}</p>
    {feedback.status === 'failed' ? <div className="ref-docs-copy-fallback">
      <Textarea readOnly value={code} rows={8} dir="ltr" lang="en" aria-label={`متن کد ${framework}`}
        aria-describedby={statusId} />
    </div> : <pre dir="ltr" lang="en"><code>{code}</code></pre>}
  </div>;
}
