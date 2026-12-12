import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {build} from 'esbuild';
import type {RangeHost} from './angular-date-range.host';
import {browser} from './helpers/reference-browser';

declare global { interface Window { rangeHost: RangeHost } }

test('Angular date range: strict Reactive Forms host',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async t => {
    const {chromium, expect} = await import('@playwright/test');
    const {formatDiagnostics, performCompilation, readConfiguration} = await import('@angular/compiler-cli');
    const dir = await mkdtemp(join(tmpdir(), 'baft-date-range-'));
    t.after(() => rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}));
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('tests/angular-date-range.host.ts')],
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    const bundle = await build({entryPoints: [join(dir, 'tests/angular-date-range.host.js')],
      bundle: true, write: false, nodePaths: [resolve('node_modules')]});
    const chrome = await chromium.launch({executablePath: browser});
    t.after(() => chrome.close());
    const errors: string[] = [];
    const mount = async (width = 601) => {
      const page = await chrome.newPage({viewport: {width, height: 800}});
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      await page.setContent('<range-host></range-host>');
      await page.clock.setFixedTime(new Date('2025-04-02T12:00:00Z'));
      for (const style of ['tokens', 'calendar']) await page.addStyleTag({path: resolve(`styles/${style}.css`)});
      await page.addScriptTag({content: bundle.outputFiles[0].text});
      await page.locator('#start').waitFor();
      const range = page.locator('baft-date-range-picker').last();
      const start = range.locator('#start');
      const end = range.getByRole('button', {name: /^End date:/});
      const grid = range.getByRole('table');
      const day = (date: string) => grid.getByRole('button', {name: date + ', 2025', exact: true});
      return {page, range, start, end, grid, day};
    };

    await t.test('legacy is the default; switching modes moves the single focus target without emitting', async () => {
      const {page, range, start} = await mount();
      const legacy = page.locator('baft-date-range-picker').first();
      const fields = legacy.getByRole('combobox');
      await expect(fields).toHaveCount(6);
      await expect(legacy.getByRole('button')).toHaveCount(0);
      await expect(fields.first()).toHaveId('legacy');
      await expect(fields.first()).toHaveAccessibleName('سال آغاز');
      for (const [i, value] of ['1403', '12', '30', '1404', '1', '1'].entries()) {
        await fields.nth(i).selectOption(value);
        if (i < 5) assert.equal(await page.evaluate(() => window.rangeHost.legacy.value), null);
      }
      assert.deepEqual(await page.evaluate(() => window.rangeHost.legacy.value), {from: '2025-03-20', to: '2025-03-21'});
      await fields.last().selectOption('');
      assert.equal(await page.evaluate(() => window.rangeHost.legacy.value), null);
      await page.evaluate(() => {
        window.rangeHost.range.setValue({from: '2025-03-30', to: '2025-04-02'}, {emitEvent: false});
        window.rangeHost.enhanced.set(false);
      });
      await expect(range.getByRole('combobox')).toHaveCount(6);
      await expect(start).toHaveAccessibleName('Start year');
      await expect(start).toHaveValue('2025');
      await page.evaluate(() => window.rangeHost.enhanced.set(true));
      await expect(range.locator('select')).toHaveCount(0);
      await expect(page.locator('#start')).toHaveCount(1);
      await expect(start).toHaveAccessibleName('Start date: March 30, 2025');
      await start.focus();
      await expect(start).toBeFocused();
      assert.deepEqual(await page.evaluate(() => window.rangeHost.changes), []);
    });

    await t.test('either end first, inclusive bounds, month rollover, one commit and group blur', async () => {
      const {page, range, start, end, day} = await mount();
      await end.press('Enter');
      await expect(range.locator('[popover]')).toBeVisible();
      await expect(day('April 3')).toBeDisabled();
      await day('April 2').click();
      await expect(end).toBeFocused();
      assert.deepEqual(await page.evaluate(() => window.rangeHost.range.errors), {required: true});
      assert.deepEqual(await page.evaluate(() => window.rangeHost.changes), []);
      await page.keyboard.press('Shift+Tab');
      await expect(start).toBeFocused();
      await page.keyboard.press('Space');
      await expect(day('April 2')).toBeFocused();
      await page.keyboard.press('ArrowLeft');
      await expect(day('April 1')).toBeFocused();
      await page.keyboard.press('ArrowLeft');
      await expect(day('March 31')).toBeFocused();
      await expect(day('March 29')).toBeDisabled();
      await page.keyboard.press('ArrowUp');
      await expect(day('March 30')).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(start).toBeFocused();
      assert.deepEqual(await page.evaluate(() => window.rangeHost.changes), [{from: '2025-03-30', to: '2025-04-02'}]);
      assert.equal(await page.evaluate(() => window.rangeHost.range.touched), false);
      await start.press('Enter');
      await expect(day('March 30')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(end).toBeFocused();
      await expect(range.locator('[popover]')).toHaveCount(0);
      assert.equal(await page.evaluate(() => window.rangeHost.range.touched), false);
      await page.getByRole('button', {name: 'After range'}).focus();
      assert.equal(await page.evaluate(() => window.rangeHost.range.touched), true);
    });

    await t.test('auto at 600px, same-day ranges, synchronous write-back, disabled, clear and revalidation', async () => {
      const {page, range, start, end, day} = await mount(600);
      const value = {from: '2025-03-31', to: '2025-03-31'};
      await page.evaluate(value => window.rangeHost.range.setValue(value, {emitEvent: false}), value);
      await start.press('Enter');
      await expect(range.getByRole('dialog')).toBeVisible();
      await expect(day('March 31')).toBeFocused();
      await page.keyboard.press('ArrowRight');
      await expect(day('March 31')).toBeFocused();
      await page.evaluate(saved => {
        const control = window.rangeHost.range;
        const subscription = control.valueChanges.subscribe(() => {
          subscription.unsubscribe();
          control.reset(saved, {emitEvent: false});
        });
      }, value);
      await day('March 30').click();
      await expect(start).toBeFocused();
      await expect(start).toHaveText('March 31, 2025');
      assert.deepEqual(await page.evaluate(() => window.rangeHost.changes), [{...value, from: '2025-03-30'}]);
      await end.press('Enter');
      await expect(day('March 30')).toBeDisabled();
      await page.evaluate(() => window.rangeHost.range.disable({emitEvent: false}));
      await expect(range.getByRole('dialog')).toHaveCount(0);
      await expect(start).toBeDisabled();
      await expect(end).toBeDisabled();
      await page.evaluate(() => window.rangeHost.range.enable({emitEvent: false}));
      await range.getByRole('button', {name: 'Clear date range'}).press('Enter');
      await expect(start).toHaveText('Choose date');
      await expect(end).toHaveText('Choose date');
      assert.deepEqual(await page.evaluate(() => window.rangeHost.changes), [{...value, from: '2025-03-30'}, null]);
      await page.evaluate(saved => {
        window.rangeHost.range.setValue(saved);
        window.rangeHost.min.set('2025-04-01');
      }, value);
      await expect(start).toHaveAttribute('aria-invalid', 'true');
      assert.deepEqual(await page.evaluate(() => window.rangeHost.range.errors), {min: {min: '2025-04-01', actual: value.from}});
      await page.evaluate(() => window.rangeHost.min.set('2025-04-03'));
      await expect(start).toBeDisabled();
      await expect(end).toBeDisabled();
      assert.deepEqual(await page.evaluate(() => window.rangeHost.range.errors), {calendarBounds: true});
      await page.emulateMedia({forcedColors: 'active'});
      await expect(start).toHaveCSS('border-top-style', 'dashed');
    });
    assert.deepEqual(errors, []);
  });
