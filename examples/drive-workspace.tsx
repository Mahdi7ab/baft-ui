import '../styles/pattern-dialog.css';
import {useEffect, useRef, useState} from 'react';
import type {DriveView} from './drive-model';

const modules = import.meta.glob('../dist/docs-angular/examples/drive-workspace.component.js');
type DriveInputs = {view: DriveView; folder?: string; english: boolean; search: string; createRequest: number};

type DriveProps = DriveInputs & {onReset: () => void};

export default function DriveWorkspace({view, folder, english, search, createRequest, onReset}: DriveProps) {
  const host = useRef<HTMLDivElement>(null);
  const apply = useRef<((props: DriveInputs) => void) | undefined>(undefined);
  const latest = useRef({view, folder, english, search, createRequest, onReset});
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    latest.current = {view, folder, english, search, createRequest, onReset};
    apply.current?.({view, folder, english, search, createRequest});
  }, [view, folder, english, search, createRequest, onReset]);
  useEffect(() => {
    if (!host.current) return;
    const root = host.current;
    const target = document.createElement('div');
    root.append(target);
    let cancelled = false;
    let destroy: (() => void) | undefined;
    void (async () => {
      await import('@angular/compiler');
      const runtime = await import('./docs-angular-runtime');
      const load = modules['../dist/docs-angular/examples/drive-workspace.component.js'];
      const {DriveWorkspaceComponent} = await load() as typeof import('./drive-workspace.component');
      if (cancelled) return;
      destroy = await runtime.mountAngularExample(DriveWorkspaceComponent, target, () => cancelled, ref => {
        apply.current = (inputs) => {
          for (const [name, value] of Object.entries(inputs)) ref.setInput(name, value);
        };
        const {view, folder, english, search, createRequest} = latest.current;
        apply.current({view, folder, english, search, createRequest});
        ref.instance.resetSearch.subscribe(() => latest.current.onReset());
      });
      if (!cancelled) setStatus('ready');
    })().catch(error => {
      if (!cancelled) { console.error(error); setStatus('error'); }
    });
    return () => { cancelled = true; apply.current = undefined; destroy?.(); target.remove(); };
  }, []);
  return <>
    {status === 'loading' && <p role="status">{english ? 'Loading Drive demo…' : 'در حال بارگیری دموی درایو…'}</p>}
    {status === 'error' && <p role="alert">{english ? 'Could not load the Drive demo. Reload this page to try again.' : 'دموی درایو بارگیری نشد. صفحه را دوباره بارگیری کنید.'}</p>}
    <div ref={host} />
  </>;
}
