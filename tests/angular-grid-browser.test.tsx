import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p=>p && existsSync(p));
test('Angular grid controls update models and exports; virtual scrolling and stale child requests are safe', {skip:!chrome && 'Set CHROME_BIN to run'}, async()=>{
  const dir = await mkdtemp(join(tmpdir(),'baft-angular-grid-'));
  try {
    const {readConfiguration,performCompilation,formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const diagnostics = performCompilation({rootNames:[resolve('angular/data-grid/ui-data-grid.component.ts')],options:{...options,compilationMode:'full',rootDir:resolve('.'),outDir:dir}}).diagnostics;
    assert.equal(formatDiagnostics(diagnostics),'');
    await build({stdin:{resolveDir:dir,contents:`
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import {BaftDataGridComponent} from './angular/data-grid/ui-data-grid.component';
      const check=(ok,why)=>{if(!ok)throw Error(why)}, one=s=>document.querySelector(s), btn=t=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===t);
      (async()=>{
        const app=await createApplication(), ref=createComponent(BaftDataGridComponent,{environmentInjector:app.injector,hostElement:one('#app')});
        const set=(k,v)=>ref.setInput(k,v), tick=()=>app.tick(), click=e=>{e.click();tick()}, grid=ref.instance;
        const rows=Array.from({length:100},(_,i)=>({id:i+1}));
        set('rows',rows);set('rowKey',r=>r.id);set('columns',[{field:'id',header:'ID'}]);set('paginated',true);set('selectable',true);set('exportable',true);set('sortable',true);
        set('query',{page:0,pageSize:1,sort:null,filters:{}});app.attachView(ref.hostView);tick();
        const hasIcon=el=>{const icon=el.querySelector('svg.bf-grid-icon');return !!icon?.querySelector('path').getAttribute('d') &&
        icon.getAttribute('aria-hidden')==='true' && icon.getAttribute('focusable')==='false'};
        check(hasIcon(btn('دریافت خروجی')) && hasIcon(btn('بعدی')) && hasIcon(one('.bf-grid-sort')), 'decorative grid icons');
        click(one('thead input'));click(btn('بعدی'));click(one('thead input'));check(grid.selection().keys.join()==='1,2','off-page selection');
        click(btn('انتخاب همه نتایج'));click(one('tbody input'));check(grid.selection().all && grid.selection().keys.join()==='2','all exclusions');
        let out; grid.exportRequest.subscribe(e=>out=e);const [scope,fmt]=document.querySelectorAll('.bf-grid-toolbar select'); scope.value='selected';fmt.value='xlsx';click(btn('دریافت خروجی'));check(out.rows.length===99 && out.format==='xlsx','selected export');
        set('paginated',false);set('virtual',{rowHeight:24,viewportHeight:96,overscan:0});tick();const view=one('.ui-data-grid');view.scrollTop=600;view.dispatchEvent(new Event('scroll'));tick();check(Number(one('tbody tr:not(.bf-grid-spacer) td:last-child').textContent)>10,'virtual window did not scroll');
        const pending=[];set('virtual',undefined);set('rows',[{id:1}]);set('tree',{parentKey:r=>r.parent,hasChildren:r=>r.id===1,loadChildren:()=>new Promise(resolve=>pending.push(resolve))});tick();
        const branch=one('tbody button'), path=()=>branch.querySelector('path').getAttribute('d'), closed=path();
        const toggle=()=>click(branch);toggle();check(hasIcon(branch) && path()!==closed && branch.getAttribute('aria-expanded')==='true','open tree icon');toggle();toggle();check(pending.length===2,'request count');
        pending[0]([{id:333,parent:1}]);await Promise.resolve();tick();check(!one('tbody').textContent.includes('333'),'stale child');
        pending[1]([{id:444,parent:1}]);await Promise.resolve();await Promise.resolve();tick();check(one('tbody').textContent.includes('444'),'missing child');
        one('#result').textContent='PASSED';app.destroy();
      })().catch(e=>one('#result').textContent='FAILED: '+e.message);
    `},nodePaths:[resolve('node_modules')],bundle:true,outfile:join(dir,'app.js')});
    const path=join(dir,'index.html'); await writeFile(path,'<!doctype html><meta charset="utf-8"><main id="app"></main><output id="result"></output><script src="app.js"></script>');
    const {stdout}=await promisify(execFile)(chrome!,['--headless',...(process.getuid?.()===0?['--no-sandbox']:[]),'--disable-gpu','--disable-background-networking',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=6000','--dump-dom',pathToFileURL(path).href],{timeout:45000});
    assert.equal(stdout.match(/<output id="result">(.*?)<\/output>/)?.[1],'PASSED');
  } finally {await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
});
