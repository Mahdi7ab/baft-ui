import {lazy, Suspense, useRef, useState, type ComponentType, type MouseEventHandler, type ReactNode} from 'react';
import {Button, FormField, Input} from '../react/primitives';
import {BaftBreadcrumb} from '../react/presentation/navigation';
import {
  catalogSections, componentCategories, componentCount, componentsInCategory, formatCatalogCount,
  type CatalogComponent, type ComponentCategory,
} from './component-catalog';
import {searchDocs} from './docs-search-index';
import {categoryHref, componentHref, pageHref, pages} from './routes';

const docsCrumb = {label: pages.docs, link: pageHref('docs')};
const categoryCrumb = (category: ComponentCategory) => ({label: componentCategories[category], link: categoryHref(category)});

// Guides use the framework public entry points; load them only when their component page opens.
const guides: Partial<Record<CatalogComponent['id'], ComponentType>> = {
  button: lazy(() => import('./docs-button').then(({ButtonGuide}) => ({default: ButtonGuide}))),
  'text-editor': lazy(() => import('./docs-text-editor')),
};
const FormGuide = lazy(() => import('./docs-forms'));
const PickerGuide = lazy(() => import('./docs-editing'));
const DataGuide = lazy(() => import('./docs-data'));
const NavigationGuide = lazy(() => import('./docs-navigation'));
const DisplayGuide = lazy(() => import('./docs-display'));
const FeedbackGuide = lazy(() => import('./docs-feedback'));

function ComponentLinks({components, onLinkClick}: {
  components: readonly CatalogComponent[]; onLinkClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return <ul className="ref-docs-directory">
    {components.map(component => <li key={component.id}>
      <a href={componentHref(component.id)} onClick={onLinkClick}>
        <strong>{component.nameFa}</strong><bdi lang="en" dir="ltr">{component.nameEn}</bdi>
      </a>
    </li>)}
  </ul>;
}

function DocsSearch({children}: {children: ReactNode}) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;
  const results = searching ? searchDocs(query) : [];
  function clear() {
    setQuery('');
    input.current?.focus();
  }
  const openResult: MouseEventHandler<HTMLAnchorElement> = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Clicking the current component link does not dispatch hashchange.
    if (event.currentTarget.hash === window.location.hash) {
      event.preventDefault();
      clear();
    }
  };
  return <>
    <div className="ref-docs-search" role="search" aria-label="مستندات بافت">
      <FormField label="جست‌وجوی کامپوننت‌ها">
        {attrs => <div className="ref-docs-search-controls">
          <Input {...attrs} ref={input} name="docs-search" type="search" controlSize="lg" autoComplete="off"
            dir={query ? 'auto' : 'rtl'} placeholder="مثلاً گرید یا Data Grid" value={query}
            onChange={event => setQuery(event.target.value)} />
          {query && <Button size="lg" variant="secondary" onClick={clear}>پاک کردن جست‌وجو</Button>}
        </div>}
      </FormField>
    </div>
    <div className="ref-docs-search-results">
      {searching && <h2>نتایج جست‌وجو</h2>}
      <p role="status" aria-atomic="true" className="ref-lead">{searching && (results.length ?
        `${formatCatalogCount(results.length)} پیدا شد.` : 'کامپوننتی پیدا نشد.')}</p>
      {searching && (results.length ? <ComponentLinks components={results} onLinkClick={openResult} /> :
        <p>نام دیگری را امتحان کنید یا جست‌وجو را پاک کنید.</p>)}
    </div>
    {!searching && children}
  </>;
}

export function DocsIndex() {
  return <div className="ref-docs">
    <p className="ref-lead">{formatCatalogCount(componentCount)} در کاتالوگ بافت. یک نام جست‌وجو کنید یا فهرست یک دسته را باز کنید.</p>
    <DocsSearch>
      <section aria-labelledby="docs-categories-title">
        <h2 id="docs-categories-title">دسته‌های کامپوننت‌ها</h2>
        <ul className="ref-docs-directory">
          {catalogSections.map(({id, label, components}) => <li key={id}>
            <a href={categoryHref(id)}><strong>{label}</strong><span>{formatCatalogCount(components.length)}</span></a>
          </li>)}
        </ul>
      </section>
      <div className="ref-docs-footer ref-docs-resources">
        <a href={pageHref('gallery')}>دیدن نمونه‌های زنده در گالری</a>
        <a href={pageHref('docs/icons')}>مرور و جست‌وجوی آیکن‌ها</a>
      </div>
    </DocsSearch>
  </div>;
}

export function DocsCategory({category}: {category: ComponentCategory}) {
  const components = componentsInCategory(category);
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(category)]} />
    <DocsSearch key={category}>
      <section aria-labelledby="docs-components-title">
        <h2 id="docs-components-title">کامپوننت‌های این دسته</h2>
        <p className="ref-lead">{formatCatalogCount(components.length)}</p>
        <ComponentLinks components={components} />
      </section>
    </DocsSearch>
  </div>;
}

export function DocsComponent({component}: {component: CatalogComponent}) {
  const Guide = guides[component.id];
  const guide = Guide ? <Guide /> : component.category === 'forms' && component.id !== 'button' ?
    <FormGuide id={component.id} /> : component.category === 'editing' && component.id !== 'text-editor' ?
      <PickerGuide id={component.id} /> : component.category === 'data' ? <DataGuide id={component.id} /> :
        component.category === 'navigation' ? <NavigationGuide id={component.id} /> :
          component.category === 'display' ? <DisplayGuide id={component.id} /> :
            component.category === 'feedback' ? <FeedbackGuide id={component.id} /> : null;
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(component.category), {label: component.nameFa}]} />
    <DocsSearch key={component.id}>
      <p className="ref-lead ref-docs-component-name"><bdi lang="en" dir="ltr">{component.nameEn}</bdi></p>
      {guide ? <Suspense fallback={<p role="status">در حال بارگیری راهنما…</p>}>
        {guide}
      </Suspense> :
        <p>راهنمای این کامپوننت در حال آماده‌سازی است. <a href={pageHref('gallery')}>نمونه‌ها را در گالری ببینید.</a></p>}
    </DocsSearch>
  </div>;
}
