import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {chromium, expect} from '@playwright/test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser} from './helpers/reference-browser';

test('Angular range slider supports reactive forms, touch and disabled state', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-range-slider-form-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('tests/fixtures/range-slider-form.component.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import {RangeSliderFormHost} from ${JSON.stringify(join(dir, 'tests/fixtures/range-slider-form.component.js'))};
      (async()=>{const app=await createApplication();
        const host=createComponent(RangeSliderFormHost,{environmentInjector:app.injector,hostElement:document.querySelector('#host')});
        app.attachView(host.hostView); app.tick(); window.form=host.instance; window.tick=()=>app.tick(); window.ready=true;
      })().catch(e=>{window.failure=String(e.stack??e)});`}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body><div id="host"></div></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.goto(pathToFileURL(join(dir, 'fixture.html')).href);
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).failure);
      assert.equal(await page.evaluate(() => (window as any).failure), undefined);
      const lower = page.getByRole('slider', {name: 'Minimum'}), upper = page.getByRole('slider', {name: 'Maximum'});
      await lower.press('End');
      await expect.poll(() => page.evaluate(() => (window as any).form.range.value)).toEqual({from: 70, to: 70});
      await upper.focus();
      assert.equal(await page.evaluate(() => (window as any).form.range.touched), false);
      await page.locator('#outside').focus();
      assert.equal(await page.evaluate(() => (window as any).form.range.touched), true);
      await page.evaluate(() => {const w = window as any; w.form.range.setValue({from: 10, to: 90}); w.form.range.disable(); w.tick();});
      await expect(lower).toBeDisabled(); await expect(upper).toBeDisabled();
      assert.equal(await page.evaluate(() => (window as any).form.events.length), 1);
      await page.evaluate(() => {const w = window as any; w.form.range.enable(); w.tick();});
      await expect(lower).toHaveValue('10'); await expect(upper).toHaveValue('90');
      await page.close();
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
