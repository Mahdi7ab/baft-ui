import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {test} from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {chromium, expect} from '@playwright/test';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('compact components support keyboard, bounds, form data, RTL and clipboard feedback in each adapter',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-compact-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: ['sparkline', 'number-stepper', 'copy-button'].map(id => resolve('angular', id + '.ts')),
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createComponent} from '@angular/core';
        import {createApplication} from '@angular/platform-browser';
        import {createElement as el, useState} from 'react';
        import {createRoot} from 'react-dom/client';
        import {createApp, h, ref} from 'vue';
        import {BaftSparkline as RS} from './react/sparkline';
        import {BaftNumberStepper as RN} from './react/number-stepper';
        import {BaftCopyButton as RC} from './react/copy-button';
        import {BaftSparkline as VS} from './vue/display/sparkline';
        import {BaftNumberStepper as VN} from './vue/number-stepper';
        import {BaftCopyButton as VC} from './vue/display/copy-button';
        import {BaftSparklineComponent as AS} from ${JSON.stringify(join(dir, 'angular/sparkline.js'))};
        import {BaftNumberStepperComponent as AN} from ${JSON.stringify(join(dir, 'angular/number-stepper.js'))};
        import {BaftCopyButtonComponent as AC} from ${JSON.stringify(join(dir, 'angular/copy-button.js'))};
        (async () => {
          const spark = {label: 'Visits', values: [1, null, 3], locale: 'en'};
          const quantity = {label: 'Quantity', min: 0, max: 2, step: 1, name: 'quantity', locale: 'en'};
          const copy = {text: 'ORD-1042', label: 'Copy ID', locale: 'en'};
          Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: async text => {
            if (window.clipboardMode === 'fail') throw Error('denied');
            window.copied.push(text);
            if (window.clipboardMode === 'pending') await new Promise(resolve => {window.finishCopy = resolve;});
          }}});
          window.copied = []; window.clipboardMode = 'success';
          function ReactApp() {
            const [value, setValue] = useState(0);
            return [el(RS, {...spark, key: 's'}), el(RN, {...quantity, value, onValueChange: setValue, key: 'n'}), el(RC, {...copy, key: 'c'})];
          }
          createRoot(document.querySelector('#react')).render(el(ReactApp));
          const value = ref(0);
          createApp({render: () => h('div', [h(VS, spark), h(VN, {...quantity, modelValue: value.value,
            'onUpdate:modelValue': next => {value.value = next;}}), h(VC, copy)])}).mount('#vue');
          const app = await createApplication();
          function mount(type, selector, props) {
            const component = createComponent(type, {environmentInjector: app.injector, hostElement: document.querySelector(selector)});
            for (const [key, val] of Object.entries(props)) component.setInput(key, val);
            app.attachView(component.hostView);
            return component;
          }
          mount(AS, '#angular .spark', spark);
          const stepper = mount(AN, '#angular .stepper', {...quantity, value: 0});
          stepper.instance.valueChange.subscribe(next => {stepper.setInput('value', next); app.tick();});
          mount(AC, '#angular .copy', copy);
          app.tick();
          document.querySelector('form').addEventListener('submit', event => {event.preventDefault(); window.submitted = true;});
          window.ready = true;
        })().catch(error => {document.querySelector('#error').textContent = String(error.stack ?? error);});
      `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
      for (const name of ['tokens', 'compact-components']) await copyFile(resolve(`styles/${name}.css`), join(dir, `${name}.css`));
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><html lang="en" dir="rtl"><meta charset="utf-8">
        <link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="compact-components.css">
        <form><div id="react"></div><div id="angular"><div class="spark"></div><div class="stepper"></div><div class="copy"></div></div><div id="vue"></div></form>
        <pre id="error"></pre><script src="fixture.js"></script>`);
      const chrome = await chromium.launch({executablePath: browser});
      try {
        const page = await chrome.newPage({viewport: {width: 320, height: 640}});
        await page.goto(pathToFileURL(html).href);
        await page.waitForFunction(() => (window as any).ready || document.querySelector('#error')?.textContent);
        assert.equal(await page.locator('#error').textContent(), '');
        for (const adapter of ['react', 'angular', 'vue']) {
          const root = page.locator('#' + adapter);
          const decrease = root.getByRole('button', {name: 'Decrease Quantity'});
          const increase = root.getByRole('button', {name: 'Increase Quantity'});
          const output = root.locator('.bf-stepper-controls output');
          await expect(decrease).toHaveAttribute('aria-disabled', 'true');
          await decrease.evaluate((button: HTMLButtonElement) => button.click());
          await expect(output).toHaveText('0');
          await increase.focus();
          await page.keyboard.press('Space');
          await expect(output).toHaveText('1');
          await page.keyboard.press('Enter');
          await expect(output).toHaveText('2');
          await expect(increase).toBeFocused();
          await expect(increase).toHaveAttribute('aria-disabled', 'true');
          await increase.evaluate((button: HTMLButtonElement) => button.click());
          await expect(output).toHaveText('2');
          assert.equal(await root.locator('input[name=quantity]').inputValue(), '2');
          await decrease.click();
          await expect(output).toHaveText('1');
          assert.equal(await root.locator('.bf-sparkline path').getAttribute('d'), 'M3 41 M157 3');
          assert.match(await root.locator('.bf-compact-sr').textContent() ?? '', /Latest 3, minimum 1, maximum 3/);
          assert.match(await root.locator('.bf-sparkline svg').evaluate(svg => getComputedStyle(svg).transform), /matrix\(-1/);
          const copy = root.getByRole('button', {name: 'Copy ID'});
          const status = root.locator('.bf-copy-status');
          await page.evaluate(() => {(window as any).clipboardMode = 'success';});
          await copy.click();
          await expect(status).toHaveText('Text copied.');
          await page.evaluate(() => {(window as any).clipboardMode = 'fail';});
          await copy.click();
          await expect(status).toHaveText('Copy failed. Select the text to copy it manually.');
          await expect(root.getByRole('textbox', {name: 'Text for manual copying'})).toHaveValue('ORD-1042');
          await page.evaluate(() => {(window as any).clipboardMode = 'pending';});
          await copy.click();
          await expect(copy).toHaveAttribute('aria-busy', 'true');
          await copy.evaluate((button: HTMLButtonElement) => button.click());
          await page.evaluate(() => {(window as any).finishCopy();});
          await expect(status).toHaveText('Text copied.');
          const fits = await root.locator('.bf-number-stepper').evaluate(stepper => {
            const html = document.documentElement, container = stepper.parentElement!;
            html.style.fontSize = '200%'; container.style.maxInlineSize = '160px';
            const bounds = stepper.getBoundingClientRect();
            const inside = [...stepper.querySelectorAll('span, button, output, .bf-stepper-controls')].every(node => {
              const rect = node.getBoundingClientRect();
              return rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1;
            });
            html.style.fontSize = ''; container.style.maxInlineSize = '';
            return inside;
          });
          assert.equal(fits, true, adapter + ' stepper fits at 200% text size');
        }
        assert.equal(await page.evaluate(() => (window as any).submitted), undefined);
        assert.deepEqual(await page.evaluate(() => (window as any).copied), Array(6).fill('ORD-1042'));
      } finally { await chrome.close(); }
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}); }
  });
