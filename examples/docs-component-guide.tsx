import {useContext, useId, useState, type ReactNode} from 'react';
import {BaftTabs} from '../react/presentation/tabs';
import {DocsExampleCode, useDocsCopyAnnouncement, type DocsSnippet} from './docs-code-snippet';
import {useDocsFramework, type DocsFramework} from './docs-framework';
import {englishGuides} from './docs-guide.en';
import {useDocsExampleEnglish} from './docs-example-language';
import {DocsAngularPreview} from './docs-angular-preview';
import {DocsVueCode, DocsVueComponentContext, DocsVuePreview} from './docs-vue-demo';

export type DocsApiRows = readonly {name: string; values: string; description: ReactNode; descriptionEn: ReactNode}[];
export type DocsFrameworkApi = Readonly<Record<DocsFramework, {
  component: string;
  selector?: string;
  members: DocsApiRows;
}>>;

interface ExampleVariant {
  controls?: ReactNode;
  preview: ReactNode;
  snippets: readonly DocsSnippet[];
}

interface ComponentGuideContent {
  usage: ReactNode;
  example: ExampleVariant & {
    english: ExampleVariant;
  };
  accessibility: ReactNode;
  /** Optional framework-specific instructions, e.g. calendar keyboard navigation. */
  accessibilityEn?: ReactNode;
}

export type ComponentGuide = ComponentGuideContent & (
  {api: DocsApiRows; frameworkApi?: never} | {api?: never; frameworkApi: DocsFrameworkApi}
);

export function DocsComponentGuide({guide}: {guide: ComponentGuide}) {
  const english = useDocsExampleEnglish();
  const example = english ? guide.example.english : guide.example;
  const lang = english ? 'en' : 'fa';
  const dir = english ? 'ltr' : 'rtl';
  const id = useId();
  const {framework} = useDocsFramework();
  const frameworkApi = guide.frameworkApi?.[framework];
  const component = useContext(DocsVueComponentContext);
  const copy = english && component ? englishGuides[component.id] : undefined;
  const exportName = frameworkApi?.component ?? (framework === 'Angular' ? component?.angularExport : component?.reactExport);
  const preview = framework === 'React' ? example.preview : component && (framework === 'Angular'
    ? <DocsAngularPreview key={component.id + lang} component={component} english={english} />
    : <div data-vue-component={component.id}><DocsVuePreview key={component.id + lang} component={component} /></div>);
  const apiRows = frameworkApi?.members ?? (framework === 'React' ? guide.api : undefined);
  const [view, setView] = useState(0);
  const [codeVisited, setCodeVisited] = useState(false);
  const {announce, liveRegion} = useDocsCopyAnnouncement();
  return <>
    <p className="ref-docs-usage">{copy?.usage ?? guide.usage}</p>

    <section aria-labelledby={`${id}-example`} lang={lang} dir={dir}>
      <h2 id={`${id}-example`}>{english ? 'Example and code' : 'نمونه و کد'}</h2>
      <p className="ref-lead">{english ? `Live preview powered by ${framework}.` : <>پیش‌نمایش زنده با <bdi lang="en">{framework}</bdi> اجرا می‌شود.</>}
        {!frameworkApi && exportName && <> {english ? 'Export: ' : 'نام خروجی: '}<code lang="en" dir="ltr">{exportName}</code></>}</p>
      <div className="ref-docs-example">
        {example.controls}
        <BaftTabs idPrefix={`${id}-view`} label={english ? 'Example view' : 'نمایش نمونه'} selectedIndex={view} onSelectedIndexChange={next => {
          setView(next);
          if (next === 1) setCodeVisited(true);
        }} tabs={[
          {label: english ? 'Preview' : 'پیش‌نمایش', content: framework === 'React' || view === 0 ? preview : null},
          // Defer hidden code (and the Vue loader) until first use, then keep copy state when switching tabs.
          {label: english ? 'Code' : 'کد', content: codeVisited && <DocsExampleCode snippets={example.snippets} onCopyResult={announce}
            vueSource={<DocsVueCode onCopyResult={announce} />} />},
        ]} />
        {/* A copy can settle after the user leaves the Code tab. */}
        {liveRegion}
      </div>
    </section>

    {apiRows && <section aria-labelledby={`${id}-api`}>
      <h2 id={`${id}-api`}>{!english && 'ویژگی‌های اصلی '}<bdi lang="en">{framework}</bdi>{english && ' API'}</h2>
      {frameworkApi && <p className="ref-docs-usage">
        <code dir="ltr" lang="en">{frameworkApi.component}</code>
        {frameworkApi.selector && <> — {english ? 'Selector: ' : 'انتخابگر: '}<code dir="ltr" lang="en">{frameworkApi.selector}</code></>}
      </p>}
      <dl className="ref-docs-api">
        {apiRows.map(({name, values, description, descriptionEn}) => <div key={name}>
          <dt><code dir="ltr" lang="en">{name}</code></dt>
          <dd>
            <code dir="ltr" lang="en" className="ref-docs-api-values">{values}</code>
            <p>{english ? descriptionEn : description}</p>
          </dd>
        </div>)}
      </dl>
    </section>}

    <section aria-labelledby={`${id}-accessibility`}>
      <h2 id={`${id}-accessibility`}>{english ? 'Accessibility' : 'دسترس‌پذیری'}</h2>
      <p className="ref-docs-usage">{copy ? guide.accessibilityEn ?? copy.accessibility : guide.accessibility}</p>
    </section>
  </>;
}
