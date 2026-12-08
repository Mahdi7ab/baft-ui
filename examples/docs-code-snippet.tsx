import {useCallback, useEffect, useId, useState, type ReactNode} from 'react';
import {Button, Textarea} from '../react/primitives';
import {useDocsExampleEnglish} from './docs-example-language';
import {RefIcon} from './ref-icon';
import {DocsFrameworkSelect, useDocsFramework, type DocsFramework} from './docs-framework';

export interface DocsSnippet {
  framework: DocsFramework;
  code: string;
}

export type AnnounceCopyResult = (framework: DocsFramework, message: string) => void;

export function useDocsCopyAnnouncement() {
  const [announcement, setAnnouncement] = useState({attempt: 0, text: ''});
  const announce = useCallback<AnnounceCopyResult>((framework, message) => {
    // Replace the content even when consecutive copy attempts have the same result.
    setAnnouncement(previous => ({attempt: previous.attempt + 1, text: `${framework}: ${message}`}));
  }, []);
  const liveRegion = <p className="ref-docs-copy-announcement bf-visually-hidden" role="status" aria-atomic="true">
    <span key={announcement.attempt}>{announcement.text}</span>
  </p>;
  return {announce, liveRegion};
}

export function DocsExampleCode({snippets, onCopyResult, vueSource, showFrameworkSelect = true}: {
  snippets: readonly DocsSnippet[];
  onCopyResult: AnnounceCopyResult;
  vueSource?: ReactNode;
  showFrameworkSelect?: boolean;
}) {
  const english = useDocsExampleEnglish();
  const {framework} = useDocsFramework();
  const snippet = snippets.find(item => item.framework === framework);
  return <>
    {showFrameworkSelect && <DocsCodeFrameworkToolbar />}
    {snippet ? <DocsCodeSnippet key={snippet.framework} {...snippet} onCopyResult={onCopyResult} /> :
      framework === 'Vue' && vueSource ? vueSource :
        <p className="ref-docs-code-message" role="status">{english ? 'No code example is available for this framework.' : 'برای این فریم‌ورک نمونه‌کدی وجود ندارد.'}</p>}
  </>;
}

export function DocsCodeFrameworkToolbar({includesApi = false}: {includesApi?: boolean} = {}) {
  const english = useDocsExampleEnglish();
  return <div className="ref-docs-code-toolbar" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
    <DocsFrameworkSelect label={includesApi ? (english ? 'Code and API framework' : 'فریم‌ورک کد و API') : undefined} />
    <p>{english ? (includesApi ? 'Changes the code and API across component guides.' : 'Your choice applies to other code examples.') : includesApi ? 'کد و API با این انتخاب تغییر می‌کنند. انتخاب شما برای صفحات دیگر هم ذخیره می‌شود.' :
      'انتخاب شما برای بقیهٔ نمونه‌کدها هم ذخیره می‌شود.'}</p>
  </div>;
}

const messages = {
  idle: '',
  copying: 'در حال کپی…',
  copied: 'کد کپی شد.',
  failed: 'کپی خودکار انجام نشد. متن کد را در کادر زیر انتخاب و دستی کپی کنید.',
};

const englishMessages: Record<keyof typeof messages, string> = {
  idle: '', copying: 'Copying…', copied: 'Code copied.',
  failed: 'Automatic copy failed. Select and copy the code from the box below.',
};

export function DocsCodeSnippet({framework, code, onCopyResult}: DocsSnippet & {
  onCopyResult: AnnounceCopyResult;
}) {
  const english = useDocsExampleEnglish();
  const copyMessages = english ? englishMessages : messages;
  const statusId = useId();
  const [feedback, setFeedback] = useState<{code: string; status: keyof typeof messages}>({code, status: 'idle'});
  if (feedback.code !== code) setFeedback({...feedback, code, status: feedback.status === 'copying' ? 'copying' : 'idle'});

  useEffect(() => {
    if (feedback.code === code && (feedback.status === 'copied' || feedback.status === 'failed')) {
      onCopyResult(framework, copyMessages[feedback.status]);
    }
  }, [code, copyMessages, feedback, framework, onCopyResult]);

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

  return <div className="ref-docs-snippet" data-framework={framework} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
    <div className="ref-docs-snippet-header">
      <h3><bdi lang="en">{framework}</bdi></h3>
      <Button variant="secondary" size="lg" aria-label={english ? `Copy ${framework} code` : `کپی کد ${framework}`}
        aria-disabled={feedback.status === 'copying' || undefined} onClick={copy}><RefIcon name={feedback.status === 'copied' ? 'checkmark' : 'copy'} />{english ? 'Copy code' : 'کپی کد'}</Button>
    </div>
    <p id={statusId} className="ref-docs-copy-status">{copyMessages[feedback.status]}</p>
    {feedback.status === 'failed' ? <div className="ref-docs-copy-fallback">
      <Textarea readOnly value={code} rows={8} dir="ltr" lang="en" aria-label={english ? `${framework} source code` : `متن کد ${framework}`}
        aria-describedby={statusId} />
    </div> : <pre dir="ltr" lang="en"><code>{code}</code></pre>}
  </div>;
}
