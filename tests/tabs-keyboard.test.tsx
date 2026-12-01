import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

test('Tabs leave modified navigation keys to the browser or host', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-tabs-'));
  try {
    const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const compilation = performCompilation({rootNames: [resolve('angular/presentation/tabs.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(compilation.diagnostics), '');
    const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')],
      stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler'; import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {BaftTabsComponent} from ${JSON.stringify(join(dir, 'angular/presentation/tabs.js'))};
        import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
        import {BaftTabs as ReactTabs} from './react/presentation/tabs';
        import {createApp, h, nextTick} from 'vue'; import {BaftTabs as VueTabs} from './vue/navigation/presentation';
        window.exercise = async framework => {
          const host = document.createElement('div'); document.body.append(host);
          const changes = [], notify = i => changes.push(i);
          const props = {tabs: [{label: 'A'}, {label: 'B', disabled: true}, {label: 'C'}], idPrefix: framework};
          let tick = async () => {};
          if (framework === 'react') {
            flushSync(() => createRoot(host).render(<ReactTabs {...props} onSelectedIndexChange={notify} />));
          } else if (framework === 'angular') {
            const app = await createApplication();
            const ref = createComponent(BaftTabsComponent, {environmentInjector: app.injector, hostElement: host});
            app.attachView(ref.hostView); Object.entries(props).forEach(([k,v]) => ref.setInput(k,v));
            ref.instance.selectedIndex.subscribe(notify); app.tick(); tick = () => app.tick();
          } else {
            createApp(() => h(VueTabs, {...props, 'onUpdate:selectedIndex': notify})).mount(host); tick = nextTick;
          }
          const buttons = [...host.querySelectorAll('[role=tab]')]; buttons[0].focus();
          const results = [];
          for (const [key, modifiers] of [['ArrowLeft', {altKey:true}], ['End', {ctrlKey:true}],
            ['ArrowRight', {metaKey:true}], ['End', {shiftKey:true}], ['ArrowRight', {}]]) {
            const event = new KeyboardEvent('keydown', {key, ...modifiers, bubbles:true, cancelable:true});
            document.activeElement.dispatchEvent(event); await tick();
            results.push([event.defaultPrevented, buttons.indexOf(document.activeElement),
              buttons.findIndex(b => b.getAttribute('aria-selected') === 'true'), [...changes]]);
          }
          return results;
        };
      `}});
    await withChromiumBrowser(async ({send, evaluate}) => {
      await evaluate(bundle.outputFiles[0].text);
      for (const framework of ['react', 'angular', 'vue']) {
        const result = await send('Runtime.evaluate', {expression: `window.exercise('${framework}')`, awaitPromise: true, returnByValue: true});
        assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
        assert.deepEqual(result.result.value, [...Array(4).fill([false, 0, 0, []]), [true, 2, 2, [2]]], framework);
      }
    });
  } finally { await rm(dir, {recursive: true, force: true}); }
});
