import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('keyboard focus stays visible in overflowing tabs without scrolling the page', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-tab-scroll-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/presentation/tabs.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createComponent} from '@angular/core'; import {createApplication} from '@angular/platform-browser';
      import {BaftTabsComponent as AB} from ${JSON.stringify(join(dir, 'angular/presentation/tabs.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, nextTick} from 'vue';
      import {BaftTabs as RB} from './react'; import {BaftTabs as VB} from './vue';
      const tabs=['One','Two','Three','Four'].map(label=>({label}));
      (async()=>{const app=await createApplication();
        for(const framework of ['React','Vue','Angular']) {
          const host=document.createElement('section');host.id=framework;document.body.append(host);
          if(framework==='React') {const root=createRoot(host);flushSync(()=>root.render(React.createElement(RB,{idPrefix:'react',tabs,selectedIndex:0})));}
          else if(framework==='Vue') {createApp({render:()=>h(VB,{idPrefix:'vue',tabs,selectedIndex:0})}).mount(host);}
          else {const view=createComponent(AB,{environmentInjector:app.injector,hostElement:host});
            view.setInput('idPrefix','angular');view.setInput('tabs',tabs);app.attachView(view.hostView);app.tick();}
        }
        await nextTick();window.ready=true;
      })().catch(e=>{window.error=String(e.stack??e);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addStyleTag({content: 'section{margin:20px 0 100px;width:240px}.bf-tabs{display:flex;overflow-x:auto;width:230px}.bf-tabs button{flex:0 0 145px}'});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), list = host.getByRole('tablist');
        for (const direction of ['ltr', 'rtl']) {
          await host.evaluate((node, dir) => {node.setAttribute('dir', dir);}, direction);
          const first = list.getByRole('tab').first(), last = list.getByRole('tab').last();
          await first.focus(); const before = await page.evaluate(() => window.scrollY);
          await page.keyboard.press('End'); await expect(last).toBeFocused();
          await expect.poll(() => list.evaluate(node => {
            const a = node.getBoundingClientRect(), b = document.activeElement!.getBoundingClientRect();
            return b.left >= a.left - 1 && b.right <= a.right + 1;
          })).toBe(true);
          assert.equal(await page.evaluate(() => window.scrollY), before, framework + ' ' + direction);
          await page.keyboard.press('Home'); await expect(first).toBeFocused();
        }
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
