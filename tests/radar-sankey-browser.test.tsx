import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';
import {luminance} from './helpers/form-danger';

test('radar and flow charts support RTL, keyboard data tables and forced colors in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-radar-flow-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/radar-chart.ts', 'angular/sankey-chart.ts'].map(file => resolve(file)),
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
      import {createApp, h} from 'vue';
      import {BaftRadarChart as ReactRadar} from ${source('react/radar-chart.tsx')};
      import {BaftSankeyChart as ReactFlow} from ${source('react/sankey-chart.tsx')};
      import {BaftRadarChart as VueRadar} from ${source('vue/radar-chart.ts')};
      import {BaftSankeyChart as VueFlow} from ${source('vue/sankey-chart.ts')};
      import {BaftRadarChartComponent} from ${compiled('radar-chart')};
      import {BaftSankeyChartComponent} from ${compiled('sankey-chart')};
      (async () => {
        const app = await createApplication();
        const radar = {label:'Metrics', locale:'fa', dir:'rtl', axes:['A','B','C','D'],
          series:[{label:'One', values:[100,80,60,40]}, {label:'Two', values:[50,60,80,90]}]};
        const flow = {label:'Flow', locale:'fa', dir:'rtl', sources:[{id:'a',label:'A'},{id:'b',label:'B'}],
          targets:[{id:'x',label:'X'},{id:'y',label:'Y'}], links:[{source:'a',target:'x',value:40},
          {source:'a',target:'y',value:20},{source:'b',target:'y',value:40}]};
        for (const [component, props, host] of [[BaftRadarChartComponent, radar, '#angular-radar'], [BaftSankeyChartComponent, flow, '#angular-flow']]) {
          const instance = createComponent(component, {environmentInjector:app.injector, hostElement:document.querySelector(host)});
          for (const [key, value] of Object.entries(props)) instance.setInput(key, value);
          app.attachView(instance.hostView);
        }
        const root = createRoot(document.querySelector('#react'));
        flushSync(() => root.render([createElement(ReactRadar, {key:'r', ...radar}), createElement(ReactFlow, {key:'f', ...flow})]));
        createApp({setup: () => () => h('div', [h(VueRadar, radar), h(VueFlow, flow)])}).mount('#vue');
        app.tick(); Object.assign(window, {ready:true});
      })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'radar-chart', 'sankey-chart', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="fa" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:220px}</style><main><div id="angular"><div id="angular-radar"></div><div id="angular-flow"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('flow fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue']) {
        const host = '#' + name;
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const metrics = await evaluate(`(() => {
          const flow = document.querySelector('${host} .bf-flow__scroll');
          const svg = document.querySelector('${host} .bf-flow__plot');
          const diagram = document.querySelector('${host} .bf-flow__diagram').getBoundingClientRect();
          const labelsFit = [...document.querySelectorAll('${host} .bf-flow__label')].every(el => {
            const rect = el.getBoundingClientRect(); return rect.top >= diagram.top - 1 && rect.bottom <= diagram.bottom + 1;
          });
          return [document.querySelectorAll('${host} .bf-radar__series').length,
            document.querySelectorAll('${host} .bf-flow__ribbon').length,
            flow.scrollWidth > flow.clientWidth, getComputedStyle(svg).transform.startsWith('matrix(-1'),
            labelsFit, Math.abs(svg.getBoundingClientRect().height - diagram.height) < 1];
        })()`);
        assert.deepEqual(metrics, [2, 3, true, true, true, true], name);
        for (const theme of ['light', 'dark']) {
          const colors = await evaluate(`(() => {
            document.documentElement.dataset.theme = '${theme}';
            const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
            const ctx = canvas.getContext('2d', {willReadFrequently:true});
            const surface = getComputedStyle(document.documentElement).getPropertyValue('--ui-surface').trim();
            const pixel = () => 'rgb(' + [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).join(',') + ')';
            const samples = [...document.querySelectorAll('${host} .bf-radar__series, ${host} .bf-radar__grid, ${host} .bf-radar__plot text, ${host} .bf-flow__ribbon')].map(el => {
              const style = getComputedStyle(el); ctx.globalAlpha = 1; ctx.fillStyle = surface; ctx.fillRect(0, 0, 1, 1);
              const background = pixel(); ctx.globalAlpha = el.classList.contains('bf-flow__ribbon') ? Number(style.fillOpacity) : 1;
              const isText = el.tagName.toLowerCase() === 'text';
              ctx.fillStyle = el.classList.contains('bf-flow__ribbon') || isText ? style.fill : style.stroke;
              ctx.fillRect(0, 0, 1, 1); return [pixel(), background, isText ? 4.5 : 3];
            }); return samples;
          })()`);
          for (const [foreground, background, minimum] of colors) {
            const [low, high] = [foreground, background].map(luminance).sort((a, b) => a - b);
            assert.ok((high + .05) / (low + .05) >= Number(minimum), name + ' ' + theme + ' chart contrast');
          }
        }
        for (const chart of ['.bf-radar', '.bf-flow']) {
          await evaluate(`document.querySelector('${host} ${chart} summary').focus()`);
          await pressReferenceKey(send, 'Enter');
          assert.equal(await evaluate(`document.querySelector('${host} ${chart} details').open`), true);
          assert.equal(await evaluate(`document.querySelectorAll('${host} ${chart} tbody tr').length`), chart === '.bf-radar' ? 4 : 3);
        }
        await send('Emulation.setEmulatedMedia', {features: [{name:'forced-colors', value:'active'}]});
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} .bf-radar__series')).fill`), 'none');
        await send('Emulation.setEmulatedMedia', {features: []});
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
