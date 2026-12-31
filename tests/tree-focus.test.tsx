import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('controlled tree changes preserve nearby focus and selected styling across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-tree-focus-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/tree-view.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftTreeViewComponent as AngularTree} from ${JSON.stringify(join(dir, 'angular/tree-view.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftTreeView as ReactTree} from './react/tree-view';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftTreeView as VueTree} from './vue/navigation/tree-view';
      const nodes=[{id:'root',label:'Root',children:[{id:'child',label:'Child',children:[{id:'leaf',label:'Leaf'}]}]}];
      const initial=['root','child']; window.controls={};
      function ReactView(){const [expanded,set]=useState(initial);
        window.controls.React=ids=>flushSync(()=>set(ids));
        return React.createElement(ReactTree,{label:'Files',nodes,expandedIds:expanded,selectedId:'leaf'});}
      const VueView={setup(){const expanded=ref(initial);
        window.controls.Vue=async ids=>{expanded.value=ids;await nextTick();};
        return ()=>h(VueTree,{label:'Files',nodes,expandedIds:expanded.value,selectedId:'leaf'});}};
      (async()=>{const app=await createApplication();
        for(const name of ['React','Vue','Angular']){
          const host=document.createElement('section');host.id=name;document.body.append(host);
          if(name==='React'){const root=createRoot(host);flushSync(()=>root.render(React.createElement(ReactView)));}
          else if(name==='Vue')createApp(VueView).mount(host);
          else {const view=createComponent(AngularTree,{environmentInjector:app.injector,hostElement:host});
            for(const [key,value] of Object.entries({label:'Files',nodes,expandedIds:initial,selectedId:'leaf'}))view.setInput(key,value);
            app.attachView(view.hostView);app.tick();window.controls.Angular=ids=>{view.setInput('expandedIds',ids);app.tick();};}
        }await nextTick();window.ready=true;
      })().catch(e=>window.error=String(e.stack??e));
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.setContent('<!doctype html><html lang="en"><body><button id="outside">Outside</button></body></html>');
      await page.addStyleTag({content: await readFile(resolve('styles/tokens.css'), 'utf8')});
      const css = (await readFile(resolve('styles/tree-view.css'), 'utf8')).replace(/^@import.*$/gm, '');
      await page.addStyleTag({content: css});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      await page.keyboard.press('Tab');
      for (const name of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + name), item = (id: string) => host.locator(`[data-tree-id="${id}"]`);
        const row = item('leaf').locator(':scope > .bf-tree-row');
        await page.mouse.move(0, 0);
        const before = await row.evaluate(el => getComputedStyle(el).backgroundColor);
        await row.hover();
        const hover = await row.evaluate(el => getComputedStyle(el).backgroundColor);
        assert.notEqual(hover, before, name + ' selected hover remains distinct');
        assert.notEqual(await row.evaluate(el => getComputedStyle(el).borderInlineStartColor), 'rgba(0, 0, 0, 0)');
        await item('leaf').focus();
        await expect(row).toHaveCSS('outline-style', 'solid');
        const nativeKeys = await item('leaf').evaluate(el => [
          {key: 'ArrowDown', shiftKey: true}, {key: 'Home', ctrlKey: true}, {key: 'ArrowLeft', altKey: true},
          {key: 'Enter', isComposing: true}, {key: ' ', metaKey: true},
        ].map(options => ({allowed: el.dispatchEvent(new KeyboardEvent('keydown', {...options, bubbles: true, cancelable: true})),
          focused: document.activeElement === el})));
        assert.deepEqual(nativeKeys, Array.from({length: 5}, () => ({allowed: true, focused: true})), name + ' modified keys');
        await page.evaluate(name => (window as any).controls[name](['root']), name);
        await expect(item('child')).toBeFocused();
        await expect(item('child')).toHaveAttribute('tabindex', '0');
        await page.evaluate(name => (window as any).controls[name]([]), name);
        await expect(item('root')).toBeFocused();
        await page.evaluate(name => (window as any).controls[name](['root', 'child']), name);
        await item('leaf').focus();
        await page.locator('#outside').focus();
        await page.evaluate(name => (window as any).controls[name]([]), name);
        await expect(page.locator('#outside')).toBeFocused();
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
