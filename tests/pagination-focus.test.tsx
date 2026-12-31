import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('pagination retains keyboard focus at both boundaries across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-pagination-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/pagination.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createComponent} from '@angular/core'; import {createApplication} from '@angular/platform-browser';
      import {BaftPaginationComponent as AP} from ${JSON.stringify(join(dir, 'angular/pagination.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client';
      import {BaftPagination as RP} from './react/pagination';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftPagination as VP} from './vue/controls';
      window.changes={React:[],Vue:[],Angular:[]};
      function ReactView(){const [page,set]=useState(2);return React.createElement(RP,{page,totalPages:3,locale:'en',
        onPageChange:p=>{window.changes.React.push(p);set(p);}});}
      const VueView={setup(){const page=ref(2);return ()=>h(VP,{page:page.value,totalPages:3,locale:'en',
        onPageChange:p=>{window.changes.Vue.push(p);page.value=p;}});}};
      (async()=>{const app=await createApplication();for(const name of ['React','Vue','Angular']){
        const host=document.createElement('section');host.id=name;document.body.append(host);
        if(name==='React')createRoot(host).render(React.createElement(ReactView));
        else if(name==='Vue')createApp(VueView).mount(host);
        else {const view=createComponent(AP,{environmentInjector:app.injector,hostElement:host});
          for(const [key,value] of Object.entries({page:2,totalPages:3,locale:'en'}))view.setInput(key,value);
          view.instance.pageChange.subscribe(p=>{window.changes.Angular.push(p);view.setInput('page',p);app.tick();});
          app.attachView(view.hostView);app.tick();}}
        await nextTick();window.ready=true;})().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const name of ['React', 'Vue', 'Angular']) {
        const nav = page.locator('#' + name).getByRole('navigation'), next = nav.getByRole('button', {name: 'Next page'});
        const previous = nav.getByRole('button', {name: 'Previous page'});
        await next.focus(); await page.keyboard.press('Enter');
        await expect(nav.locator('[aria-current=page]')).toHaveText('3');
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
        await expect(next).toBeFocused(); await expect(next).toBeDisabled();
        await page.keyboard.press('Enter');
        await previous.focus(); await page.keyboard.press('Enter');
        await expect(nav.locator('[aria-current=page]')).toHaveText('2');
        await page.keyboard.press('Enter');
        await expect(nav.locator('[aria-current=page]')).toHaveText('1');
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
        await expect(previous).toBeFocused(); await expect(previous).toBeDisabled();
        await page.keyboard.press('Enter');
        assert.deepEqual(await page.evaluate(name => (window as any).changes[name], name), [3, 2, 1]);
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
