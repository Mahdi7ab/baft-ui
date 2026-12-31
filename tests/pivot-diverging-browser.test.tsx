import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('pivot and diverging chart render responsive, accessible data in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-pivot-diverging-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/pivot-table.ts', 'angular/diverging-bar-chart.ts'].map(f => resolve(f)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    const source = (file: string) => JSON.stringify(resolve(file));
    const compiled = (file: string) => JSON.stringify(join(dir, 'angular', file + '.js'));
    await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import '@angular/compiler';
      import {createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {createElement, useState} from 'react';
      import {createRoot} from 'react-dom/client';
      import {flushSync} from 'react-dom';
      import {createApp, h, ref} from 'vue';
      import {BaftPivotTable as ReactPivot} from ${source('react/pivot-table.tsx')};
      import {BaftDivergingBarChart as ReactChart} from ${source('react/diverging-bar-chart.tsx')};
      import {BaftPivotTable as VuePivot} from ${source('vue/pivot-table.ts')};
      import {BaftDivergingBarChart as VueChart} from ${source('vue/diverging-bar-chart.ts')};
      import {BaftPivotTableComponent} from ${compiled('pivot-table')};
      import {BaftDivergingBarChartComponent} from ${compiled('diverging-bar-chart')};
      (async () => {
        const app = await createApplication(), change = {};
        const records = Array.from({length: 6}, (_,i) => ({row:'North',column:'Column '+i,value:i}));
        const values = [{label:'Loss',value:-20},{label:'Gain',value:10},{label:'Missing',value:null}];
        const common = {locale:'en',dir:'rtl'};
        const make = (component, host, props) => {
          const instance = createComponent(component,{environmentInjector:app.injector,hostElement:document.querySelector(host)});
          for (const [key,value] of Object.entries(props)) instance.setInput(key,value);
          app.attachView(instance.hostView); return instance;
        };
        const pivot = make(BaftPivotTableComponent,'#angular-pivot',{...common,label:'Orders',records});
        make(BaftDivergingBarChartComponent,'#angular-chart',{...common,label:'Change',values});
        change.angular = () => {pivot.setInput('records',[{row:'Bad',column:'X',value:Infinity}]); app.tick();};
        function ReactFixture() {
          const [data,setData] = useState(records); change.react = () => setData([{row:'Bad',column:'X',value:Infinity}]);
          return createElement('div',null,createElement(ReactPivot,{...common,label:'Orders',records:data}),
            createElement(ReactChart,{...common,label:'Change',values}));
        }
        flushSync(() => createRoot(document.querySelector('#react')).render(createElement(ReactFixture)));
        createApp({setup() {
          const data = ref(records); change.vue = () => {data.value=[{row:'Bad',column:'X',value:Infinity}];};
          return () => h('div',[h(VuePivot,{...common,label:'Orders',records:data.value}),
            h(VueChart,{...common,label:'Change',values})]);
        }}).mount('#vue');
        app.tick(); Object.assign(window,{change,ready:true});
      })().catch(error => {document.querySelector('output').textContent=String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'pivot-table', 'diverging-bar-chart', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="en" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:260px}</style><main>
      <div id="angular"><div id="angular-pivot"></div><div id="angular-chart"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('pivot fixture', async () => await evaluate(
        "document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
      for (const name of ['angular', 'react', 'vue']) {
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const host = '#' + name, region = host + ' .bf-pivot__scroll';
        await waitFor(name + ' scroll region', async () => await evaluate(
          `document.querySelector(${JSON.stringify(region)})?.getAttribute('role') === 'region'`) || undefined);
        const info = await evaluate(`(() => {
          const root=document.querySelector('${host}'), scroll=root.querySelector('.bf-pivot__scroll');
          const negative=root.querySelector('.bf-diverging__track [data-tone=negative]');
          const positive=root.querySelector('.bf-diverging__track [data-tone=positive]');
          return [scroll.scrollWidth > scroll.clientWidth, !!scroll.querySelector('tfoot'),
            scroll.querySelectorAll('thead th[scope=col]').length, negative.style.inlineSize, positive.style.inlineSize,
            negative.getBoundingClientRect().left > positive.getBoundingClientRect().left,
            getComputedStyle(negative).forcedColorAdjust, root.scrollWidth <= root.clientWidth + 1];
        })()`);
        assert.deepEqual(info, [true, true, 8, '50%', '25%', true, 'none', true], name);
        await evaluate(`document.querySelector(${JSON.stringify(region)}).focus()`);
        assert.equal(await evaluate(`document.activeElement.matches(${JSON.stringify(region)})`), true, name);
        await evaluate(`window.change.${name}()`);
        await waitFor(name + ' invalid data message', async () => await evaluate(
          `document.querySelector('${host} .bf-pivot [role=status]')?.textContent.includes('invalid')`) || undefined);
      }
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
