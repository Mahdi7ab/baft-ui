import {useId, type ReactNode} from 'react';
import {BaftTabs} from '../react/presentation/tabs';
import {DocsCodeSnippet, type DocsSnippet} from './docs-code-snippet';

export interface ComponentGuide {
  usage: ReactNode;
  example: {controls?: ReactNode; preview: ReactNode; snippets: readonly DocsSnippet[]};
  api: readonly {name: string; values: string; description: ReactNode}[];
  accessibility: ReactNode;
}

export function DocsComponentGuide({guide}: {guide: ComponentGuide}) {
  const id = useId();
  return <>
    <p className="ref-docs-usage">{guide.usage}</p>

    <section aria-labelledby={`${id}-example`}>
      <h2 id={`${id}-example`}>نمونه و کد</h2>
      <p className="ref-lead">پیش‌نمایش زنده با <bdi lang="en">React</bdi> اجرا می‌شود.</p>
      <div className="ref-docs-example">
        {guide.example.controls}
        <BaftTabs idPrefix={`${id}-view`} label="نمایش نمونه" tabs={[
          {label: 'پیش‌نمایش', content: guide.example.preview},
          {label: 'کد', content: guide.example.snippets.map(snippet =>
            <DocsCodeSnippet key={snippet.framework} {...snippet} />)},
        ]} />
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
