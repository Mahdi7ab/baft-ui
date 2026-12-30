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

test('Angular calendar integrates with reactive forms, validation and disabled state', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 120_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-date-calendar-form-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('tests/fixtures/date-calendar-form.component.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'js', contents: `
      import '@angular/compiler'; import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import {DateCalendarFormHost} from ${JSON.stringify(join(dir, 'tests/fixtures/date-calendar-form.component.js'))};
      (async()=>{const app=await createApplication();
        const host=createComponent(DateCalendarFormHost,{environmentInjector:app.injector,hostElement:document.querySelector('#host')});
        app.attachView(host.hostView); app.tick();
        window.form=host.instance; window.tick=()=>app.tick(); window.ready=true;
      })().catch(e=>{window.failure=String(e.stack??e)});`}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    await writeFile(join(dir, 'fixture.html'), '<!doctype html><html lang="en"><body><div id="host"></div></body></html>');
    const chrome = await chromium.launch({executablePath: browser});
    try {
      const page = await chrome.newPage();
      await page.goto(pathToFileURL(join(dir, 'fixture.html')).href);
      await page.addScriptTag({path: join(dir, 'fixture.js')});
      await page.waitForFunction(() => (window as any).ready || (window as any).failure);
      assert.equal(await page.evaluate(() => (window as any).failure), undefined);
      const selected = page.locator('.bf-date-picker__days button[aria-pressed="true"]');
      await selected.press('ArrowRight');
      await expect(page.getByRole('button', {name: 'March 22, 2025'})).toBeFocused();
      await page.keyboard.press('Enter');
      await expect.poll(() => page.evaluate(() => [(window as any).form.date.value, (window as any).form.events]))
        .toEqual(['2025-03-22', ['2025-03-22']]);
      await page.locator('#outside').focus();
      assert.equal(await page.evaluate(() => (window as any).form.date.touched), true);
      await page.evaluate(() => {const w = window as any; w.form.min.set('2025-03-25'); w.tick();});
      assert.equal(await page.evaluate(() => (window as any).form.date.hasError('min')), true);
      await expect(page.locator('.bf-calendar-error')).toBeVisible();
      await page.evaluate(() => {const w = window as any; w.form.date.setValue('2025-03-26'); w.form.date.disable(); w.tick();});
      await expect(page.locator('.bf-date-picker__days button').first()).toBeDisabled();
      assert.equal(await page.evaluate(() => (window as any).form.events.length), 1, 'programmatic writes do not emit user changes');
      await page.evaluate(() => {const w = window as any; w.form.date.enable(); w.form.date.reset(); w.tick();});
      await expect(selected).toHaveCount(0);
      await page.evaluate(() => {const w = window as any; w.form.max.set('2025-03-01'); w.tick();});
      assert.equal(await page.evaluate(() => (window as any).form.date.hasError('calendarBounds')), true);
      await expect(page.locator('.bf-date-picker__days')).toHaveCount(0);
      await page.close();
    } finally {await chrome.close();}
  } finally {await rm(dir, {recursive: true, force: true, maxRetries: 10});}
});
