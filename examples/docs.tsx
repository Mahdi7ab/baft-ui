import {lazy, Suspense, useId, useRef, useState, type ComponentType, type MouseEventHandler, type ReactNode} from 'react';
import {Button, Input} from '../react/primitives';
import {RefIcon} from './ref-icon';
import {BaftBreadcrumb} from '../react/presentation/navigation';
import {
  catalogSections, componentCategories, componentCount, componentsInCategory, formatCatalogCount,
  type CatalogComponent, type ComponentCategory,
} from './component-catalog';
import {DocsExampleLanguageContext} from './docs-example-language';
import {DocsVueComponentContext, DocsVueDemo} from './docs-vue-demo';
import {searchDocs} from './docs-search-index';
import {categoryHref, categoryIcons, componentHref, iconForComponent, pageHref, pages} from './routes';
import {workspaceCategories} from './workspace-navigation';

const docsCrumb = (english: boolean) => ({label: english ? 'Documentation' : pages.docs, link: pageHref('docs')});
const categoryLabel = (category: ComponentCategory, english: boolean) =>
  english ? workspaceCategories[category] : componentCategories[category];
const categoryCrumb = (category: ComponentCategory, english: boolean) =>
  ({label: categoryLabel(category, english), link: categoryHref(category)});
const docsCount = (count: number, english: boolean) => english ?
  `${count.toLocaleString('en')} ${count === 1 ? 'component' : 'components'}` : formatCatalogCount(count);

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

