import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('inbox read actions preserve keyboard focus across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-inbox-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/notification-inbox.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftNotificationInboxComponent as AngularInbox} from ${JSON.stringify(join(dir, 'angular/notification-inbox.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftNotificationInbox as ReactInbox} from './react/notification-inbox';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftNotificationInbox as VueInbox} from './vue/notification-inbox';
      const initial=[{id:'a',title:'Order',read:false},{id:'b',title:'Stock',read:false},{id:'c',title:'Report',read:true}];
      const update=(items,{ids,read})=>items.map(item=>ids.includes(item.id)?{...item,read}:item);
      function ReactView(){const [items,set]=useState(initial);return React.createElement(ReactInbox,
        {label:'Inbox',locale:'en',now:10000,items,onReadChange:c=>{window.changes.push(c);set(i=>update(i,c));}});}
      const VueView={setup(){const items=ref(initial);return ()=>h(VueInbox,{label:'Inbox',locale:'en',now:10000,items:items.value,
        onReadChange:c=>{window.changes.push(c);items.value=update(items.value,c);}});}};
      const AngularView=Component({standalone:true,imports:[AngularInbox],template:
        '<baft-notification-inbox label="Inbox" locale="en" [now]="10000" [items]="items()" (readChange)="change($event)"/>'
      })(class {items=signal(initial);change(c){window.changes.push(c);this.items.update(i=>update(i,c));}});
      (async()=>{window.changes=[];const app=await createApplication();for(const name of ['React','Vue','Angular']){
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
      for (const name of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + name), unread = host.getByRole('button', {name: 'Unread', exact: true});
        await unread.click();
        await host.getByRole('button', {name: 'Mark as read · Order'}).click();
        await expect(unread).toBeFocused();
        await expect(host.getByRole('button', {name: 'Mark as read · Order'})).toHaveCount(0);
        await expect(host.getByRole('status')).toHaveText('Unread 1');
        const all = host.getByRole('button', {name: 'Mark all as read'});
        await all.click();
        await expect(all).toBeFocused();
        await expect(all).toHaveAttribute('aria-disabled', 'true');
        await expect(host.getByText('No unread notifications.')).toBeVisible();
        await host.getByRole('button', {name: 'All', exact: true}).click();
        await host.getByRole('button', {name: 'Mark as unread · Order'}).click();
        await expect(host.getByRole('status')).toHaveText('Unread 1');
        const changes = await page.evaluate(() => (window as any).changes.slice(-3));
        assert.deepEqual(changes, [{ids: ['a'], read: true}, {ids: ['b'], read: true}, {ids: ['a'], read: false}]);
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
