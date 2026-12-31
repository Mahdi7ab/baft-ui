import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('agenda selection and treemap disclosure work in all adapters at narrow widths', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-agenda-treemap-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/agenda.ts', 'angular/treemap.ts'].map(file => resolve(file)),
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
      import {createApp, h, ref, nextTick} from 'vue';
      import {BaftAgenda as ReactAgenda} from ${source('react/agenda.tsx')};
      import {BaftTreemap as ReactTree} from ${source('react/treemap.tsx')};
      import {BaftAgenda as VueAgenda} from ${source('vue/agenda.ts')};
      import {BaftTreemap as VueTree} from ${source('vue/treemap.ts')};
      import {BaftAgendaComponent} from ${compiled('agenda')};
      import {BaftTreemapComponent} from ${compiled('treemap')};
      (async () => {
        const app = await createApplication();
        const events = [{id:'a', title:'Review', date:'2026-05-18', start:'09:00', end:'10:00'},
          {id:'b', title:'Planning', date:'2026-05-18'}, {id:'c', title:'Closed', date:'2026-05-19', disabled:true}];
        const nodes = [{id:'g', label:'Group', children:[{id:'x', label:'Design Operations', value:30}, {id:'y', label:'Code', value:50}]},
          {id:'z', label:'Operations', value:20}];
        const a = {label:'Agenda', locale:'fa', dir:'rtl', events, selectable:true};
        const t = {label:'Storage', locale:'fa', dir:'rtl', nodes};
        const requests = {angular:[], react:[], vue:[]};
        const agenda = createComponent(BaftAgendaComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-agenda')});
        for (const [key, value] of Object.entries({...a, selectedId:'a'})) agenda.setInput(key, value);
        agenda.instance.eventSelect.subscribe(id => {requests.angular.push(id); agenda.setInput('selectedId', id); queueMicrotask(() => app.tick());});
        app.attachView(agenda.hostView);
        const tree = createComponent(BaftTreemapComponent, {environmentInjector:app.injector, hostElement:document.querySelector('#angular-tree')});
        for (const [key, value] of Object.entries(t)) tree.setInput(key, value);
        app.attachView(tree.hostView);
        const root = createRoot(document.querySelector('#react'));
        function renderReact(selectedId = 'a') {flushSync(() => root.render([
          createElement(ReactAgenda, {key:'a', ...a, selectedId, onEventSelect:id => {requests.react.push(id); renderReact(id);}}),
          createElement(ReactTree, {key:'t', ...t})]));}
        renderReact();
        createApp({setup() {const selected = ref('a'); return () => h('div', [
          h(VueAgenda, {...a, selectedId:selected.value, onEventSelect:id => {requests.vue.push(id); selected.value = id;}}), h(VueTree, t)]);
        }}).mount('#vue');
        app.tick();
        Object.assign(window, {requests, ready:true});
      })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'agenda', 'treemap', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="fa" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size: 280px}</style><main>
      <div id="angular"><div id="angular-agenda"></div><div id="angular-tree"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('agenda fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue']) {
        const host = '#' + name;
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const buttons = host + ' .bf-agenda__event';
        assert.equal(await evaluate(`document.querySelectorAll('${buttons}')[2].disabled`), true);
        await evaluate(`document.querySelectorAll('${buttons}')[0].focus()`);
        await pressReferenceKey(send, ' ');
        await waitFor(name + ' selection', async () => await evaluate(`document.querySelectorAll('${buttons}')[0].getAttribute('aria-pressed') === 'true'`) || undefined);
        assert.deepEqual(await evaluate(`window.requests.${name}`), ['b']);
        assert.equal(await evaluate(`document.querySelectorAll('${buttons}')[1].getAttribute('aria-pressed')`), 'false');
        const summary = host + ' .bf-treemap summary';
        await evaluate(`document.querySelector('${summary}').focus()`);
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate(`document.querySelector('${host} .bf-treemap details').open`), true);
        assert.equal(await evaluate(`document.querySelectorAll('${host} .bf-treemap tbody tr').length`), 4);
        assert.equal(await evaluate(`[...document.querySelectorAll('${host} .bf-treemap__label')].filter(el => getComputedStyle(el).display !== 'none').length >= 2`), true);
        const label = await evaluate(`(() => {const text = [...document.querySelectorAll('${host} .bf-treemap__label > strong')]
          .find(el => el.textContent === 'Design Operations'); const tile = text.closest('.bf-treemap__tile');
          const box = text.getBoundingClientRect(), bounds = tile.getBoundingClientRect();
          return {checks:[box.width > 0, text.scrollWidth <= text.clientWidth + 1, text.scrollHeight <= text.clientHeight + 1,
            box.top >= bounds.top && box.bottom <= bounds.bottom], sizes:[text.clientWidth,text.scrollWidth,text.clientHeight,text.scrollHeight,
              bounds.width,bounds.height], display:getComputedStyle(text).display};})()`);
        assert.deepEqual(label.checks, [true, true, true, true], name + ' narrow tile label ' + JSON.stringify(label));
        const widths = await evaluate(`[...document.querySelectorAll('${host} .bf-agenda, ${host} .bf-treemap')].map(el => [el.className, el.clientWidth, el.scrollWidth])`);
        for (const [component, client, scroll] of widths) assert.ok(scroll <= client + 1, name + ' ' + component + ': ' + scroll + '/' + client);
        await send('Emulation.setEmulatedMedia', {features: [{name:'forced-colors', value:'active'}]});
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('${host} .bf-treemap__tile')).borderStyle`), 'solid');
        await send('Emulation.setEmulatedMedia', {features: []});
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
