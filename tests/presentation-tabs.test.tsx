import assert from 'node:assert/strict';
import test from 'node:test';
import {existsSync} from 'node:fs';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {build} from 'esbuild';

const browser = [process.env.CHROME_BIN,'C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/chromium','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
test('Angular and React tabs: roving focus, wrapping, RTL, disabled tabs and associated panels', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-presentation-'));
  try {
    const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    assert.equal(formatDiagnostics(performCompilation({rootNames:[resolve('angular/presentation/index.ts')], options:{...options, compilationMode:'full', rootDir:resolve('.'), outDir:dir}}).diagnostics), '');
    await build({stdin:{resolveDir:process.cwd(), loader:'tsx', contents:`
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser'; import {createComponent} from '@angular/core';
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftTabsComponent} from ${JSON.stringify(join(dir,'angular/presentation/index.js'))}; import {BaftTabs} from './react/presentation';
      const tabs = [{label:'A',content:'First'},{label:'B',disabled:true},{label:'C',content:'Last'}];
      (async()=>{
        const app=await createApplication();
        for (const framework of ['angular','react']) {
          const host=document.createElement('div');document.body.append(host);const changes=[];
          let update, tick;
          if(framework==='angular') {
            const ref=createComponent(BaftTabsComponent,{environmentInjector:app.injector,hostElement:host});app.attachView(ref.hostView);
            ref.instance.selectedIndex.subscribe(i=>changes.push(i));ref.setInput('idPrefix',framework);ref.setInput('tabs',tabs);
            update=disabled=>ref.setInput('disabled',disabled); tick=fn=>{fn();app.tick()};
          } else {
            const root=createRoot(host);update=disabled=>root.render(<BaftTabs tabs={tabs} idPrefix={framework} disabled={disabled} onSelectedIndexChange={i=>changes.push(i)}/>);tick=flushSync;
          }
          tick(()=>update(false));const buttons=[...host.querySelectorAll('[role=tab]')];
          const check=(ok,why)=>{if(!ok) throw Error(framework+': '+why)};
          function verify(i){const b=buttons[i],panel=document.getElementById(b.getAttribute('aria-controls'));
            check(buttons.filter(x=>x.tabIndex===0).length===1 && b.tabIndex===0 && b.getAttribute('aria-selected')==='true','roving');
            check(panel.getAttribute('aria-labelledby')===b.id && !panel.hidden && panel.textContent.trim()===tabs[i].content && host.querySelectorAll('[role=tabpanel]:not([hidden])').length===1,'panel');}
          function key(k,i){tick(()=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true})));verify(i);check(document.activeElement===buttons[i],'focus '+k)}
          verify(0);buttons[0].focus();key('ArrowRight',2);key('ArrowRight',0);key('End',2);key('Home',0);
          host.dir='rtl';key('ArrowLeft',2);key('ArrowRight',0);tick(()=>buttons[1].click());check(changes.join()==='2,0,2,0,2,0','events');
          tick(()=>update(true));check(buttons.every(b=>b.disabled && b.tabIndex===-1),'globally disabled');
        }
        document.querySelector('output').textContent='PASS';
      })().catch(e=>document.querySelector('output').textContent=e.message);
    `}, nodePaths:[resolve('node_modules')], bundle:true, outfile:join(dir,'app.js')});
    const path=join(dir,'fixture.html');await writeFile(path,'<!doctype html><meta charset=utf-8><output></output><script src="app.js"></script>');
    const {stdout}=await promisify(execFile)(browser!,['--headless',...(process.getuid?.()===0?['--no-sandbox']:[]),'--disable-gpu',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=5000','--dump-dom',pathToFileURL(path).href],{timeout:45000});
    assert.equal(stdout.match(/<output>(.*?)<\/output>/)?.[1],'PASS');
  } finally {await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100});}
});
