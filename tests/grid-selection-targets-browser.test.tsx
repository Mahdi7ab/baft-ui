import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import {browser, pressReferenceKey, withChromiumBrowser} from './helpers/reference-browser';

test('grid selection has a full-cell target without changing virtual row height', {skip: !browser && 'Set CHROME_BIN'}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-grid-targets-'));
  try {
    const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const compilation = performCompilation({rootNames: [resolve('angular/data-grid/ui-data-grid.component.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(compilation.diagnostics), '');
    const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')],
      stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler'; import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {UiDataGridComponent} from ${JSON.stringify(join(dir, 'angular/data-grid/ui-data-grid.component.js'))};
        import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
        import {BaftDataGrid as ReactGrid} from './react/data-grid';
        import {createApp, h, nextTick} from 'vue'; import {BaftDataGrid as VueGrid} from './vue/data/grid';
        let host, dispose, sync, changes;
        window.setupGrid = async (framework, virtual = false) => {
          dispose?.(); host?.remove(); host = document.createElement('div'); document.body.append(host); changes = [];
          const rows = Array.from({length: virtual ? 80 : 3}, (_, i) => ({id: i + 1}));
          const rowKey = r => r.id, columns = [{field: 'id', header: 'ID'}];
          const options = {rows, rowKey, columns, selectable: true, virtual: virtual ? {rowHeight: 24, viewportHeight: 96, overscan: 0} : undefined};
          if (framework === 'angular') {
            const app = await createApplication();
            const ref = createComponent(UiDataGridComponent, {environmentInjector: app.injector, hostElement: host});
            for (const [key, value] of Object.entries(options)) if (value !== undefined) ref.setInput(key, value);
            ref.setInput('variant', 'list');
            ref.instance.selection.subscribe(value => changes.push(value));
            app.attachView(ref.hostView); sync = () => app.tick(); dispose = () => app.destroy(); sync();
          } else if (framework === 'react') {
            const root = createRoot(host);
            flushSync(() => root.render(<ReactGrid {...options} onSelectionChange={v => changes.push(v)}/>));
            sync = () => flushSync(() => {}); dispose = () => root.unmount();
          } else {
            const app = createApp(() => h(VueGrid, {...options, onSelectionChange: v => changes.push(v)}));
            app.mount(host); sync = nextTick; dispose = () => app.unmount();
          }
          await sync();
        };
        window.gridState = async () => {
          await sync(); const labels = [...host.querySelectorAll('.bf-grid-checkbox')];
          const rect = el => {const r = el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}};
          return {labels: labels.slice(0, 3).map(rect), row: rect(host.querySelector('tbody tr')),
            checked: labels.slice(0, 3).map(el => el.querySelector('input').checked),
            mixed: labels[0].querySelector('input').indeterminate, changes: changes.length};
        };
        window.focusRow = () => host.querySelector('tbody input').focus();
      `}});
    const css = (await readFile('styles/tokens.css', 'utf8')) + (await readFile('styles/data-grid.css', 'utf8'));
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Emulation.setFocusEmulationEnabled', {enabled: true});
      await evaluate(`document.body.innerHTML = ''; const style = document.createElement('style'); style.textContent = ${JSON.stringify(css)}; document.head.append(style);`);
      await evaluate(bundle.outputFiles[0].text);
      const evaluateAsync = async (expression: string) => {
        const result = await send('Runtime.evaluate', {expression, awaitPromise: true, returnByValue: true});
        assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
        return result.result.value;
      };
      const state = () => evaluateAsync('window.gridState()');
      const clickEdge = async (r: {x: number; y: number; height: number}) => {
        const point = {x: r.x + 3, y: r.y + r.height / 2};
        await send('Input.dispatchMouseEvent', {type: 'mousePressed', ...point, button: 'left', clickCount: 1});
        await send('Input.dispatchMouseEvent', {type: 'mouseReleased', ...point, button: 'left', clickCount: 1});
      };
      for (const framework of ['angular', 'react', 'vue']) {
        await evaluateAsync(`window.setupGrid('${framework}')`);
        let s = await state();
        assert.ok(s.labels.every((r: any) => r.width >= 40 && r.height >= 40), framework);
        await clickEdge(s.labels[1]); s = await state();
        assert.deepEqual(s.checked, [false, true, false], framework);
        assert.equal(s.mixed, true, framework); assert.equal(s.changes, 1, framework);
        await clickEdge(s.labels[0]); s = await state();
        assert.deepEqual(s.checked, [true, true, true], framework);
        assert.equal(s.mixed, false, framework); assert.equal(s.changes, 2, framework);
        await evaluate('window.focusRow()'); await pressReferenceKey(send, ' '); s = await state();
        assert.deepEqual(s.checked, [false, false, true], framework);
        assert.equal(s.mixed, true, framework); assert.equal(s.changes, 3, framework);
        await evaluateAsync(`window.setupGrid('${framework}', true)`); s = await state();
        assert.ok(Math.abs(s.row.height - 24) <= 1, `${framework}: ${s.row.height}`);
        assert.ok(s.labels[1].height <= 24, framework);
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
