import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

test('Tabs preserve browser keys and reveal externally selected tabs in both directions', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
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
        import {createApp, h, nextTick, ref} from 'vue'; import {BaftTabs as VueTabs} from './vue/navigation/presentation';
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
        window.exerciseOverflow = async (framework, direction) => {
          const host = document.createElement('div');
          host.style.cssText = 'width:220px;direction:' + direction;
          document.body.append(host);
          const tabs = Array.from({length:9}, (_, i) => ({label:'Section ' + (i + 1)}));
          const props = {tabs, idPrefix: 'overflow-' + framework + direction};
          let update, destroy;
          if (framework === 'react') {
            const root = createRoot(host);
            update = async index => flushSync(() => root.render(<ReactTabs {...props} selectedIndex={index} />));
            destroy = () => root.unmount();
            await update(8);
          } else if (framework === 'angular') {
            const app = await createApplication();
            const ref = createComponent(BaftTabsComponent, {environmentInjector: app.injector, hostElement: host});
            app.attachView(ref.hostView);
            Object.entries({...props, selectedIndex:8}).forEach(([key, value]) => ref.setInput(key, value));
            app.tick();
            update = async index => {ref.setInput('selectedIndex', index); app.tick();};
            destroy = () => {ref.destroy(); app.destroy();};
          } else {
            const selected = ref(8);
            const app = createApp(() => h(VueTabs, {...props, selectedIndex:selected.value}));
            app.mount(host);
            update = async index => {selected.value = index; await nextTick();};
            destroy = () => app.unmount();
          }
          const frames = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          await frames();
          const list = host.querySelector('[role=tablist]');
          const inspect = () => {
            const a = list.getBoundingClientRect(), b = list.querySelector('[aria-selected=true]').getBoundingClientRect();
            return {visible: b.left >= a.left - 1 && b.right <= a.right + 1, scroll: list.scrollLeft,
              page: [window.scrollX, window.scrollY]};
          };
          const results = [inspect()];
          await update(0); await frames(); results.push(inspect());
          await update(8); await frames(); results.push(inspect());
          list.style.overflowAnchor = 'none';
          list.querySelector('[role=tab]').style.width = '200px';
          await frames(); results.push(inspect());
          list.scrollLeft = 0; await frames(); results.push(inspect());
          host.style.width = '150px'; await frames(); results.push(inspect());
          destroy(); host.remove();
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
      const css = (await Promise.all(['styles/tokens.css', 'styles/presentation.css'].map(path => readFile(path, 'utf8')))).join('\n');
      await evaluate(`document.head.appendChild(Object.assign(document.createElement('style'), {textContent:${JSON.stringify(css)}})); void 0`);
      for (const framework of ['react', 'angular', 'vue']) for (const direction of ['ltr', 'rtl']) {
        const result = await send('Runtime.evaluate', {expression: `window.exerciseOverflow('${framework}', '${direction}')`,
          awaitPromise: true, returnByValue: true});
        assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
        const states = result.result.value as {visible: boolean; scroll: number; page: number[]}[];
        assert.deepEqual(states.map(s => s.visible), [true, true, true, true, false, true], `${framework} ${direction}`);
        assert.ok(Math.abs(states[0].scroll) > 0 && Math.abs(states[2].scroll) > 0, 'selected tab scrolls into view');
        assert.equal(states[4].scroll, 0, 'manual scrolling remains available');
        for (const state of states) assert.deepEqual(state.page, states[0].page, 'only the tab list scrolls');
      }
    });
  } finally { await rm(dir, {recursive: true, force: true}); }
});
