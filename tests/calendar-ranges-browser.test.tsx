import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('calendar and range controls work with keyboard, bounds and forms in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-range-browser-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/calendar/index.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import * as ng from ${JSON.stringify(join(dir, 'angular/calendar/index.js'))};
      import React from 'react';
      import {createRoot} from 'react-dom/client';
      import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import * as react from './react/calendar';
      import * as vue from './vue/editing/calendar';
      const state = window.rangeState = {};
      const cases = [
        ['BaftDatePicker', '2025-03-20', '2025-03-20', '2025-03-21'],
        ['BaftDateTimePicker', '2025-03-20T09:30', '2025-03-20T09:15', '2025-03-21T18:00'],
        ['BaftDateRangePicker', {from:'2025-03-20',to:'2025-03-21'}, '2025-03-20', '2025-03-21'],
        ['BaftTimeRangePicker', {from:'09:30',to:'17:00'}, '09:15', '18:00'],
        ['BaftDateTimeRangePicker', {from:'2025-03-20T09:30',to:'2025-03-21T17:00'}, '2025-03-20T09:15', '2025-03-21T18:00'],
      ];
      (async () => {
        const app = await createApplication();
        for (const [name, initial, min, max] of cases) for (const framework of ['React','Vue','Angular']) {
          const id = framework + '-' + name;
          const host = document.createElement('section'); host.id = id; host.dir = 'ltr'; document.body.append(host);
          const changes = state[id] = [];
          const props = {locale:'en', calendar:'gregorian', min, max, clearable:true, showCalendar:true, presentation:'inline'};
          if (framework === 'React') {
            const root = createRoot(host);
            function Control() {
              const [value,set] = React.useState(initial);
              return React.createElement(react[name], {...props, value, onChange(v) {changes.push(v); set(v);}});
            }
            flushSync(() => root.render(React.createElement(Control)));
          } else if (framework === 'Vue') {
            const value = ref(initial);
            createApp({setup: () => () => h(vue[name], {...props, modelValue:value.value,
              'onUpdate:modelValue': v => {changes.push(v); value.value = v;}})}).mount(host);
          } else {
            const control = createComponent(ng[name], {environmentInjector:app.injector,hostElement:host});
            const ngProps = {...props};
            if (name !== 'BaftDateRangePicker') delete ngProps.showCalendar;
            for (const [key,value] of Object.entries(ngProps)) control.setInput(key,value);
            control.instance.writeValue(initial);
            control.instance.registerOnChange(value => {changes.push(value); control.instance.writeValue(value);});
            app.attachView(control.hostView); app.tick();
          }
        }
        await nextTick(); window.rangeReady = true;
      })().catch(error => {window.rangeFailure = String(error.stack ?? error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'),
      define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 800}});
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'calendar']) await page.addStyleTag({content: await readFile(resolve(`styles/${css}.css`), 'utf8')});
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).rangeReady || (window as any).rangeFailure);
      assert.equal(await page.evaluate(() => (window as any).rangeFailure), undefined);
      const changes = (id: string) => page.evaluate(id => (window as any).rangeState[id], id);
      for (const framework of ['React', 'Vue', 'Angular']) {
        for (const name of ['BaftDatePicker', 'BaftDateTimePicker', 'BaftDateRangePicker', 'BaftDateTimeRangePicker']) {
          const id = framework + '-' + name, host = page.locator('#' + id);
          const trigger = host.locator('.bf-date-picker__trigger').first();
          if (name === 'BaftDatePicker') await host.evaluate(el => { (el as HTMLElement).dir = 'rtl'; });
          await trigger.click();
          await expect(host.locator('.bf-date-picker__days button[tabindex="0"]')).toBeFocused();
          assert.ok(await host.evaluate(el => el.scrollWidth <= el.clientWidth + 1), id + ' open calendar overflow');
          if (name === 'BaftDateTimeRangePicker') {
            const violations = await host.evaluate(async el => (await (window as any).axe.run(el, {
              runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']},
            })).violations.map((v: any) => ({id: v.id, nodes: v.nodes.map((n: any) => n.html)})));
            assert.deepEqual(violations, [], id + ' open calendar accessibility');
          }
          if (name === 'BaftDatePicker') {
            await page.keyboard.press('Escape');
            await expect(trigger).toBeFocused();
            assert.deepEqual(await changes(id), [], id + ' Escape must not change the model');
            await trigger.click();
            await expect(host.locator('.bf-date-picker__days button[tabindex="0"]')).toBeFocused();
          }
          await page.keyboard.press(name === 'BaftDatePicker' ? 'ArrowLeft' : 'ArrowRight');
          await expect(host.locator('.bf-date-picker__days button[tabindex="0"]')).toBeFocused();
          await expect(host.locator('.bf-date-picker__days button[tabindex="0"]'), id).toHaveAttribute('aria-label', 'March 21, 2025');
          await page.keyboard.press('Enter');
          if (framework === 'Angular' && (name === 'BaftDateTimePicker' || name === 'BaftDateTimeRangePicker')) {
            assert.deepEqual(await changes(id), [], id + ' must wait for Apply');
            await host.getByRole('button', {name: 'Apply'}).click();
          }
          const expected = name === 'BaftDatePicker' ? '2025-03-21'
            : name === 'BaftDateTimePicker' ? '2025-03-21T09:30'
            : name === 'BaftDateRangePicker' ? {from:'2025-03-21',to:'2025-03-21'}
            : {from:'2025-03-21T09:30',to:'2025-03-21T17:00'};
          await expect.poll(() => changes(id), {message: id}).toEqual([expected]);
          await host.getByRole('button', {name: /^Clear/}).click();
          await expect.poll(() => changes(id)).toEqual([expected, null]);
          assert.ok(await host.evaluate(el => el.scrollWidth <= el.clientWidth + 1), id + ' overflow');
        }
        const id = framework + '-BaftTimeRangePicker', host = page.locator('#' + id);
        if (framework === 'Angular') await host.locator('.bf-date-picker__trigger').first().click();
        const minute = host.locator('.bf-calendar-time-fields select').nth(1);
        const field = framework === 'Angular' ? minute : host.locator('select').nth(1);
        await field.selectOption('45');
        if (framework === 'Angular') await host.getByRole('button', {name:'Apply'}).click();
        await expect.poll(() => changes(id)).toEqual([{from:'09:45',to:'17:00'}]);
      }
      assert.deepEqual(errors, []);
      await page.close();
    } finally { await chrome.close(); }
  } finally { await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100}); }
});