function ComponentLinks({components, english, onLinkClick}: {
  components: readonly CatalogComponent[]; english: boolean; onLinkClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return <ul className="ref-docs-directory">
    {components.map(component => <li key={component.id}>
      <a href={componentHref(component.id)} onClick={onLinkClick}>
        <strong className="ref-icon-label"><RefIcon path={iconForComponent(component)} />{english ? component.nameEn : component.nameFa}</strong>
        {!english && <bdi lang="en" dir="ltr">{component.nameEn}</bdi>}
      </a>
    </li>)}
  </ul>;
}

export function useDocsSearch(route: string, english = false) {
  const t = (en: string, fa: string) => english ? en : fa;
  const searchLabel = t('Search components', 'جست‌وجوی کامپوننت‌ها');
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
  const field = <form className="ref-header-search" role="search" lang={english ? 'en' : 'fa'}
    aria-label={t('Baft documentation', 'مستندات بافت')} onSubmit={event => {
      event.preventDefault();
      // Results are in main, beyond the remaining header and sidebar tab stops.
      resultsRegion.current?.querySelector<HTMLElement>(results.length ? 'a' : 'h2')?.focus();
    }}>
    <div className="ref-search-field">
      <RefIcon name="search" />
      <Input ref={input} name="docs-search" type="search" controlSize="lg" autoComplete="off"
        aria-label={searchLabel} aria-controls={resultsId}
        dir={query ? 'auto' : english ? 'ltr' : 'rtl'} placeholder={searchLabel} value={query}
        onChange={event => setQuery(event.target.value)} />
    </div>
    {query && <Button variant="secondary" aria-label={t('Clear search', 'پاک کردن جست‌وجو')} onClick={clear}><RefIcon name="close" />{t('Clear', 'پاک کردن')}</Button>}
  </form>;
  const resultView = <div id={resultsId} ref={resultsRegion} className="ref-docs-search-results" lang={english ? 'en' : 'fa'}>
    {searching && <h2 tabIndex={-1}>{t('Search results', 'نتایج جست‌وجو')}</h2>}
    <p role="status" aria-atomic="true" className="ref-lead">{searching && (results.length ?
      `${docsCount(results.length, english)}${t(' found.', ' پیدا شد.')}` : t('No components found.', 'کامپوننتی پیدا نشد.'))}</p>
    {searching && (results.length ? <ComponentLinks components={results} english={english} onLinkClick={openResult} /> :
      <p>{t('Try a different name or clear the search.', 'نام دیگری را امتحان کنید یا جست‌وجو را پاک کنید.')}</p>)}
  </div>;
  return {field, searching, resultView};
}

type DocsSearchView = Pick<ReturnType<typeof useDocsSearch>, 'searching' | 'resultView'>;
type DocsProps = {search: DocsSearchView; english?: boolean};
function DocsSearchContent({search, children}: {search: DocsSearchView; children: ReactNode}) {
  return <>{search.resultView}{!search.searching && children}</>;
}

export function DocsIndex({search, english = false}: DocsProps) {
  const t = (en: string, fa: string) => english ? en : fa;
  return <div className="ref-docs" lang={english ? 'en' : 'fa'}>
    <p className="ref-lead">{docsCount(componentCount, english)}{t(
      ' in the Baft catalog. Search by name or browse a category.',
      ' در کاتالوگ بافت. یک نام جست‌وجو کنید یا فهرست یک دسته را باز کنید.',
    )}</p>
    <DocsSearchContent search={search}>
      <section aria-labelledby="docs-categories-title">
        <h2 id="docs-categories-title">{t('Component categories', 'دسته‌های کامپوننت‌ها')}</h2>
        <ul className="ref-docs-directory">
          {catalogSections.map(({id, components}) => <li key={id}>
            <a href={categoryHref(id)}><strong className="ref-icon-label"><RefIcon path={categoryIcons[id]} />{categoryLabel(id, english)}</strong><span>{docsCount(components.length, english)}</span></a>
          </li>)}
        </ul>
      </section>
      <div className="ref-docs-footer ref-docs-resources">
        <a className="ref-icon-label" href={pageHref('gallery')}><RefIcon name="grid" />{t('See live examples in the gallery', 'دیدن نمونه‌های زنده در گالری')}</a>
        <a className="ref-icon-label" href={pageHref('docs/tokens')}><RefIcon name="list" />{t('Design token reference', 'مرجع توکن‌های طراحی')}</a>
        <a className="ref-icon-label" href={pageHref('docs/layout')}><RefIcon name="panel" />{t('Layout guide', 'راهنمای چیدمان')}</a>
        <a className="ref-icon-label" href={pageHref('docs/icons')}><RefIcon name="shapes" />{t('Browse and search icons', 'مرور و جست‌وجوی آیکن‌ها')}</a>
      </div>
    </DocsSearchContent>
  </div>;
}

export function DocsCategory({category, search, english = false}: DocsProps & {category: ComponentCategory}) {
  const components = componentsInCategory(category);
  return <div className="ref-docs" lang={english ? 'en' : 'fa'}>
    <BaftBreadcrumb label={english ? 'Breadcrumb' : undefined} items={[docsCrumb(english), categoryCrumb(category, english)]} />
    <DocsSearchContent key={category} search={search}>
      <section aria-labelledby="docs-components-title">
        <h2 id="docs-components-title">{english ? 'Components in this category' : 'کامپوننت‌های این دسته'}</h2>
        <p className="ref-lead">{docsCount(components.length, english)}</p>
        <ComponentLinks components={components} english={english} />
      </section>
    </DocsSearchContent>
  </div>;
}

export function DocsComponent({component, search, english = false}: DocsProps & {component: CatalogComponent}) {
  const Guide = guides[component.id];
  const guide = Guide ? <Guide /> : component.category === 'forms' && component.id !== 'button' ?
    <FormGuide id={component.id} /> : component.category === 'editing' && component.id !== 'text-editor' ?
      <PickerGuide id={component.id} /> : component.category === 'data' ? <DataGuide id={component.id} /> :
        component.category === 'navigation' ? <NavigationGuide id={component.id} /> :
          component.category === 'display' ? <DisplayGuide id={component.id} /> :
            component.category === 'feedback' ? <FeedbackGuide id={component.id} /> : null;
  return <DocsExampleLanguageContext.Provider value={english}><div className="ref-docs" lang={english ? 'en' : 'fa'}>
    <BaftBreadcrumb label={english ? 'Breadcrumb' : undefined}
      items={[docsCrumb(english), categoryCrumb(component.category, english), {label: english ? component.nameEn : component.nameFa}]} />
    <DocsSearchContent key={component.id} search={search}>
      {!english && <p className="ref-lead ref-docs-component-name"><bdi lang="en" dir="ltr">{component.nameEn}</bdi></p>}
      {english && guide && <p className="ref-lead ref-docs-component-name">The detailed guide is in Persian.</p>}
      {guide ? <Suspense fallback={<p role="status">{english ? 'Loading guide…' : 'در حال بارگیری راهنما…'}</p>}>
        <div lang="fa" dir="rtl">
          <DocsVueComponentContext.Provider value={component}>{guide}</DocsVueComponentContext.Provider>
        </div>
      </Suspense> : english ?
        <p>This component guide is not ready yet. <a href={pageHref('gallery')}>See examples in the gallery.</a></p> :
        <p>راهنمای این کامپوننت در حال آماده‌سازی است. <a href={pageHref('gallery')}>نمونه‌ها را در گالری ببینید.</a></p>}
      <DocsVueDemo component={component} />
    </DocsSearchContent>
  </div></DocsExampleLanguageContext.Provider>;
}
