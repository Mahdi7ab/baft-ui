import {useId, useState, type ReactNode} from 'react';
import {BaftTabs} from '../react/presentation/tabs';
import {DocsCodeFrameworkToolbar, DocsExampleCode, useDocsCopyAnnouncement, type DocsSnippet} from './docs-code-snippet';
import {useDocsFramework, type DocsFramework} from './docs-framework';
import {DocsVueCode} from './docs-vue-demo';

export type DocsApiRows = readonly {name: string; values: string; description: ReactNode}[];
export type DocsFrameworkApi = Readonly<Record<DocsFramework, {
  component: string;
  selector?: string;
  members: DocsApiRows;
}>>;

interface ComponentGuideContent {
  usage: ReactNode;
  example: {
    controls?: ReactNode; preview: ReactNode; snippets: readonly DocsSnippet[];
    formatVueCode?: (code: string) => string;
  };
  accessibility: ReactNode;
}

export type ComponentGuide = ComponentGuideContent & (
  {api: DocsApiRows; frameworkApi?: never} | {api?: never; frameworkApi: DocsFrameworkApi}
);

export function DocsComponentGuide({guide}: {guide: ComponentGuide}) {
  const id = useId();
  const {framework} = useDocsFramework();
  const frameworkApi = guide.frameworkApi?.[framework];
  const apiFramework = frameworkApi ? framework : 'React';
  const apiRows = guide.frameworkApi ? guide.frameworkApi[framework].members : guide.api;
  const [view, setView] = useState(0);
  const [codeVisited, setCodeVisited] = useState(false);
  const {announce, liveRegion} = useDocsCopyAnnouncement();
  return <>
    <p className="ref-docs-usage">{guide.usage}</p>

    <section aria-labelledby={`${id}-example`}>
      <h2 id={`${id}-example`}>نمونه و کد</h2>
      <p className="ref-lead">پیش‌نمایش زنده با <bdi lang="en">React</bdi> اجرا می‌شود.</p>
      <div className="ref-docs-example">
        {frameworkApi && <DocsCodeFrameworkToolbar includesApi />}
        {guide.example.controls}
        <BaftTabs idPrefix={`${id}-view`} label="نمایش نمونه" selectedIndex={view} onSelectedIndexChange={next => {
          setView(next);
          if (next === 1) setCodeVisited(true);
        }} tabs={[
          {label: 'پیش‌نمایش', content: guide.example.preview},
          // Defer hidden code (and the Vue loader) until first use, then keep copy state when switching tabs.
          {label: 'کد', content: codeVisited && <DocsExampleCode snippets={guide.example.snippets} onCopyResult={announce}
            showFrameworkSelect={!frameworkApi}
            vueSource={<DocsVueCode onCopyResult={announce} formatCode={guide.example.formatVueCode} />} />},
        ]} />
        {/* A copy can settle after the user leaves the Code tab. */}
        {liveRegion}
      </div>
    </section>

    <section aria-labelledby={`${id}-api`}>
      <h2 id={`${id}-api`}>ویژگی‌های اصلی <bdi lang="en">{apiFramework}</bdi></h2>
      {frameworkApi && <p className="ref-docs-usage">
        <code dir="ltr" lang="en">{frameworkApi.component}</code>
        {frameworkApi.selector && <> — انتخابگر: <code dir="ltr" lang="en">{frameworkApi.selector}</code></>}
      </p>}
      <dl className="ref-docs-api">
        {apiRows.map(({name, values, description}) => <div key={name}>
          <dt><code dir="ltr" lang="en">{name}</code></dt>
          <dd>
            <code dir="ltr" lang="en" className="ref-docs-api-values">{values}</code>
            <p>{description}</p>
          </dd>
        </div>)}
      </dl>
    </section>

    <section aria-labelledby={`${id}-accessibility`}>
      <h2 id={`${id}-accessibility`}>دسترس‌پذیری</h2>
      <p className="ref-docs-usage">{guide.accessibility}</p>
    </section>
  </>;
}
