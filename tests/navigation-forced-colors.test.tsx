import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('forced colors distinguish selection, keyboard focus and disabled navigation across adapters', {
  skip: !browser && 'Set CHROME_BIN to run',
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-navigation-colors-'));
  try {
    const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const angularFiles = ['tabs', 'navigation'].map(name => resolve(`angular/presentation/${name}.ts`));
    assert.equal(formatDiagnostics(performCompilation({rootNames: angularFiles,
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}}).diagnostics), '');
    await build({bundle: true, outfile: join(dir, 'fixture.js'), nodePaths: [resolve('node_modules')],
      stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler';
        import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {BaftTabsComponent} from ${JSON.stringify(join(dir, 'angular/presentation/tabs.js'))};
        import {BaftStepbarComponent} from ${JSON.stringify(join(dir, 'angular/presentation/navigation.js'))};
        import React from 'react'; import {createRoot} from 'react-dom/client';
        import {BaftTabs} from './react/presentation/tabs'; import {BaftStepbar} from './react/presentation/navigation';
        import {createApp, h} from 'vue'; import * as vue from './vue/navigation/presentation';
        const items = [{label:'First'}, {label:'Current'}, {label:'Unavailable', disabled:true}];
        const tabs = {tabs:items, selectedIndex:1}, steps = {steps:items, selectedIndex:1};
        createRoot(document.querySelector('#react')).render(<><BaftTabs {...tabs} idPrefix="react"/><BaftStepbar {...steps}/></>);
        createApp({render: () => [h(vue.BaftTabs, {...tabs, idPrefix:'vue'}), h(vue.BaftStepbar, steps)]}).mount('#vue');
        createApplication().then(app => {
          for (const [component, inputs] of [[BaftTabsComponent, {...tabs, idPrefix:'angular'}], [BaftStepbarComponent, steps]]) {
            const host = document.createElement('div'); document.querySelector('#angular').append(host);
            const ref = createComponent(component, {environmentInjector:app.injector, hostElement:host});
            for (const [name,value] of Object.entries(inputs)) ref.setInput(name,value);
            app.attachView(ref.hostView); ref.changeDetectorRef.detectChanges();
          }
        });
      `}});
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html dir="rtl"><meta charset="utf-8">
      <link rel="stylesheet" href="${pathToFileURL(resolve('styles/tokens.css'))}">
      <link rel="stylesheet" href="${pathToFileURL(resolve('styles/presentation.css'))}">
      <div id="react"></div><div id="angular"></div><div id="vue"></div><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      await waitFor('all six navigation controls', async () =>
        await evaluate('document.querySelectorAll("button").length === 18 && document.readyState === "complete"') || undefined);
      assert.equal(await evaluate('getComputedStyle(document.querySelector("[aria-selected=true]")).textDecorationLine'), 'none');
      await send('Emulation.setEmulatedMedia', {features: [{name: 'forced-colors', value: 'active'}]});
      assert.equal(await evaluate('matchMedia("(forced-colors: active)").matches'), true);
      // Enter keyboard modality before moving focus to each control under test.
      await pressReferenceKey(send, 'Tab');
      for (const adapter of ['react', 'angular', 'vue']) {
        for (const component of ['bf-tabs', 'bf-stepbar']) {
          const result = await evaluate(`(() => {
            const [idle, current, disabled] = document.querySelectorAll('#${adapter} .${component} button');
            current.focus();
            const selected = getComputedStyle(current), unavailable = getComputedStyle(disabled);
            const probe = document.createElement('span'); document.body.append(probe);
            probe.style.color = 'GrayText'; const gray = getComputedStyle(probe).color;
            probe.style.color = 'Highlight'; const highlight = getComputedStyle(probe).color; probe.remove();
            return [getComputedStyle(idle).textDecorationLine, selected.textDecorationLine,
              current.matches(':focus-visible'), selected.outlineStyle, parseFloat(selected.outlineWidth) >= 2,
              selected.outlineColor === highlight, disabled.disabled, unavailable.opacity, unavailable.color === gray];
          })()`);
          assert.deepEqual(result, ['none', 'underline', true, 'solid', true, true, true, '1', true], `${adapter} ${component}`);
        }
      }
    });
  } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}); }
});
