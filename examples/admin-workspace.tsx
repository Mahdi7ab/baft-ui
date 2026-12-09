import {useEffect, useRef, useState} from 'react';
import type {AdminView} from './baft-admin/navigation';
import type {AdminWorkspaceComponent} from './baft-admin/workspace.component';

const modules = import.meta.glob('../dist/docs-angular/examples/baft-admin/workspace.component.js');
type Inputs = {view:AdminView; english:boolean};
export default function AdminWorkspace({view,english}:Inputs) {
  const host=useRef<HTMLDivElement>(null);
  const latest=useRef<Inputs>({view,english});
  const apply=useRef<((inputs:Inputs)=>void) | undefined>(undefined);
  const [attempt,retry]=useState(0);
  const [status,setStatus]=useState<'loading'|'ready'|'error'>('loading');
  useEffect(()=>{latest.current={view,english}; apply.current?.(latest.current);},[view,english]);
  useEffect(()=>{
    const target=document.createElement('div'); host.current!.append(target);
    let cancelled=false; let destroy:(()=>void)|undefined;
    void (async()=>{
      await import('@angular/compiler');
      const {mountAngularExample}=await import('./docs-angular-runtime');
      const load=modules['../dist/docs-angular/examples/baft-admin/workspace.component.js'];
      const mod=await load() as {AdminWorkspaceComponent:typeof AdminWorkspaceComponent};
      if(cancelled) return;
      destroy=await mountAngularExample(mod.AdminWorkspaceComponent,target,()=>cancelled,ref=>{
        apply.current=inputs=>{ref.setInput('view',inputs.view);ref.setInput('english',inputs.english);}; apply.current(latest.current);
      });
      if(!cancelled) setStatus('ready'); else destroy?.();
    })().catch(()=>{if(!cancelled) setStatus('error');});
    return ()=>{cancelled=true;apply.current=undefined;destroy?.();target.remove();};
  },[attempt]);
  return <>{status==='loading' && <p role="status">{english?'Loading BaftAdmin…':'در حال بارگیری BaftAdmin…'}</p>}
    {status==='error' && <div role="alert">{english?'Could not load the workspace.':'فضای کار بارگیری نشد.'} <button type="button" onClick={()=>{setStatus('loading');retry(n=>n+1);}}>{english?'Try again':'تلاش مجدد'}</button></div>}<div ref={host}/></>;
}
