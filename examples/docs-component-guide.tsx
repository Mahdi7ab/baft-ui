import {useId, useState, type ReactNode} from 'react';
import {BaftTabs} from '../react/presentation/tabs';
import {DocsExampleCode, useDocsCopyAnnouncement, type DocsSnippet} from './docs-code-snippet';
import {DocsVueCode} from './docs-vue-demo';

export interface ComponentGuide {
  usage: ReactNode;
  example: {
    controls?: ReactNode; preview: ReactNode; snippets: readonly DocsSnippet[];
    formatVueCode?: (code: string) => string;
  };
  api: readonly {name: string; values: string; description: ReactNode}[];
  accessibility: ReactNode;
}

export function DocsComponentGuide({guide}: {guide: ComponentGuide}) {
  const id = useId();
  const [view, setView] = useState(0);
  const [codeVisited, setCodeVisited] = useState(false);
  const {announce, liveRegion} = useDocsCopyAnnouncement();
  return <>
    <p className="ref-docs-usage">{guide.usage}</p>

    <section aria-labelledby={`${id}-example`}>
      <h2 id={`${id}-example`}>نمونه و کد</h2>
      <p className="ref-lead">پیش‌نمایش این کادر با <bdi lang="en">React</bdi> اجرا می‌شود. انتخاب فریم‌ورک در زبانهٔ «کد» برای همهٔ کامپوننت‌ها ذخیره می‌شود.</p>
      <div className="ref-docs-example">
        {guide.example.controls}
        <BaftTabs idPrefix={`${id}-view`} label="نمایش نمونه" selectedIndex={view} onSelectedIndexChange={next => {
          setView(next);
          if (next === 1) setCodeVisited(true);
        }} tabs={[
          {label: 'پیش‌نمایش', content: guide.example.preview},
          // Defer hidden code (and the Vue loader) until first use, then keep copy state when switching tabs.
          {label: 'کد', content: codeVisited && <DocsExampleCode snippets={guide.example.snippets} onCopyResult={announce}
            vueSource={<DocsVueCode onCopyResult={announce} formatCode={guide.example.formatVueCode} />} />},
        ]} />
        {/* A copy can settle after the user leaves the Code tab. */}
        {liveRegion}
      </div>
    </section>

    <section aria-labelledby={`${id}-api`}>
      <h2 id={`${id}-api`}>ویژگی‌های اصلی <bdi lang="en">React</bdi></h2>
      <dl className="ref-docs-api">
        {guide.api.map(({name, values, description}) => <div key={name}>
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
