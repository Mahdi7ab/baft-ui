import React, {useCallback, useEffect, useState} from 'react';
import type {Component} from 'vue';
import type {CatalogComponent} from './component-catalog';
import {DocsCodeSnippet} from './docs-code-snippet';
import {VueMount} from './vue-mount';
import '../styles/vue.css';

type Demo = {component: Component; code: string};

export default function VueExample({load, id}: {
  load: () => Promise<{demos: Partial<Record<CatalogComponent['id'], Demo>>}>;
  id: CatalogComponent['id'];
}) {
  const [demo, setDemo] = useState<Demo | null | undefined>();
  const [announcement, setAnnouncement] = useState({text: '', count: 0});
  const announce = useCallback((_framework: string, text: string) => {
    setAnnouncement(old => ({text, count: old.count + 1}));
  }, []);
  useEffect(() => {
    let disposed = false;
    void load().then(({demos}) => {if (!disposed) setDemo(demos[id] ?? null);}, () => {if (!disposed) setDemo(null);});
    return () => {disposed = true;};
  }, [load, id]);
  if (demo === undefined) return <p role="status">در حال بارگیری نمونهٔ Vue…</p>;
  if (demo === null) return <p role="status">نمونهٔ Vue بارگیری نشد. بخش را ببندید و دوباره باز کنید.</p>;
  return <div className="ref-docs-example ref-docs-vue-example">
    <div className="ref-docs-vue-preview"><VueMount component={demo.component} /></div>
    <DocsCodeSnippet framework="Vue" code={demo.code} onCopyResult={announce} />
    <p className="ref-docs-copy-announcement" role="status" aria-atomic="true"><span key={announcement.count}>{announcement.text}</span></p>
  </div>;
}
