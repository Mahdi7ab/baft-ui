import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const adapters = ['angular', 'react', 'vue'] as const;
const label = (adapter: string) => `Loading orders (${adapter})`;

test('loading bars expose named native progress and switch between known and unknown totals',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-loading-bar-'));
    try {
      const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const compilation = performCompilation({rootNames: [resolve('angular/shell/index.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(compilation.diagnostics), '');
      await build({bundle: true, outfile: join(dir, 'fixture.js'), nodePaths: [resolve('node_modules')],
        stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
          import '@angular/compiler';
          import {createApplication} from '@angular/platform-browser';
          import {createComponent} from '@angular/core';
          import {BaftLoadingBar as AngularBar} from ${JSON.stringify(join(dir, 'angular/shell/index.js'))};
          import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
          import {BaftLoadingBar as ReactBar} from './react/shell';
          import {createApp, h, shallowRef} from 'vue'; import {BaftLoadingBar as VueBar} from './vue/feedback';
          createApplication().then(app => {
            const host = id => document.getElementById(id);
            const angular = createComponent(AngularBar, {environmentInjector: app.injector, hostElement: host('angular')});
            angular.setInput('label', ${JSON.stringify(label('angular'))}); app.attachView(angular.hostView);
            const react = createRoot(host('react')), vue = shallowRef({});
            createApp({render: () => h(VueBar, {label: ${JSON.stringify(label('vue'))}, ...vue.value})}).mount(host('vue'));
            window.updateProgress = props => {
              for (const [key, value] of Object.entries(props)) angular.setInput(key, value);
              angular.changeDetectorRef.detectChanges();
              flushSync(() => react.render(<ReactBar label=${JSON.stringify(label('react'))} {...props}/>));
              vue.value = props;
            };
            window.updateProgress({});
          });
        `}});
      const html = join(dir, 'fixture.html');
      await writeFile(html, `<!doctype html><meta charset="utf-8">${adapters.map(a => `<div id="${a}"></div>`).join('')}<script src="fixture.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(html).href});
        await waitFor('three mounted native progress elements', async () =>
          await evaluate('document.querySelectorAll("progress").length === 3') || undefined);

        async function expectProgress(stage: string, value: number | null, max = 1) {
          for (const adapter of adapters) {
            const state = await evaluate(`(() => {
              const bar = document.querySelector('#${adapter} progress');
              return {native: bar instanceof HTMLProgressElement, value: bar.value, max: bar.max, position: bar.position,
                valueAttr: bar.getAttribute('value'), maxAttr: bar.getAttribute('max')};
            })()`);
            const context = `${adapter}: ${stage}`;
            assert.deepEqual([state.native, state.value, state.max, state.position],
              [true, value ?? 0, max, value === null ? -1 : value / max], context);
            if (value === null) assert.deepEqual([state.valueAttr, state.maxAttr], [null, null], context);
            else {
              // Native getters clamp on their own; also catch an out-of-range authored value.
              assert.notEqual(state.valueAttr, null, context);
              assert.equal(Number(state.valueAttr), value, context);
            }
          }
          const {nodes} = await send('Accessibility.getFullAXTree');
          const names = nodes.filter((n: any) => !n.ignored && n.role?.value === 'progressbar').map((n: any) => n.name?.value);
          assert.deepEqual(names.sort(), adapters.map(label).sort(), `${stage}: accessible progressbar names`);
        }
        const update = (props: string) => evaluate(`window.updateProgress(${props})`);
        await expectProgress('initial unknown', null);
        await update('{value: 0}'); await expectProgress('known zero with default max', 0);
        await update('{value: 0.25}'); await expectProgress('fractional default scale', 0.25);
        await update('{value: 3, max: 8}'); await expectProgress('partial custom total', 3, 8);
        await update('{value: 12, max: 8}'); await expectProgress('clamped complete', 8, 8);
        await update('{value: null, max: 8}'); await expectProgress('back to unknown', null);
        await update('{value: -1, max: 8}'); await expectProgress('clamped start', 0, 8);
        for (const value of ['undefined', 'NaN', 'Infinity']) {
          await update(`{value: ${value}, max: 8}`); await expectProgress(`unknown value ${value}`, null);
        }
        for (const max of ['0', '-2', 'NaN', 'Infinity']) {
          await update('{value: 3, max: 8}');
          await update(`{value: 3, max: ${max}}`); await expectProgress(`invalid max ${max}`, null);
        }
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}); }
  });
