import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('sync retry retains focus and prevents repeated actions across frameworks', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-sync-focus-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/sync-status.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftSyncStatusComponent as AngularSync} from ${JSON.stringify(join(dir, 'angular/sync-status.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftSyncStatus as ReactSync} from './react/sync-status';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftSyncStatus as VueSync} from './vue/sync-status';
      function ReactView(){const [last,setLast]=useState(0);return React.createElement(ReactSync,
        {label:'Orders',locale:'en',state:'synced',now:10000,lastSyncedAt:last,staleAfterMs:1000,announce:true,retryable:true,
          onRetry:()=>{window.calls++;setLast(10000);}});}
      const VueView={setup(){const last=ref(0);return ()=>h(VueSync,{label:'Orders',locale:'en',state:'synced',now:10000,
        lastSyncedAt:last.value,staleAfterMs:1000,announce:true,retryable:true,onRetry:()=>{window.calls++;last.value=10000;}});}};
      const AngularView=Component({standalone:true,imports:[AngularSync],template:
        '<baft-sync-status label="Orders" locale="en" state="synced" [now]="10000" [lastSyncedAt]="last()" [staleAfterMs]="1000" announce retryable (retry)="retry()"/>'
      })(class {last=signal(0);retry(){window.calls++;this.last.set(10000);}});
      (async()=>{window.calls=0;const app=await createApplication();for(const name of ['React','Vue','Angular']){
        const host=document.createElement('section');host.id=name;document.body.append(host);
        if(name==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(ReactView)));}
        else if(name==='Vue')createApp(VueView).mount(host);
        else {const view=createComponent(AngularView,{environmentInjector:app.injector,hostElement:host});app.attachView(view.hostView);app.tick();}}
        await nextTick();window.ready=true;})().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const [index, name] of ['React', 'Vue', 'Angular'].entries()) {
        const host = page.locator('#' + name), retry = host.getByRole('button', {name: 'Retry · Orders'});
        await expect(host.getByRole('status')).toContainText('Data is stale');
        await retry.click();
        await expect(retry).toBeFocused();
        await expect(retry).toHaveAttribute('aria-disabled', 'true');
        await expect(retry).toHaveAttribute('tabindex', '-1');
        await expect(host.getByRole('status')).toContainText('Synced');
        await retry.evaluate((button: HTMLButtonElement) => button.click());
        assert.equal(await page.evaluate(() => (window as any).calls), index + 1);
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
