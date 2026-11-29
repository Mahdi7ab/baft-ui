import React, {lazy, Suspense, useState} from 'react';
import type {Component} from 'vue';
import type {CatalogComponent, ComponentCategory} from './component-catalog';

interface Demo {component: Component; code: string}
export const vueDemoLoaders = {
  forms: () => import('./vue-demos/forms'),
  editing: () => import('./vue-demos/editing'),
  data: () => import('./vue-demos/data'),
  navigation: () => import('./vue-demos/navigation'),
  display: () => import('./vue-demos/display'),
  feedback: () => import('./vue-demos/feedback'),
} satisfies Record<ComponentCategory, () => Promise<{demos: Partial<Record<CatalogComponent['id'], Demo>>}>>;

const VueExample = lazy(() => import('./docs-vue-example'));

export function DocsVueDemo({component}: {component: CatalogComponent}) {
  const [open, setOpen] = useState(false);
  return <details className="ref-docs-vue" data-vue-component={component.id} open={open}
    onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>پیش‌نمایش و کد <bdi lang="en">Vue</bdi></summary>
    {open && <Suspense fallback={<p role="status">در حال بارگیری نمونهٔ Vue…</p>}>
      <VueExample load={vueDemoLoaders[component.category]} id={component.id} />
    </Suspense>}
  </details>;
}
