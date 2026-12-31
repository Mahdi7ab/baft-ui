import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('code copy feedback handles failures and changed source across frameworks', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-code-sync-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/code-block.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftCodeBlockComponent as AngularCode} from ${JSON.stringify(join(dir, 'angular/code-block.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftCodeBlock as ReactCode} from './react/code-block';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftCodeBlock as VueCode} from './vue/display/code-block';
      function ReactView(){const [code,setCode]=useState('first');
        return React.createElement(React.Fragment,null,React.createElement(ReactCode,{code,locale:'en'}),
          React.createElement('button',{onClick:()=>setCode('second')},'Change'));}
      const VueView={setup(){const code=ref('first');return ()=>h('div',[
        h(VueCode,{code:code.value,locale:'en'}),
        h('button',{onClick:()=>code.value='second'},'Change')]);}};
      const AngularView=Component({standalone:true,imports:[AngularCode],template:
        '<baft-code-block [code]="code()" locale="en"/><button (click)="code.set(next)">Change</button>'
      })(class {code=signal('first');next='second';});
      (async()=>{const app=await createApplication();for(const name of ['React','Vue','Angular']){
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
      await page.addScriptTag({content: `Object.defineProperty(navigator,'clipboard',{value:{writeText(text){
        window.copied=text;return new Promise((resolve,reject)=>window.pending={resolve,reject});
      }}});`});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const name of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + name);
        const copy = host.getByRole('button', {name: 'Copy code'}), status = host.locator('.bf-code-status');
        await copy.click();
        await expect(copy).toHaveAttribute('aria-disabled', 'true');
        await host.getByRole('button', {name: 'Change'}).click();
        await page.evaluate(() => (window as any).pending.resolve());
        await expect(status).toBeEmpty();
        await copy.click();
        await page.evaluate(() => (window as any).pending.reject());
        await expect(status).toContainText('Copy failed');
        const fallback = host.getByRole('textbox', {name: 'Source code for manual copying'});
        await expect(fallback).toHaveValue('second');
        await expect(fallback).toHaveAttribute('readonly', '');
        await fallback.focus();
        await fallback.selectText();
        await copy.click();
        await page.evaluate(() => (window as any).pending.resolve());
        await expect(status).toHaveText('Code copied.');
        await expect(fallback).toHaveCount(0);
        assert.equal(await page.evaluate(() => (window as any).copied), 'second');
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
