import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {colorHex, colorMark, colorPalette} from '../shared/fields/color';
import {pinDigits, pinHint, pinLength} from '../shared/fields/pin';
import {browser} from './helpers/reference-browser';

test('one-time codes preserve leading zeroes, normalize localized digits and clamp the caret', () => {
  assert.deepEqual(pinDigits('۰۱ ٢۳a۴۵۶', 6, 5), {value: '012345', caret: 4});
  assert.equal(pinLength(2), 4); assert.equal(pinLength(99), 8); assert.equal(pinLength(NaN), 6);
  assert.equal(pinHint(6, 'en'), 'Enter the 6-digit code.');
});

test('color values and palettes are canonical and swatch marks have contrasting ink', () => {
  assert.equal(colorHex('#a3f'), '#AA33FF');
  assert.equal(colorHex(' 2563eb '), '#2563EB');
  for (const value of ['#12', 'red', '#12345678', null]) assert.equal(colorHex(value), null);
  assert.deepEqual(colorPalette(['#abc', '#AABBCC', 'invalid', '#000']), ['#AABBCC', '#000000']);
  assert.equal(colorMark('#FFFFFF'), '#000000'); assert.equal(colorMark('#000000'), '#FFFFFF');
});

test('code and color controls support keyboard, native forms and accessible names in every adapter', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-entry-controls-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/fields/entry-controls.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import * as ng from ${JSON.stringify(join(dir, 'angular/fields/entry-controls.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {createApp, h, ref, nextTick} from 'vue';
      import * as react from './react/entry-controls'; import * as vue from './vue/entry-controls';
      const state = window.entryState = {};
      (async () => {
        const app = await createApplication();
        for (const framework of ['React','Vue','Angular']) for (const name of ['BaftPinInput','BaftColorPicker']) {
          const id = framework + '-' + name, form = document.createElement('form'), host = document.createElement('section');
          form.id = id; form.dir = 'rtl'; form.append(host); document.body.append(form);
          const pin = name === 'BaftPinInput', initial = pin ? '' : '#2563EB';
          const events = state[id] = {changes: [], complete: []};
          const props = {label: pin ? 'Verification code' : 'Brand color', locale:'en', name:pin ? 'code' : 'color'};
          if (framework === 'React') {
            const root = createRoot(host);
            function Control() { const [value,set] = React.useState(initial); return React.createElement(react[name], {...props, value,
              onValueChange(v) {events.changes.push(v); set(v);}, onComplete(v) {events.complete.push(v);}}); }
            flushSync(() => root.render(React.createElement(Control)));
          } else if (framework === 'Vue') {
            const value = ref(initial);
            createApp({setup: () => () => h(vue[name], {...props, modelValue:value.value,
              'onUpdate:modelValue': v => {events.changes.push(v); value.value = v;}, onComplete: v => events.complete.push(v)})}).mount(host);
          } else {
            const control = createComponent(ng[name + 'Component'], {environmentInjector:app.injector,hostElement:host});
            for (const [key,value] of Object.entries(props)) control.setInput(key,value);
            control.instance.writeValue(initial); control.instance.registerOnChange(v => events.changes.push(v));
            if (pin) {
              control.instance.complete.subscribe(v => events.complete.push(v));
              window.validatePin = value => control.instance.validate({value});
            }
            app.attachView(control.hostView); app.tick();
          }
        }
        await nextTick(); window.entryReady = true;
      })().catch(error => {window.entryFailure = String(error.stack ?? error);});
    `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js'), define: {'process.env.NODE_ENV': '"production"'}});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage({viewport: {width: 320, height: 800}});
      const errors: string[] = []; page.on('pageerror', error => errors.push(error.message));
      await page.goto(new URL('file:///' + join(dir, 'fixture.html').replaceAll('\\', '/')).href);
      for (const css of ['tokens', 'entry-controls', 'accessibility']) {
        await page.addStyleTag({url: pathToFileURL(resolve(`styles/${css}.css`)).href});
      }
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.addScriptTag({path: createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
      await page.waitForFunction(() => (window as any).entryReady || (window as any).entryFailure);
      assert.equal(await page.evaluate(() => (window as any).entryFailure), undefined);
      assert.deepEqual(await page.evaluate(() => [(window as any).validatePin(''), (window as any).validatePin('123'),
        (window as any).validatePin('012345'), (window as any).validatePin('۰۱۲۳۴۵')]), [null, {pinCode:{length:6}}, null, {pinCode:{length:6}}]);
      const events = (id: string) => page.evaluate(id => (window as any).entryState[id], id);
      for (const framework of ['React', 'Vue', 'Angular']) {
        const pinId = framework + '-BaftPinInput', pin = page.locator('#' + pinId), input = pin.getByRole('textbox', {name:'Verification code'});
        await input.fill('۰۱ ٢۳۴۵۶');
        await expect(input).toHaveValue('012345');
        await expect.poll(() => events(pinId)).toEqual({changes:['012345'], complete:['012345']});
        assert.equal(await pin.evaluate(el => new FormData(el as HTMLFormElement).get('code')), '012345');
        await input.press('Home'); await input.press('Delete');
        await expect(input).toHaveValue('12345');
        await input.press('Home'); await input.press('0');
        await expect.poll(() => events(pinId)).toEqual({changes:['012345','12345','012345'], complete:['012345','012345']});

        const colorId = framework + '-BaftColorPicker', color = page.locator('#' + colorId);
        const swatch = color.getByRole('button', {name:'Select color #0F766E'});
        await expect(swatch.locator('bdi')).toBeVisible();
        await expect(swatch.locator('bdi')).toHaveText('#0F766E');
        await swatch.focus(); await swatch.press('Enter');
        await expect(swatch).toHaveAttribute('aria-pressed', 'true');
        await expect.poll(() => events(colorId)).toEqual({changes:['#0F766E'], complete:[]});
        assert.equal(await color.evaluate(el => new FormData(el as HTMLFormElement).get('color')), '#0f766e');
        await color.locator('input[type=color]').evaluate(element => {
          const input = element as HTMLInputElement;
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, '#c2410c');
          input.dispatchEvent(new Event('input', {bubbles:true})); input.dispatchEvent(new Event('change', {bubbles:true}));
        });
        await expect.poll(() => events(colorId)).toEqual({changes:['#0F766E','#C2410C'], complete:[]});
        assert.equal(await color.evaluate(el => new FormData(el as HTMLFormElement).get('color')), '#c2410c');
        for (const host of [pin, color]) {
          assert.ok(await host.evaluate(el => el.scrollWidth <= el.clientWidth + 1), framework + ' overflow');
          const violations = await host.evaluate(async el => (await (window as any).axe.run(el, {
            runOnly: {type:'tag', values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},
          })).violations.map((v: any) => ({id:v.id, nodes:v.nodes.map((n: any) => n.html)})));
          assert.deepEqual(violations, [], framework + ' accessibility');
        }
      }
      assert.deepEqual(errors, []); await page.close();
    } finally { await chrome.close(); }
  } finally { await rm(dir, {recursive:true, force:true, maxRetries:10, retryDelay:100}); }
});
