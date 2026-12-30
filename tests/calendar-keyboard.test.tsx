import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('Angular date grids page, move by week and preserve selection within bounds',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-calendar-keys-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/calendar/index.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {BaftDatePicker, BaftDateRangePicker} from ${JSON.stringify(join(dir, 'angular/calendar/index.js'))};
        (async () => {
          const app = await createApplication();
          const changes = {};
          for (const [id, component, inputs, value] of [
            ['gregorian', BaftDatePicker, {calendar: 'gregorian', min: '2024-01-15', max: '2025-03-10'}, '2024-01-31'],
            ['jalali', BaftDatePicker, {calendar: 'jalali'}, '2025-03-20'],
            ['hijri', BaftDatePicker, {calendar: 'islamic-civil'}, '2025-06-26'],
            ['today', BaftDatePicker, {calendar: 'gregorian'}, null],
            ['range', BaftDateRangePicker, {calendar: 'gregorian', showCalendar: true}, {from: '2024-01-31', to: '2024-03-10'}],
          ]) {
            const host = document.getElementById(id);
            const ref = createComponent(component, {environmentInjector: app.injector, hostElement: host});
            for (const [name, input] of Object.entries({...inputs, locale: 'en', presentation: 'inline'})) ref.setInput(name, input);
            ref.instance.writeValue(value);
            changes[id] = [];
            ref.instance.registerOnChange(value => changes[id].push(value));
            app.attachView(ref.hostView);
          }
          app.tick();
          Object.assign(window, {calendarChanges: changes, flushCalendar: () => app.tick()});
        })().catch(error => document.querySelector('output').textContent = String(error.stack ?? error));
      `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'calendar.js')});
      for (const name of ['tokens', 'calendar']) await copyFile(resolve(`styles/${name}.css`), join(dir, `${name}.css`));
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="tokens.css">
        <link rel="stylesheet" href="calendar.css"><main><div id="gregorian" dir="rtl"></div><div id="jalali"></div>
        <div id="hijri"></div><div id="range"></div><div id="today"></div></main><output></output><script src="calendar.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(html).href});
        await waitFor('calendar fixtures', async () => await evaluate('Boolean(window.flushCalendar)') || undefined);
        const open = async (id: string) => {
          await evaluate(`document.querySelector('#${id} .bf-date-picker__trigger').click(); window.flushCalendar()`);
        };
        const focus = (label: string) => waitFor(`focused day ${label}`, async () =>
          await evaluate(`document.activeElement?.getAttribute('aria-label') === ${JSON.stringify(label)}`) || undefined);
        const key = async (name: Parameters<typeof pressReferenceKey>[1], shift = false) => {
          await pressReferenceKey(send, name, {shift});
          await evaluate('window.flushCalendar()');
        };
        await open('gregorian');
        await focus('January 31, 2024');
        await key('ArrowLeft'); await focus('February 1, 2024');
        await key('ArrowRight'); await focus('January 31, 2024');
        await key('PageDown'); await focus('February 29, 2024');
        await key('Home'); await focus('February 25, 2024');
        await key('End'); await focus('March 2, 2024');
        await key('PageDown', true); await focus('March 2, 2025');
        await key('PageDown'); await focus('March 10, 2025');
        await key('PageUp', true); await focus('March 10, 2024');
        await key('PageUp', true); await focus('January 15, 2024');
        assert.deepEqual(await evaluate('window.calendarChanges.gregorian'), []);
        await key('Enter');
        assert.deepEqual(await evaluate('window.calendarChanges.gregorian'), ['2024-01-15']);
        await open('jalali');
        await focus('Esfand 30, 1403');
        await key('PageUp', true); await focus('Esfand 29, 1402');
        await key('PageDown'); await focus('Farvardin 29, 1403');
        await key('Escape');
        await open('hijri');
        await focus('Dhu al-Hijjah 29, 1446');
        await key('PageDown'); await focus('Muharram 29, 1447');
        await key('Escape');
        await open('range');
        await focus('January 31, 2024');
        await key('PageDown'); await focus('February 29, 2024');
        assert.deepEqual(await evaluate('window.calendarChanges.range'), []);
        await key('Enter');
        assert.deepEqual(await evaluate('window.calendarChanges.range'), [{from: '2024-02-29', to: '2024-03-10'}]);
        await open('today');
        assert.equal(await evaluate(`document.querySelectorAll('#today button[aria-current="date"]').length`), 1);
        assert.equal(await evaluate(`document.querySelector('#today button[aria-current="date"]').getAttribute('tabindex')`), '0');
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100}); }
  });
