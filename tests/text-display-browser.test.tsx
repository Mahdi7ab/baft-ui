import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('text disclosures work with keyboard and controlled state in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-text-display-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/text-display.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component, createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftExpandableTextComponent as AT, BaftRelativeTimeComponent as AR} from ${JSON.stringify(join(dir, 'angular/text-display.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, nextTick} from 'vue';
      import {BaftExpandableText as RT, BaftRelativeTime as RR} from './react';
      import {BaftExpandableText as VT, BaftRelativeTime as VR} from './vue';
      const text='one two three four', now=Date.UTC(2026,3,6,9,5);
      window.events=[];
      const AngularView=Component({standalone:true,imports:[AT,AR],template:
        '<baft-expandable-text [text]="text" [maxWords]="2" locale="en" />' +
        '<baft-expandable-text [text]="text" [maxWords]="2" locale="en" [expanded]="false" (expandedChange)="record($event)" />' +
        '<baft-expandable-text [text]="text" [maxWords]="2" locale="en" [defaultExpanded]="true" />' +
        '<baft-relative-time [value]="now-300000" [now]="now" locale="en" />'})(class {text=text;now=now;record(v){window.events.push(v);}});
      (async()=>{const app=await createApplication();
        for(const framework of ['React','Vue','Angular']) {
          const host=document.createElement('section');host.id=framework;document.body.append(host);
          if(framework==='React') {
            const root=createRoot(host);flushSync(()=>root.render(React.createElement(React.Fragment,null,
              React.createElement(RT,{text,maxWords:2,locale:'en'}),
              React.createElement(RT,{text,maxWords:2,locale:'en',expanded:false,onExpandedChange:v=>window.events.push(v)}),
              React.createElement(RT,{text,maxWords:2,locale:'en',defaultExpanded:true}),
              React.createElement(RR,{value:now-300000,now,locale:'en'}))));
          } else if(framework==='Vue') {
            createApp({render:()=>h('div',[h(VT,{text,maxWords:2,locale:'en'}),
              h(VT,{text,maxWords:2,locale:'en',expanded:false,'onUpdate:expanded':v=>window.events.push(v)}),
              h(VT,{text,maxWords:2,locale:'en',defaultExpanded:true}),h(VR,{value:now-300000,now,locale:'en'})])}).mount(host);
          } else {const view=createComponent(AngularView,{environmentInjector:app.injector,hostElement:host});
            app.attachView(view.hostView);app.tick();}
        }
        await nextTick(); window.ready=true;
      })().catch(e=>{window.error=String(e.stack??e);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 640}});
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.setContent('<!doctype html><html lang="en"><body></body></html>');
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).error);
      assert.equal(await page.evaluate(() => (window as any).error), undefined);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const host = page.locator('#' + framework), toggles = host.locator('.bf-expandable-text__toggle');
        await expect(toggles).toHaveCount(3);
        const toggle = toggles.nth(0), controlled = toggles.nth(1);
        const contentId = await toggle.getAttribute('aria-controls');
        assert.equal(await page.locator('[id="' + contentId + '"]').count(), 1);
        await toggle.focus(); await page.keyboard.press('Enter');
        await expect(toggle).toHaveAttribute('aria-expanded', 'true'); await expect(toggle).toBeFocused();
        await expect(host.locator('.bf-expandable-text__content').first()).toHaveText('one two three four');
        await page.keyboard.press('Space'); await expect(toggle).toHaveAttribute('aria-expanded', 'false');
        await controlled.click(); await expect(controlled).toHaveAttribute('aria-expanded', 'false');
        assert.equal(await page.evaluate(() => (window as any).events.at(-1)), true);
        await expect(toggles.nth(2)).toHaveAttribute('aria-expanded', 'true');
        await toggles.nth(2).click(); await expect(toggles.nth(2)).toHaveAttribute('aria-expanded', 'false');
        await expect(host.locator('time')).toHaveAttribute('datetime', '2026-04-06T09:00:00.000Z');
      }
      assert.deepEqual(errors, []);
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
