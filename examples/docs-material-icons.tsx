import {useCallback, useEffect, useRef, useState} from 'react';
import {Button, FormField, Input} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftBreadcrumb} from '../react/presentation/navigation';
import licenseHref from '../styles/fonts/material-icons/LICENSE.txt?url&no-inline';
import '../styles/material-icons.css';
import {DocsCodeSnippet, type DocsSnippet} from './docs-code-snippet';
import {iconNames, searchIconNames} from './material-icon-catalog';
import {pageHref, pages} from './routes';
import './docs-material-icons.css';

const pageSize = 24;
const number = new Intl.NumberFormat('fa');
const docsCrumb = {label: pages.docs, link: pageHref('docs')};

export default function DocsMaterialIcons() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState('search');
  const [feedback, setFeedback] = useState<{message: string; fallback?: string}>({message: ''});
  const [codeAnnouncement, setCodeAnnouncement] = useState({attempt: 0, text: ''});
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLParagraphElement>(null);
  const usage = useRef<HTMLHeadingElement>(null);
  const fallback = useRef<HTMLInputElement>(null);
  const attempt = useRef(0);
  const announceCopyResult = useCallback((framework: DocsSnippet['framework'], message: string) => {
    setCodeAnnouncement(previous => ({attempt: previous.attempt + 1, text: `${framework}: ${message}`}));
  }, []);
  const matches = searchIconNames(query);
  const current = matches.slice(page * pageSize, (page + 1) * pageSize);
  const pageCount = Math.ceil(matches.length / pageSize);

  useEffect(() => {
    if (feedback.fallback) {
      fallback.current?.focus();
      fallback.current?.select();
    }
  }, [feedback]);

  function filter(value: string) {
    attempt.current++;
    setQuery(value);
    setPage(0);
    setFeedback({message: ''});
  }

  function paginate(next: number) {
    if (next < 0 || next >= pageCount) return;
    attempt.current++;
    setPage(next);
    setFeedback({message: ''});
    results.current?.focus();
  }

  async function copyName(name: string) {
    const id = ++attempt.current;
    setSelected(name);
    setFeedback({message: ''});
    try {
      await navigator.clipboard.writeText(name);
      if (attempt.current === id) setFeedback({message: 'نام آیکن کپی شد.'});
    } catch {
      if (attempt.current === id) setFeedback({message: 'نام آیکن را دستی کپی کنید.', fallback: name});
    }
  }

  const reactCode = `<span className="material-icons" aria-hidden="true">${selected}</span>`;
  const vueCode = `<!-- در فایل Vue -->\n<template>\n  <span class="material-icons" aria-hidden="true">${selected}</span>\n</template>`;
  const angularCode = `<mat-icon aria-hidden="true">${selected}</mat-icon>`;

  return <div className="ref-docs ref-icon-docs">
    <BaftBreadcrumb items={[docsCrumb, {label: pages['docs/icons']}]} />
    <p className="ref-lead">
      {number.format(iconNames.length)} آیکن از مجموعهٔ کلاسیک <bdi lang="en">Material Icons</bdi>. روی هر آیکن بزنید تا نامش کپی شود و نمونه‌کد با همان نام به‌روز شود.
    </p>

    <section aria-labelledby="material-icon-library">
      <h2 id="material-icon-library">مرور آیکن‌ها</h2>
      <div className="ref-docs-search" role="search" aria-label="آیکن‌های متریال">
        <FormField label="جست‌وجو با نام انگلیسی">
          {attrs => <div className="ref-docs-search-controls">
            <Input {...attrs} ref={search} name="material-icon-search" type="search" controlSize="lg"
              autoComplete="off" spellCheck={false} dir="ltr" value={query} placeholder="e.g. arrow_back"
              onChange={event => filter(event.currentTarget.value)} />
            {query && <Button variant="secondary" size="lg" onClick={() => {filter(''); search.current?.focus();}}>
              <RefIcon name="close" />پاک کردن جست‌وجو
            </Button>}
          </div>}
        </FormField>
      </div>

      <div className="ref-icon-toolbar">
        <p ref={results} tabIndex={-1} role="status" aria-atomic="true" className="ref-lead ref-icon-results">
          {matches.length ? `${number.format(matches.length)} آیکن · صفحهٔ ${number.format(page + 1)} از ${number.format(pageCount)}` : 'آیکنی با این نام پیدا نشد.'}
        </p>
        <Button variant="ghost" size="lg" onClick={() => usage.current?.focus()}>
          <RefIcon name="code" />رفتن به نمونه‌کد
        </Button>
      </div>
      {current.length > 0 && <ul className="ref-icon-grid">
        {current.map(name => <li key={name}>
          <button type="button" className="ref-icon-tile" data-icon-name={name}
            aria-label={`کپی نام ${name}`} onClick={() => void copyName(name)}>
            <span className="material-icons" aria-hidden="true">{name}</span>
            <bdi lang="en" dir="ltr">{name}</bdi>
          </button>
        </li>)}
      </ul>}
      {current.length === 0 && <p className="ref-icon-empty">نام دیگری مثل <code dir="ltr">settings</code> را امتحان کنید.</p>}
      <p role="status" aria-atomic="true" className="ref-icon-copy-status">{feedback.message}</p>
      {feedback.fallback && <FormField label="نام آیکن برای کپی دستی">
        {attrs => <Input {...attrs} ref={fallback} dir="ltr" value={feedback.fallback} readOnly />}
      </FormField>}
      {pageCount > 1 && <nav className="ref-icon-pagination" aria-label="صفحه‌بندی آیکن‌ها">
        <Button variant="secondary" size="lg" disabled={page === 0} onClick={() => paginate(page - 1)}><RefIcon name="previous" directional />صفحهٔ قبل</Button>
        <Button variant="secondary" size="lg" disabled={page + 1 === pageCount} onClick={() => paginate(page + 1)}><RefIcon name="next" directional />صفحهٔ بعد</Button>
      </nav>}
    </section>

    <section aria-labelledby="material-icon-usage">
      <h2 id="material-icon-usage" ref={usage} tabIndex={-1}>استفاده در <bdi lang="en">React</bdi>، <bdi lang="en">Angular</bdi> و <bdi lang="en">Vue</bdi></h2>
      <p className="ref-lead">فایل <code dir="ltr">styles/material-icons.css</code> را بارگذاری کنید. فونت از فایل‌های خود پروژه خوانده می‌شود و نیازی به سرویس خارجی ندارد.</p>
      <pre className="ref-icon-import" dir="ltr" lang="en"><code>{"@import '../baft-ui/styles/material-icons.css';"}</code></pre>
      <p className="ref-lead">در <bdi lang="en">Angular</bdi>، <code dir="ltr">MatIconModule</code> را از <code dir="ltr">@angular/material/icon</code> وارد کنید و در آرایهٔ <code dir="ltr">imports</code> بگذارید.</p>
      <div className="ref-docs-example ref-icon-snippets">
        <DocsCodeSnippet framework="React" code={reactCode} onCopyResult={announceCopyResult} />
        <DocsCodeSnippet framework="Angular" code={angularCode} onCopyResult={announceCopyResult} />
        <DocsCodeSnippet framework="Vue" code={vueCode} onCopyResult={announceCopyResult} />
      </div>
      <p className="ref-docs-copy-announcement" role="status" aria-atomic="true">
        <span key={codeAnnouncement.attempt}>{codeAnnouncement.text}</span>
      </p>
      <p className="ref-docs-usage">آیکن تزئینی را از صفحه‌خوان پنهان کنید. اگر دکمه فقط آیکن دارد، روی خود دکمه با <code dir="ltr">aria-label</code> نام عمل را بنویسید.</p>
      <p className="ref-docs-footer"><a className="ref-icon-label" href={licenseHref} download="Material-Icons-LICENSE.txt"><RefIcon name="download" />مجوز Material Icons (Apache 2.0)</a></p>
    </section>
  </div>;
}
