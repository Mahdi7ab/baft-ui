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

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
test('both message boxes enter the modal layer, keep focus inside, return results and restore focus', {skip: !chrome && 'Set CHROME_BIN'}, async () => {
  const dir = await mkdtemp(join(tmpdir(),'baft-feedback-'));
  try {
    const {readConfiguration,performCompilation,formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames:[resolve('angular/feedback/index.ts')],options:{...options,compilationMode:'full',rootDir:resolve('.'),outDir:dir}});
    assert.equal(formatDiagnostics(diagnostics),'');
    await build({stdin:{resolveDir:process.cwd(),loader:'tsx',contents:`
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {MessageBox} from './react/feedback'; import '@angular/compiler';
      import {createComponent} from '@angular/core'; import {createApplication} from '@angular/platform-browser';
      import {MessageBoxComponent} from ${JSON.stringify(join(dir,'angular/feedback/index.js'))};
      (async()=>{
        const app=await createApplication(), host=document.querySelector('main'), trigger=document.querySelector('#trigger');
        const root=createRoot(host); const actions=[{value:'retry',label:'Try again'}];
        function react(result){ flushSync(()=>root.render(<MessageBox title="Failed" message="Try again?" actions={actions} onResult={v=>{result(v);flushSync(()=>root.render(null))}}/>)); }
        function angular(result){const container=document.createElement("section");host.append(container);const ref=createComponent(MessageBoxComponent,{environmentInjector:app.injector,hostElement:container});
          ref.setInput('heading','Failed');ref.setInput('message','Try again?');ref.setInput('actions',actions);ref.instance.result.subscribe(v=>{result(v);ref.destroy();container.remove()});app.attachView(ref.hostView);app.tick(); }
        for(const mount of [react,angular]) for(const cancel of [false,true]) {
          trigger.focus();const results=[];mount(v=>results.push(v));await app.whenStable();
          const d=document.querySelector('dialog:modal');if(d?.getAttribute('aria-label')!=='Failed')throw Error(mount.name+' modal name: '+host.innerHTML);
          trigger.focus();if(!d.contains(document.activeElement))throw Error('focus escaped');
          if(cancel)d.dispatchEvent(new Event('cancel',{cancelable:true}));else d.querySelector('button').click();
          if(results.length!==1||results[0] !== (cancel?null:'retry'))throw Error('incorrect result');
          if(document.querySelector('dialog:modal') || document.activeElement!==trigger)throw Error(mount.name+' focus not restored');
        }
        app.destroy();document.querySelector('output').textContent='PASS';
      })().catch(e=>document.querySelector('output').textContent=e.message);
    `},nodePaths:[resolve('node_modules')],bundle:true,outfile:join(dir,'app.js')});
    const page=join(dir,'index.html'); await writeFile(page,'<!doctype html><button id="trigger">Open</button><main></main><output></output><script src="app.js"></script>');
    const {stdout}=await promisify(execFile)(chrome!,['--headless',...(process.getuid?.()===0?['--no-sandbox']:[]),'--disable-gpu',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=5000','--dump-dom',pathToFileURL(page).href],{timeout:45000});
    assert.equal(stdout.match(/<output>(.*?)<\/output>/)?.[1],'PASS');
  } finally { await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100}); }
});
