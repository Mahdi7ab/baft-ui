import {lazy, Suspense, useId, useRef, useState, type ComponentType, type MouseEventHandler, type ReactNode} from 'react';
import {Button, Input} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftBreadcrumb} from '../react/presentation/navigation';
import {
  catalogSections, componentCategories, componentCount, componentsInCategory, formatCatalogCount,
  type CatalogComponent, type ComponentCategory,
} from './component-catalog';
import {DocsVueComponentContext, DocsVueDemo} from './docs-vue-demo';
import {searchDocs} from './docs-search-index';
import {categoryHref, categoryIcons, componentHref, iconForComponent, pageHref, pages} from './routes';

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
        <strong className="ref-icon-label"><RefIcon path={iconForComponent(component)} />{component.nameFa}</strong><bdi lang="en" dir="ltr">{component.nameEn}</bdi>
      </a>
    </li>)}
  </ul>;
}

export function useDocsSearch(route: string) {
  const input = useRef<HTMLInputElement>(null);
  const resultsRegion = useRef<HTMLDivElement>(null);
  const resultsId = useId();
  const [state, setState] = useState({route, query: ''});
  // Reset before rendering a different route, including browser back/forward.
  if (state.route !== route) setState({route, query: ''});
  const query = state.route === route ? state.query : '';
  const setQuery = (query: string) => setState({route, query});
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
  const field = <form className="ref-header-search" role="search" aria-label="مستندات بافت" onSubmit={event => {
    event.preventDefault();
    // Results are in main, beyond the remaining header and sidebar tab stops.
    resultsRegion.current?.querySelector<HTMLElement>(results.length ? 'a' : 'h2')?.focus();
  }}>
    <div className="ref-search-field">
      <RefIcon name="search" />
      <Input ref={input} name="docs-search" type="search" controlSize="lg" autoComplete="off"
        aria-label="جست‌وجوی کامپوننت‌ها" aria-controls={resultsId}
        dir={query ? 'auto' : 'rtl'} placeholder="جست‌وجوی کامپوننت‌ها" value={query}
        onChange={event => setQuery(event.target.value)} />
    </div>
    {query && <Button variant="secondary" aria-label="پاک کردن جست‌وجو" onClick={clear}><RefIcon name="close" />پاک کردن</Button>}
  </form>;
  const resultView = <div id={resultsId} ref={resultsRegion} className="ref-docs-search-results">
    {searching && <h2 tabIndex={-1}>نتایج جست‌وجو</h2>}
    <p role="status" aria-atomic="true" className="ref-lead">{searching && (results.length ?
      `${formatCatalogCount(results.length)} پیدا شد.` : 'کامپوننتی پیدا نشد.')}</p>
    {searching && (results.length ? <ComponentLinks components={results} onLinkClick={openResult} /> :
      <p>نام دیگری را امتحان کنید یا جست‌وجو را پاک کنید.</p>)}
  </div>;
  return {field, searching, resultView};
}

type DocsSearchView = Pick<ReturnType<typeof useDocsSearch>, 'searching' | 'resultView'>;
function DocsSearchContent({search, children}: {search: DocsSearchView; children: ReactNode}) {
  return <>{search.resultView}{!search.searching && children}</>;
}

export function DocsIndex({search}: {search: DocsSearchView}) {
  return <div className="ref-docs">
    <p className="ref-lead">{formatCatalogCount(componentCount)} در کاتالوگ بافت. یک نام جست‌وجو کنید یا فهرست یک دسته را باز کنید.</p>
    <DocsSearchContent search={search}>
      <section aria-labelledby="docs-categories-title">
        <h2 id="docs-categories-title">دسته‌های کامپوننت‌ها</h2>
        <ul className="ref-docs-directory">
          {catalogSections.map(({id, label, components}) => <li key={id}>
            <a href={categoryHref(id)}><strong className="ref-icon-label"><RefIcon path={categoryIcons[id]} />{label}</strong><span>{formatCatalogCount(components.length)}</span></a>
          </li>)}
        </ul>
      </section>
      <div className="ref-docs-footer ref-docs-resources">
        <a className="ref-icon-label" href={pageHref('gallery')}><RefIcon name="grid" />دیدن نمونه‌های زنده در گالری</a>
        <a className="ref-icon-label" href={pageHref('docs/tokens')}><RefIcon name="list" />مرجع توکن‌های طراحی</a>
        <a className="ref-icon-label" href={pageHref('docs/layout')}><RefIcon name="panel" />راهنمای چیدمان</a>
        <a className="ref-icon-label" href={pageHref('docs/icons')}><RefIcon name="shapes" />مرور و جست‌وجوی آیکن‌ها</a>
      </div>
    </DocsSearchContent>
  </div>;
}

export function DocsCategory({category, search}: {category: ComponentCategory; search: DocsSearchView}) {
  const components = componentsInCategory(category);
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(category)]} />
    <DocsSearchContent key={category} search={search}>
      <section aria-labelledby="docs-components-title">
        <h2 id="docs-components-title">کامپوننت‌های این دسته</h2>
        <p className="ref-lead">{formatCatalogCount(components.length)}</p>
        <ComponentLinks components={components} />
      </section>
    </DocsSearchContent>
  </div>;
}

export function DocsComponent({component, search}: {component: CatalogComponent; search: DocsSearchView}) {
  const Guide = guides[component.id];
  const guide = Guide ? <Guide /> : component.category === 'forms' && component.id !== 'button' ?
    <FormGuide id={component.id} /> : component.category === 'editing' && component.id !== 'text-editor' ?
      <PickerGuide id={component.id} /> : component.category === 'data' ? <DataGuide id={component.id} /> :
        component.category === 'navigation' ? <NavigationGuide id={component.id} /> :
          component.category === 'display' ? <DisplayGuide id={component.id} /> :
            component.category === 'feedback' ? <FeedbackGuide id={component.id} /> : null;
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(component.category), {label: component.nameFa}]} />
    <DocsSearchContent key={component.id} search={search}>
      <p className="ref-lead ref-docs-component-name"><bdi lang="en" dir="ltr">{component.nameEn}</bdi></p>
      {guide ? <Suspense fallback={<p role="status">در حال بارگیری راهنما…</p>}>
        <DocsVueComponentContext.Provider value={component}>{guide}</DocsVueComponentContext.Provider>
      </Suspense> :
        <p>راهنمای این کامپوننت در حال آماده‌سازی است. <a href={pageHref('gallery')}>نمونه‌ها را در گالری ببینید.</a></p>}
      <DocsVueDemo component={component} />
    </DocsSearchContent>
  </div>;
}
