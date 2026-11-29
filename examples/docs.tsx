import {BaftBreadcrumb} from '../react/presentation/navigation';
import {
  catalogSections, componentCategories, componentCount, componentsInCategory, formatCatalogCount,
  type CatalogComponent, type ComponentCategory,
} from './component-catalog';
import {categoryHref, componentHref, pageHref, pages} from './routes';

const docsCrumb = {label: pages.docs, link: pageHref('docs')};
const categoryCrumb = (category: ComponentCategory) => ({label: componentCategories[category], link: categoryHref(category)});

export function DocsIndex() {
  return <div className="ref-docs">
    <p className="ref-lead">{formatCatalogCount(componentCount)} در کاتالوگ بافت. برای دیدن فهرست کامپوننت‌ها، یک دسته را انتخاب کنید.</p>
    <section aria-labelledby="docs-categories-title">
      <h2 id="docs-categories-title">دسته‌های کامپوننت‌ها</h2>
      <ul className="ref-docs-directory">
        {catalogSections.map(({id, label, components}) => <li key={id}>
          <a href={categoryHref(id)}><strong>{label}</strong><span>{formatCatalogCount(components.length)}</span></a>
        </li>)}
      </ul>
    </section>
    <p className="ref-docs-footer"><a href={pageHref('gallery')}>دیدن نمونه‌های زنده در گالری</a></p>
  </div>;
}

export function DocsCategory({category}: {category: ComponentCategory}) {
  const components = componentsInCategory(category);
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(category)]} />
    <section aria-labelledby="docs-components-title">
      <h2 id="docs-components-title">کامپوننت‌های این دسته</h2>
      <p className="ref-lead">{formatCatalogCount(components.length)}</p>
      <ul className="ref-docs-directory">
        {components.map(component => <li key={component.id}>
          <a href={componentHref(component.id)}>
            <strong>{component.nameFa}</strong><bdi lang="en" dir="ltr">{component.nameEn}</bdi>
          </a>
        </li>)}
      </ul>
    </section>
  </div>;
}

export function DocsComponent({component}: {component: CatalogComponent}) {
  return <div className="ref-docs">
    <BaftBreadcrumb items={[docsCrumb, categoryCrumb(component.category), {label: component.nameFa}]} />
    <p className="ref-lead ref-docs-component-name"><bdi lang="en" dir="ltr">{component.nameEn}</bdi></p>
    <p>راهنمای این کامپوننت در حال آماده‌سازی است. <a href={pageHref('gallery')}>نمونه‌ها را در گالری ببینید.</a></p>
  </div>;
}
