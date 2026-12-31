import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('long multi-select lists stay usable and preserve selections while searching in all adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-multiselect-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/fields/multiselect.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const bundle = await build({bundle: true, write: false, nodePaths: [resolve('node_modules')],
        define: {'process.env.NODE_ENV': '"production"'}, stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
          import '@angular/compiler';
          import {createApplication} from '@angular/platform-browser';
          import {createComponent} from '@angular/core';
          import {BaftMultiSelectComponent} from ${JSON.stringify(join(dir, 'angular/fields/multiselect.js'))};
          import React, {useState} from 'react';
          import {createRoot} from 'react-dom/client';
          import {BaftMultiSelect as ReactSelect} from './react/fields';
          import {createApp, h, ref} from 'vue';
          import {BaftMultiSelect as VueSelect} from './vue/forms';
          const options = Array.from({length: 40}, (_, key) => ({key, label: 'کالا ' + key.toLocaleString('fa-IR'), group: 'گروه', disabled: key === 13}));
          const props = {label: 'Items', options};
          const locale = ref('en'), values = ref([0]), disabled = ref(false);
          function ReactField() {
            const [value, setValue] = useState([0]); const [lang, setLang] = useState('en');
            const [inactive, setInactive] = useState(false);
            window.changeReactLocale = setLang;
            window.changeReactDisabled = setInactive;
            return <ReactSelect {...props} locale={lang} disabled={inactive} value={value} onChange={setValue}/>;
          }
          createRoot(document.querySelector('#react')).render(<ReactField/>);
          createApp({render: () => h(VueSelect, {...props, locale: locale.value, disabled: disabled.value, modelValue: values.value,
            'onUpdate:modelValue': value => values.value = value})}).mount('#vue');
          createApplication().then(app => {
            const field = createComponent(BaftMultiSelectComponent, {hostElement: document.querySelector('#angular'), environmentInjector: app.injector});
            for (const [k,v] of Object.entries({...props, locale: 'en'})) field.setInput(k,v);
            field.instance.writeValue([0]); app.attachView(field.hostView); app.tick();
            window.switchLocale = () => {field.setInput('locale','fa'); app.tick(); locale.value = 'fa'; window.changeReactLocale('fa');};
            window.setAllDisabled = value => {
              field.instance.setDisabledState(value); app.tick(); disabled.value = value; window.changeReactDisabled(value);
            };
            window.setAngularInputDisabled = value => {field.setInput('disabled', value); app.tick();};
            document.querySelector('#ready').textContent = 'ready';
          });
        `}});
      const chrome = await chromium.launch({executablePath: browser});
      try {
        const page = await chrome.newPage({viewport: {width: 320, height: 640}});
        await page.setContent('<!doctype html><html lang="en"><body>' + ['angular', 'react', 'vue'].map(id =>
          `<button id="before-${id}">Before</button><div id="${id}"></div><button id="after-${id}">After</button>`).join('') +
          '<output id="ready"></output></body></html>');
        await page.addStyleTag({path: resolve('styles/tokens.css')});
        await page.addStyleTag({path: resolve('styles/fields.css')});
        await page.addScriptTag({content: bundle.outputFiles[0].text});
        await expect(page.locator('#ready')).toHaveText('ready');
        for (const id of ['angular', 'react', 'vue']) {
          const host = page.locator('#' + id), group = host.getByRole('group', {name: 'Options'});
          const count = host.locator('.bf-option-count');
          await expect(count).toHaveText('1 selected');
          assert.ok(await group.evaluate(el => el.scrollHeight > el.clientHeight), `${id} list should scroll`);
          await group.focus(); await group.press('ArrowDown');
          await expect.poll(() => group.evaluate(el => el.scrollTop)).toBeGreaterThan(0);
          const search = host.getByRole('searchbox');
          await search.fill('كالا ١٢');
          await expect(host.getByRole('checkbox')).toHaveCount(1);
          await host.getByRole('button', {name: 'Select results'}).click();
          await expect(count).toHaveText('2 selected');
          await search.fill('missing');
          await expect(host.getByText('No results found')).toBeVisible();
          await expect(count).toHaveText('2 selected');
          await search.fill('');
          await expect(host.getByRole('checkbox', {name: 'کالا ۱۳'})).toBeDisabled();
          await expect(host.getByRole('checkbox', {name: 'کالا ۱۲'})).toBeChecked();
        }
        await page.evaluate(() => (window as any).switchLocale());
        for (const id of ['angular', 'react', 'vue']) {
          const host = page.locator('#' + id);
          await expect(host.locator('.bf-option-count')).toHaveText('۲ مورد انتخاب شده');
          await expect(host.getByRole('group', {name: 'گزینه‌ها'})).toBeVisible();
        }
        await page.evaluate(() => (window as any).setAllDisabled(true));
        for (const id of ['angular', 'react', 'vue']) {
          const group = page.locator(`#${id} .bf-option-results`);
          await expect(group).toHaveAttribute('aria-disabled', 'true');
          await expect(group).toHaveAttribute('tabindex', '-1');
          await page.locator(`#before-${id}`).focus(); await page.keyboard.press('Tab');
          await expect(page.locator(`#after-${id}`)).toBeFocused();
        }
        await page.evaluate(() => (window as any).setAllDisabled(false));
        for (const id of ['angular', 'react', 'vue']) {
          const group = page.locator(`#${id} .bf-option-results`);
          await expect(group).not.toHaveAttribute('aria-disabled');
          await expect(group).toHaveAttribute('tabindex', '0');
          await group.focus(); await expect(group).toBeFocused();
        }
        await page.evaluate(() => (window as any).setAngularInputDisabled(true));
        await expect(page.locator('#angular .bf-option-results')).toHaveAttribute('tabindex', '-1');
        await page.evaluate(() => (window as any).setAngularInputDisabled(false));
        await expect(page.locator('#angular .bf-option-results')).toHaveAttribute('tabindex', '0');
      } finally { await chrome.close(); }
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5}); }
  });
