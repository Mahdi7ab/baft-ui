import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('outline navigation and range data disclosure work by keyboard across adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-outline-band-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/page-outline.ts', 'angular/range-band-chart.ts'].map(p => resolve(p)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {Component,createComponent,signal} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {BaftPageOutlineComponent as AngularOutline} from ${JSON.stringify(join(dir, 'angular/page-outline.js'))};
      import {BaftRangeBandChartComponent as AngularBand} from ${JSON.stringify(join(dir, 'angular/range-band-chart.js'))};
      import React,{useState} from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftPageOutline as ReactOutline} from './react/page-outline'; import {BaftRangeBandChart as ReactBand} from './react/range-band-chart';
      import {createApp,h,ref,nextTick} from 'vue'; import {BaftPageOutline as VueOutline} from './vue/page-outline';
      import {BaftRangeBandChart as VueBand} from './vue/range-band-chart';
      const items=[{id:'intro',label:'Introduction'},{id:'setup',label:'Setup'},{id:'config',label:'Configuration',depth:1}];
      const points=[{label:'Mon',low:1,high:4,value:2},{label:'Tue',low:2,high:5,value:3},{label:'Wed',low:null,high:null}];
      const follow=(c,set)=>{c.event.preventDefault();window.changes.push(c.id);set(c.id);};
      function ReactView(){const [active,set]=useState('intro');return React.createElement(React.Fragment,null,
        React.createElement(ReactOutline,{label:'Outline',locale:'en',items,activeId:active,onNavigate:c=>follow(c,set)}),
        React.createElement(ReactBand,{label:'Forecast',locale:'en',points}));}
      const VueView={setup(){const active=ref('intro');return ()=>h('div',[
        h(VueOutline,{label:'Outline',locale:'en',items,activeId:active.value,onNavigate:c=>follow(c,id=>active.value=id)}),
        h(VueBand,{label:'Forecast',locale:'en',points})]);}};
      const AngularView=Component({standalone:true,imports:[AngularOutline,AngularBand],template:
        '<baft-page-outline label="Outline" locale="en" [items]="items" [activeId]="active()" (navigate)="change($event)"/>'+
        '<baft-range-band-chart label="Forecast" locale="en" [points]="points"/>'})
        (class {items=items;points=points;active=signal('intro');change(c){follow(c,id=>this.active.set(id));}});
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
        const host = page.locator('#' + name), nav = host.getByRole('navigation', {name: 'Outline'});
        const config = nav.getByRole('link', {name: 'Configuration'});
        await expect(nav.getByRole('link', {name: 'Introduction'})).toHaveAttribute('aria-current', 'location');
        const before = await page.evaluate(() => (window as any).changes.length);
        await config.evaluate(el => {
          document.addEventListener('click', e => e.preventDefault(), {once: true});
          el.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, ctrlKey: true}));
        });
        assert.equal(await page.evaluate(() => (window as any).changes.length), before, 'Modified clicks keep native behavior');
        await config.focus(); await page.keyboard.press('Enter');
        await expect(config).toHaveAttribute('aria-current', 'location');
        await expect(nav.getByRole('link', {name: 'Setup'})).toHaveAttribute('data-ancestor', 'true');
        assert.deepEqual(await page.evaluate(() => (window as any).changes.slice(-1)), ['config']);
        assert.equal(await page.evaluate(() => (window as any).changes.length), before + 1);
        const details = host.locator('details'), summary = details.locator('summary');
        await summary.focus(); await page.keyboard.press('Space');
        await expect(details.getByRole('table')).toBeVisible();
        await expect(details.getByRole('row', {name: /Wed.*No data/})).toBeVisible();
        await page.keyboard.press('Enter'); await expect(details.getByRole('table')).toBeHidden();
      }
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 150});}
});
