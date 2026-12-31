import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('tree selection and filter building work with keyboard and controlled state in every adapter', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-filter-tree-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/tree-select.ts', 'angular/filter-builder.ts'].map(f => resolve(f)),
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
      import {BaftTreeSelect as ReactTree} from ${source('react/tree-select.tsx')};
      import {BaftFilterBuilder as ReactFilter} from ${source('react/filter-builder.tsx')};
      import {BaftTreeSelect as VueTree} from ${source('vue/tree-select.ts')};
      import {BaftFilterBuilder as VueFilter} from ${source('vue/filter-builder.ts')};
      import {BaftTreeSelectComponent} from ${compiled('tree-select')};
      import {BaftFilterBuilderComponent} from ${compiled('filter-builder')};
      (async () => {
        const app = await createApplication(), events = {angular:[], react:[], vue:[]};
        const nodes = [{id:'root',label:'انبارها',children:[{id:'tehran',label:'تهران'},
          {id:'rasht',label:'رشت'},{id:'closed',label:'بسته',disabled:true}]}];
        const fields = [{id:'city',label:'شهر',type:'text'},{id:'count',label:'تعداد',type:'number'},
          {id:'state',label:'وضعیت',type:'choice',options:[{value:'open',label:'باز'}]}];
        const initial = {match:'all',rules:[]}, common = {label:'نمونه',locale:'fa',dir:'rtl'};
        const make = (component, selector, props) => {
          const instance = createComponent(component, {environmentInjector:app.injector,hostElement:document.querySelector(selector)});
          for (const [key,value] of Object.entries(props)) instance.setInput(key,value);
          app.attachView(instance.hostView); return instance;
        };
        const tree = make(BaftTreeSelectComponent, '#angular-tree', {...common,nodes,selectedId:'tehran'});
        const filter = make(BaftFilterBuilderComponent, '#angular-filter', {...common,fields,value:initial});
        const tick = () => queueMicrotask(() => app.tick());
        tree.instance.selectChange.subscribe(id => {events.angular.push(['tree',id]); tree.setInput('selectedId',id); tick();});
        filter.instance.valueChange.subscribe(value => {events.angular.push(['change',value]); filter.setInput('value',value); tick();});
        filter.instance.apply.subscribe(value => events.angular.push(['apply',value]));
        function ReactFixture() {
          const [selected,setSelected] = useState('tehran'), [value,setValue] = useState(initial);
          return createElement('div',null,
            createElement(ReactTree,{...common,nodes,selectedId:selected,onSelect:id => {events.react.push(['tree',id]); setSelected(id);}}),
            createElement(ReactFilter,{...common,fields,value,onChange:v => {events.react.push(['change',v]); setValue(v);},
              onApply:v => events.react.push(['apply',v])}));
        }
        flushSync(() => createRoot(document.querySelector('#react')).render(createElement(ReactFixture)));
        createApp({setup() {
          const selected = ref('tehran'), value = ref(initial);
          return () => h('div',null,[
            h(VueTree,{...common,nodes,selectedId:selected.value,onSelect:id => {events.vue.push(['tree',id]); selected.value=id;}}),
            h(VueFilter,{...common,fields,value:value.value,onValueChange:v => {events.vue.push(['change',v]); value.value=v;},
              onApply:v => events.vue.push(['apply',v])})]);
        }}).mount('#vue');
        app.tick(); Object.assign(window,{events,ready:true});
      })().catch(error => {document.querySelector('output').textContent=String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'tree-view', 'tree-select', 'filter-builder', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:280px}</style><main>
      <div id="angular"><div id="angular-tree"></div><div id="angular-filter"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('filter tree fixture', async () =>
        await evaluate("document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue'] as const) {
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const host = '#' + name, summary = host + ' summary', search = host + ' input[type=search]';
        const focus = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
        const wait = (description: string, expression: string) => waitFor(description, async () => await evaluate(expression) || undefined);
        const focused = (selector: string) => `document.activeElement.matches(${JSON.stringify(selector)})`;
        await focus(summary); await pressReferenceKey(send, 'Enter');
        await wait(name + ' disclosure', `document.querySelector(${JSON.stringify(host + ' details')}).open`);
        await focus(search); await send('Input.insertText', {text: 'رشت'});
        const leaf = host + ' [data-tree-id="rasht"]';
        await wait(name + ' search result', `!!document.querySelector(${JSON.stringify(leaf)}) &&
          !document.querySelector(${JSON.stringify(host + ' [data-tree-id="tehran"]')})`);
        assert.equal(await evaluate(`!!document.querySelector(${JSON.stringify(host + ' [data-tree-id="tehran"]')})`), false, name);
        await focus(leaf); await pressReferenceKey(send, 'Enter');
        await wait(name + ' selected and focused', `${focused(summary)} && document.querySelector(${JSON.stringify(summary)}).textContent.includes('رشت')`);
        assert.deepEqual(await evaluate(`window.events.${name}.filter(e => e[0] === 'tree')`), [['tree', 'rasht']], name);
        await pressReferenceKey(send, 'Enter'); await wait(name + ' reopened', `document.querySelector(${JSON.stringify(host + ' details')}).open`);
        await focus(search); await pressReferenceKey(send, 'Escape');
        await wait(name + ' escape focus', `${focused(summary)} && !document.querySelector(${JSON.stringify(host + ' details')}).open`);
        const add = host + ' [data-filter-add]', row = host + ' [data-filter-rule]', selects = row + ' select';
        await focus(add); await pressReferenceKey(send, 'Enter');
        await wait(name + ' added row focus', `${focused(row + ' select:first-of-type')} && !!document.querySelector(${JSON.stringify(row)})`);
        const setSelect = (selector: string, value: string) => evaluate(`(() => {const el=document.querySelector(${JSON.stringify(selector)});
          el.value=${JSON.stringify(value)}; el.dispatchEvent(new Event('change',{bubbles:true}));})()`);
        await setSelect(selects, 'count');
        const number = row + ' input[inputmode=decimal]';
        await wait(name + ' numeric field', `!!document.querySelector(${JSON.stringify(number)})`);
        await focus(number); await send('Input.insertText', {text: '۱۲٫۵'});
        await wait(name + ' normalized number', `document.querySelector(${JSON.stringify(number)}).value === '12.5'`);
        const apply = host + ' .bf-filter-builder__apply';
        await focus(apply); await pressReferenceKey(send, 'Enter');
        await wait(name + ' apply', `window.events.${name}.some(e => e[0] === 'apply')`);
        const applied = JSON.parse(await evaluate(`JSON.stringify(window.events.${name}.find(e => e[0] === 'apply')[1])`));
        assert.deepEqual(applied.rules[0], {id: 'rule-1', field: 'count', operator: 'eq', value: '12.5'}, name);
        await setSelect(selects, 'state');
        await wait(name + ' invalid choice', `document.querySelector(${JSON.stringify(apply)}).disabled`);
        assert.equal(await evaluate(`(() => {const field = document.querySelector(${JSON.stringify(row + ' select[aria-invalid=true]')});
          return !!field?.getAttribute('aria-describedby') && !!document.getElementById(field.getAttribute('aria-describedby'))?.textContent.trim();})()`), true, name);
        await setSelect(row + ' select[aria-invalid]', 'open');
        await wait(name + ' valid choice', `!document.querySelector(${JSON.stringify(apply)}).disabled`);
        await focus(row + ' button'); await pressReferenceKey(send, 'Enter');
        await wait(name + ' remove restores focus', `${focused(add)} && !document.querySelector(${JSON.stringify(row)})`);
        assert.equal(await evaluate(`document.querySelector('#${name}').scrollWidth <= document.querySelector('#${name}').clientWidth + 1`), true, name);
      }
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
