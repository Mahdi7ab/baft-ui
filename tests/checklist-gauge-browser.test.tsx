import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('checklists handle keyboard, mixed state and controlled updates in every adapter', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-checklist-gauge-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/checklist.ts', 'angular/gauge-chart.ts'].map(file => resolve(file)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    const source = (file: string) => JSON.stringify(resolve(file));
    const compiled = (file: string) => JSON.stringify(join(dir, 'angular', file + '.js'));
    await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import '@angular/compiler';
      import {createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {createElement} from 'react';
      import {flushSync} from 'react-dom';
      import {createRoot} from 'react-dom/client';
      import {createApp, h, reactive, nextTick} from 'vue';
      import {BaftChecklist as ReactList} from ${source('react/checklist.tsx')};
      import {BaftGaugeChart as ReactGauge} from ${source('react/gauge-chart.tsx')};
      import {BaftChecklist as VueList} from ${source('vue/checklist.ts')};
      import {BaftGaugeChart as VueGauge} from ${source('vue/gauge-chart.ts')};
      import {BaftChecklistComponent} from ${compiled('checklist')};
      import {BaftGaugeChartComponent} from ${compiled('gauge-chart')};
      (async () => {
        const app = await createApplication();
        const items = [{id:'a', label:'Address'}, {id:'b', label:'Pack'}, {id:'c', label:'Sent', disabled:true}];
        const props = {label:'Preparation', items, locale:'en'};
        const gauge = {label:'Delivery', value:50, target:80, locale:'en'};
        const state = {angular: {ids:['a'], accept:true, disabled:false}, react: {ids:['a'], accept:true, disabled:false},
          vue: reactive({ids:['a'], accept:true, disabled:false})};
        const requests = {angular:[], react:[], vue:[]};
        const change = (name, ids) => {requests[name].push(ids); if (state[name].accept) state[name].ids = ids;};
        const list = createComponent(BaftChecklistComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-list')});
        for (const [key, value] of Object.entries({...props, checkedIds:state.angular.ids})) list.setInput(key, value);
        list.instance.checkedIdsChange.subscribe(ids => {change('angular', ids); list.setInput('checkedIds', state.angular.ids); queueMicrotask(() => app.tick());});
        app.attachView(list.hostView);
        const chart = createComponent(BaftGaugeChartComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-gauge')});
        for (const [key, value] of Object.entries(gauge)) chart.setInput(key, value);
        app.attachView(chart.hostView);
        const root = createRoot(document.querySelector('#react'));
        function renderReact() {flushSync(() => root.render([
          createElement(ReactList, {key:'list', ...props, checkedIds:state.react.ids, disabled:state.react.disabled,
            onCheckedChange:ids => {change('react', ids); renderReact();}}),
          createElement(ReactGauge, {key:'gauge', ...gauge})]));}
        renderReact();
        createApp({render: () => h('div', [h(VueList, {...props, checkedIds:state.vue.ids, disabled:state.vue.disabled,
          'onUpdate:checkedIds':ids => change('vue', ids)}), h(VueGauge, gauge)])}).mount('#vue');
        app.tick();
        Object.assign(window, {requests, async flags(name, flags) {
          Object.assign(state[name], flags);
          if (name === 'angular') {list.setInput('disabled', state.angular.disabled); app.tick();}
          if (name === 'react') renderReact();
          await nextTick();
        }});
      })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'checklist', 'gauge-chart', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="en" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size: 280px}</style><main>
      <div id="angular"><div id="angular-list"></div><div id="angular-gauge"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('checklist fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.flags)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue']) {
        const host = '#' + name, all = host + ' .bf-checklist__all input', rows = host + ' .bf-checklist li input';
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        assert.equal(await evaluate(`document.querySelector('${all}').indeterminate`), true);
        assert.equal(await evaluate(`document.querySelectorAll('${rows}')[2].disabled`), true);
        await evaluate(`document.querySelector('${all}').focus()`);
        await pressReferenceKey(send, ' ');
        await waitFor(name + ' select all', async () => await evaluate(`document.querySelector('${all}').checked && !document.querySelector('${all}').indeterminate`) || undefined);
        assert.deepEqual(await evaluate(`window.requests.${name}[0]`), ['a', 'b']);
        await evaluate(`window.flags('${name}', {accept:false})`);
        await evaluate(`document.querySelectorAll('${rows}')[1].click()`);
        assert.equal(await evaluate(`document.querySelectorAll('${rows}')[1].checked`), true);
        await evaluate(`window.flags('${name}', {accept:true, disabled:true})`);
        assert.equal(await evaluate(`[...document.querySelectorAll('${host} .bf-checklist input')].every(el => el.matches(':disabled'))`), true);
        assert.equal(await evaluate(`document.querySelectorAll('${host} .bf-gauge__target').length`), 1);
        assert.match(await evaluate(`document.querySelector('${host} .bf-gauge').textContent`), /50.*80/s);
        assert.equal(await evaluate(`[...document.querySelectorAll('${host} .bf-checklist, ${host} .bf-gauge')].every(el => el.scrollWidth <= el.clientWidth + 1)`), true);
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
