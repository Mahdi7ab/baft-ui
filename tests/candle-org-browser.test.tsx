import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('candlestick and organization charts support keyboard, RTL and responsive layouts in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-candle-org-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/candlestick-chart.ts', 'angular/org-chart.ts'].map(file => resolve(file)),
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
      import {createApp, h, ref} from 'vue';
      import {BaftCandlestickChart as ReactCandle} from ${source('react/candlestick-chart.tsx')};
      import {BaftOrgChart as ReactOrg} from ${source('react/org-chart.tsx')};
      import {BaftCandlestickChart as VueCandle} from ${source('vue/candlestick-chart.ts')};
      import {BaftOrgChart as VueOrg} from ${source('vue/org-chart.ts')};
      import {BaftCandlestickChartComponent} from ${compiled('candlestick-chart')};
      import {BaftOrgChartComponent} from ${compiled('org-chart')};
      (async () => {
        const app = await createApplication();
        const values = Array.from({length:18}, (_, i) => ({date:'2026-05-' + String(i + 1).padStart(2,'0'),
          open:10, high:14, low:8, close:i % 3 === 0 ? 12 : i % 3 === 1 ? 9 : 10}));
        const nodes = [{id:'lead', name:'Lead', children:[
          {id:'design', name:'Design', children:[{id:'junior', name:'Junior', disabled:true}]},
          {id:'engineering', name:'Engineering'}]}];
        const candle = {label:'Prices', locale:'fa', dir:'rtl', values};
        const org = {label:'Team', locale:'fa', dir:'rtl', nodes, selectable:true};
        const requests = {angular:[], react:[], vue:[]};
        const chart = createComponent(BaftCandlestickChartComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-candle')});
        for (const [key, value] of Object.entries(candle)) chart.setInput(key, value);
        app.attachView(chart.hostView);
        const tree = createComponent(BaftOrgChartComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-org')});
        for (const [key, value] of Object.entries({...org, selectedId:'lead'})) tree.setInput(key, value);
        tree.instance.nodeSelect.subscribe(id => {requests.angular.push(id); tree.setInput('selectedId', id); queueMicrotask(() => app.tick());});
        app.attachView(tree.hostView);
        const root = createRoot(document.querySelector('#react'));
        function renderReact(selectedId = 'lead') {flushSync(() => root.render([
          createElement(ReactCandle, {key:'c', ...candle}), createElement(ReactOrg, {key:'o', ...org, selectedId,
            onNodeSelect:id => {requests.react.push(id); renderReact(id);}})]));}
        renderReact();
        createApp({setup() {const selected = ref('lead'); return () => h('div', [
          h(VueCandle, candle), h(VueOrg, {...org, selectedId:selected.value,
            onNodeSelect:id => {requests.vue.push(id); selected.value = id;}})]);}}).mount('#vue');
        app.tick();
        Object.assign(window, {requests, ready:true});
      })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'candlestick-chart', 'org-chart', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="fa" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:280px}</style><main>
      <div id="angular"><div id="angular-candle"></div><div id="angular-org"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('chart fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue']) {
        const host = '#' + name;
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const metrics = await evaluate(`(() => {
          const chart = document.querySelector('${host} .bf-candles__scroll');
          const body = document.querySelector('${host} .bf-candles__body').getBoundingClientRect();
          const candle = document.querySelector('${host} .bf-candles__candle').getBoundingClientRect();
          const org = document.querySelector('${host} .bf-org__scroll');
          return [chart.scrollWidth > chart.clientWidth, Math.abs(body.x + body.width / 2 - candle.x) < 1,
            org.scrollWidth <= org.clientWidth + 1, getComputedStyle(org.querySelector('ul')).display];
        })()`);
        assert.deepEqual(metrics, [true, true, true, 'grid'], name);
        await evaluate(`document.querySelector('${host} .bf-candles__scroll').focus()`);
        await pressReferenceKey(send, 'ArrowRight');
        await waitFor(name + ' chart scroll', async () => await evaluate(`document.querySelector('${host} .bf-candles__scroll').scrollLeft > 0`) || undefined);
        await evaluate(`document.querySelector('${host} .bf-candles summary').focus()`);
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate(`document.querySelector('${host} .bf-candles details').open`), true);
        assert.equal(await evaluate(`document.querySelectorAll('${host} .bf-candles tbody tr').length`), 18);
        const details = `${host} .bf-org details`;
        assert.deepEqual(await evaluate(`[...document.querySelectorAll('${details}')].map(el => el.open)`), [true, false]);
        await evaluate(`document.querySelectorAll('${host} .bf-org summary')[1].focus()`);
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate(`document.querySelectorAll('${details}')[1].open`), true);
        const cards = `${host} .bf-org__card`;
        assert.equal(await evaluate(`document.querySelectorAll('${cards}')[2].disabled`), true);
        await evaluate(`document.querySelectorAll('${cards}')[1].focus()`);
        await pressReferenceKey(send, ' ');
        await waitFor(name + ' selection', async () => await evaluate(`document.querySelectorAll('${cards}')[1].getAttribute('aria-pressed') === 'true'`) || undefined);
        assert.deepEqual(await evaluate(`window.requests.${name}`), ['design']);
        assert.equal(await evaluate(`document.querySelectorAll('${details}')[1].open`), true);
        await evaluate("document.querySelector('main').style.inlineSize = '900px'");
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} .bf-org__roots')).display`), 'flex');
        await send('Emulation.setEmulatedMedia', {features: [{name:'forced-colors', value:'active'}]});
        assert.equal(await evaluate(`getComputedStyle(document.querySelectorAll('${cards}')[1]).borderTopStyle`), 'solid');
        await send('Emulation.setEmulatedMedia', {features: []});
        await evaluate("document.querySelector('main').style.inlineSize = '280px'");
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
