import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('search highlights and bulk selection actions work in React, Vue and Angular', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-selection-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['text-highlight', 'bulk-action-bar'].map(name => resolve(`angular/${name}.ts`)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftTextHighlightComponent as AH} from ${JSON.stringify(join(dir, 'angular/text-highlight.js'))};
      import {BaftBulkActionBarComponent as AB} from ${JSON.stringify(join(dir, 'angular/bulk-action-bar.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp,h,ref,nextTick} from 'vue';
      import {BaftTextHighlight as RH} from './react/text-highlight'; import {BaftBulkActionBar as RB} from './react/bulk-action-bar';
      import {BaftTextHighlight as VH} from './vue/text-highlight'; import {BaftBulkActionBar as VB} from './vue/bulk-action-bar';
      const actions=[{id:'archive',label:'Archive',tone:'primary'}];
      function ReactView(){const [count,setCount]=useState(2),[message,setMessage]=useState(''),[query,setQuery]=useState('میروم');
        return React.createElement(React.Fragment,null,React.createElement(RH,{text:'می‌روم ۱۲۳',query}),
          React.createElement(RB,{selectedCount:count,totalCount:5,locale:'en',actions,onAction:id=>{setMessage(id);setCount(0);},onClear:()=>{setCount(0);setMessage('');}}),
          React.createElement('button',{onClick:()=>{setCount(2);setQuery('123');}},'Reset'),React.createElement('p',{id:'message'},message));}
      const VueView={setup(){const count=ref(2),message=ref(''),query=ref('میروم');return ()=>h('div',[
        h(VH,{text:'می‌روم ۱۲۳',query:query.value}),h(VB,{selectedCount:count.value,totalCount:5,locale:'en',actions,
          onAction:id=>{message.value=id;count.value=0;},onClear:()=>{count.value=0;message.value='';}}),
        h('button',{onClick:()=>{count.value=2;query.value='123';}},'Reset'),h('p',{id:'message'},message.value)]);}};
      const AngularView=Component({standalone:true,imports:[AH,AB],template:
        '<baft-text-highlight text="می‌روم ۱۲۳" [query]="query()"/>'+
        '<baft-bulk-action-bar [selectedCount]="count()" [totalCount]="5" locale="en" [actions]="actions" (action)="archive($event)" (clear)="clearSelection()"/>'+
        '<button (click)="reset()">Reset</button><p id="message">{{message()}}</p>'})(class {
          actions=actions;count=signal(2);message=signal('');query=signal('میروم');
          archive(id){this.message.set(id);this.count.set(0);}
          clearSelection(){this.count.set(0);this.message.set('');}reset(){this.count.set(2);this.query.set('123');}});
      (async()=>{const app=await createApplication();for(const framework of ['React','Vue','Angular']){
        const host=document.createElement('section');host.id=framework;document.body.append(host);
        if(framework==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(ReactView)));}
        else if(framework==='Vue')createApp(VueView).mount(host);
        else {const view=createComponent(AngularView,{environmentInjector:app.injector,hostElement:host});app.attachView(view.hostView);app.tick();}}
        await nextTick();window.ready=true;})().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      for (const file of ['styles/tokens.css', 'styles/action-bar.css', 'styles/selection-highlights.css'])
        await page.addStyleTag({content: await readFile(file, 'utf8')});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework);
        await expect(host.locator('mark')).toHaveText('می‌روم');
        const archive = host.getByRole('button', {name: 'Archive'}), clear = host.getByRole('button', {name: 'Clear selection'});
        await expect(host.locator('[role=status]')).toHaveText('2 of 5 selected');
        await archive.click(); await expect(host.locator('#message')).toHaveText('archive');
        await expect(archive).toBeFocused(); await expect(archive).toHaveAttribute('aria-disabled', 'true');
        await expect(archive).toHaveAttribute('tabindex', '-1');
        await host.getByRole('button', {name: 'Reset'}).click(); await expect(archive).toBeEnabled();
        await clear.focus(); await page.keyboard.press('Enter');
        await expect(host.locator('[role=status]')).toHaveText('0 of 5 selected');
        await expect(clear).toBeFocused(); await expect(clear).toHaveAttribute('aria-disabled', 'true');
        await expect(archive).toBeDisabled();
        await clear.dispatchEvent('click'); await expect(host.locator('[role=status]')).toHaveText('0 of 5 selected');
        await host.getByRole('button', {name: 'Reset'}).click();
        await expect(host.locator('mark')).toHaveText('۱۲۳'); await expect(archive).toBeEnabled();
        await host.evaluate(el => {el.setAttribute('dir', 'rtl');});
        assert.equal(await host.locator('.bf-bulk-action-bar').evaluate(el => el.scrollWidth <= el.clientWidth), true);
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
