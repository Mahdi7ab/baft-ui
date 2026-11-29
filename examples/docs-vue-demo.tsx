import React, {lazy, Suspense, useEffect, useState, createContext, useContext} from 'react';
import type {Component} from 'vue';
import type {CatalogComponent, ComponentCategory} from './component-catalog';
import {DocsCodeSnippet, type AnnounceCopyResult} from './docs-code-snippet';

interface Demo {component: Component; code: string}
export const vueDemoLoaders = {
  forms: () => import('./vue-demos/forms'),
  editing: () => import('./vue-demos/editing'),
  data: () => import('./vue-demos/data'),
  navigation: () => import('./vue-demos/navigation'),
  display: () => import('./vue-demos/display'),
  feedback: () => import('./vue-demos/feedback'),
} satisfies Record<ComponentCategory, () => Promise<{demos: Partial<Record<CatalogComponent['id'], Demo>>}>>;

export const DocsVueComponentContext = createContext<CatalogComponent | null>(null);

function useVueDemo({category, id}: CatalogComponent) {
  const [demo, setDemo] = useState<Demo | null | undefined>();
  useEffect(() => {
    let disposed = false;
    const load: () => Promise<{demos: Partial<Record<CatalogComponent['id'], Demo>>}> = vueDemoLoaders[category];
    void load().then(({demos}) => {
      if (!disposed) setDemo(demos[id] ?? null);
    }, () => {if (!disposed) setDemo(null);});
    return () => {disposed = true;};
  }, [category, id]);
  return demo;
}

export function DocsVueCode({onCopyResult, formatCode}: {onCopyResult: AnnounceCopyResult; formatCode?: (code: string) => string}) {
  const component = useContext(DocsVueComponentContext);
  if (!component) throw new Error('Vue source requires a component docs route');
  const demo = useVueDemo(component);
  if (demo === undefined) return <p className="ref-docs-code-message" role="status">در حال بارگیری کد Vue…</p>;
  if (demo === null) return <p className="ref-docs-code-message" role="status">کد Vue در دسترس نیست. صفحه را دوباره بارگیری کنید.</p>;
  return <DocsCodeSnippet framework="Vue" code={formatCode?.(demo.code) ?? demo.code} onCopyResult={onCopyResult} />;
}

const VueExample = lazy(() => import('./docs-vue-example'));
const loadingPreview = <p role="status">در حال بارگیری پیش‌نمایش Vue…</p>;

function DocsVuePreview({component}: {component: CatalogComponent}) {
  const demo = useVueDemo(component);
  if (demo === undefined) return loadingPreview;
  if (demo === null) return <p role="status">پیش‌نمایش Vue بارگیری نشد. صفحه را دوباره بارگیری کنید.</p>;
  return <Suspense fallback={loadingPreview}><VueExample component={demo.component} /></Suspense>;
}

export function DocsVueDemo({component}: {component: CatalogComponent}) {
  const [open, setOpen] = useState(false);
  return <details className="ref-docs-vue" data-vue-component={component.id} open={open}
    onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>پیش‌نمایش زندهٔ <bdi lang="en">Vue</bdi></summary>
    {open && <DocsVuePreview component={component} />}
  </details>;
}
