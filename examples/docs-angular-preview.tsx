import {useEffect, useRef, useState} from 'react';
import type {Type} from '@angular/core';
import type {CatalogComponent} from './component-catalog';

// Only the selected example is loaded. These files are AOT-compiled by ngc,
// including Angular signal inputs and the copied standalone example itself.
const variants = import.meta.glob('../dist/docs-angular/examples/{docs-*/*.component,docs-button-example*.component}.js');

function loadExample(component: CatalogComponent, english: boolean) {
  const file = component.id === 'button' ? 'docs-button-example' : `docs-${component.category}/${component.id}`;
  return variants[`../dist/docs-angular/examples/${file}${english ? '.en' : ''}.component.js`];
}

export function DocsAngularPreview({component, english}: {component: CatalogComponent; english: boolean}) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
  const load = loadExample(component, english);
  useEffect(() => {
    if (!load || !host.current) return;
    const root = host.current;
    const target = document.createElement('div');
    root.append(target);
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void (async () => {
      // Angular's partially compiled dependencies need the compiler facade.
      // Load it before the runtime chunk evaluates those dependencies.
      await import('@angular/compiler');
      if (cancelled) return;
      const runtime = await import('./docs-angular-runtime');
      const example = await load();
      if (cancelled) return;
      const control = Object.values(example as Record<string, unknown>).find(value =>
        typeof value === 'function' && 'ɵcmp' in value) as Type<unknown> | undefined;
      if (!control) throw new Error('Missing standalone Angular example');
      destroy = await runtime.mountAngularExample(control, target, () => cancelled);
      if (!cancelled) setStatus('ready');
    })().catch(error => {
      if (!cancelled) { console.error(error); setStatus('failed'); }
    });
    return () => { cancelled = true; destroy?.(); target.remove(); };
  }, [load]);
  return <div className="ref-docs-angular-preview" data-angular-component={component.id}>
    {(!load || status === 'failed') ? <p role="status">{english ? 'The Angular preview is unavailable.' : 'پیش‌نمایش Angular در دسترس نیست.'}</p> :
      status === 'loading' && <p role="status">{english ? 'Loading Angular preview…' : 'در حال بارگیری پیش‌نمایش Angular…'}</p>}
    <div ref={host} />
  </div>;
}
