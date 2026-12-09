import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { build } from 'esbuild';
import { readConfiguration, performCompilation, formatDiagnostics } from '@angular/compiler-cli';

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(p => p && existsSync(p));
test('React and Angular pickers fit both directions, edit civil values, switch calendars and clear local datetimes', {skip: !chrome && 'Set CHROME_BIN to run'}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-calendar-'));
  try {
    const { options } = readConfiguration(resolve('angular/tsconfig.json'));
    const { diagnostics } = performCompilation({rootNames: [resolve('angular/calendar/index.ts')], options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    await build({stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import * as ng from ${JSON.stringify(join(dir,'angular/calendar/index.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import * as react from './react/calendar';
      (async () => {
        const app = await createApplication();
        for (const [key, values, min, max, expected] of [
          ['BaftDatePicker',['1403','12','30'],'2025-03-19','2025-03-21','2025-03-20'],
          ['BaftTimePicker',['23','59'],'23:58','23:59','23:59'],
          ['BaftDateRangePicker',['1403','12','30','1404','1','1'],'2025-03-20','2025-03-21',{from:'2025-03-20',to:'2025-03-21'}],
          ['BaftDateTimePicker',['1403','12','30','23','59'],'2025-03-20T23:58','2025-03-20T23:59','2025-03-20T23:59'],
        ]) {
          for (const framework of ['Angular','React']) {
            const host = document.createElement('section'); document.querySelector('main').append(host);
            const changes = [], onChange = v => changes.push(v);
            if (framework === 'React') {
              const Picker = react[key]; flushSync(() => createRoot(host).render(<Picker min={min} max={max} onChange={onChange}/>));
            } else {
              const ref = createComponent(ng[key], {environmentInjector: app.injector, hostElement: host});
              ref.setInput('min',min); ref.setInput('max',max);
              if (key === 'BaftDatePicker') ref.instance.writeValue(min);
              ref.instance.registerOnChange(onChange); app.attachView(ref.hostView); app.tick();
            }
            for (const direction of ['rtl','ltr']) {
              host.dir = direction;
              if (host.clientWidth !== 288 || host.scrollWidth > host.clientWidth) throw Error(key+' overflow '+framework);
              for (const el of host.querySelectorAll('fieldset,select')) {
                if (getComputedStyle(el).direction !== direction) throw Error(key+' direction '+framework);
                const box = el.getBoundingClientRect(), bounds = host.getBoundingClientRect();
                if (box.left < bounds.left || box.right > bounds.right) throw Error(key+' clipped '+framework);
              }
            }
            if (framework === 'Angular' && key === 'BaftDatePicker') {
              const trigger = host.querySelector('.bf-date-picker__trigger');
              trigger.click(); app.tick();
              const day = host.querySelector('button[aria-label="۳۰ اسفند ۱۴۰۳"]');
              if (!day || day.disabled || host.scrollWidth > host.clientWidth) throw Error('bounded date grid missing or clipped');
              if (!host.querySelector('button[aria-label="۲۸ اسفند ۱۴۰۳"]').disabled) throw Error('date grid ignored lower bound');
              day.click(); app.tick();
              if (JSON.stringify(changes) !== JSON.stringify([expected])) throw Error(key+' changed '+changes);
              continue;
            }
            if (host.querySelector('select').options.length > 3) throw Error('lower/upper bound ignored '+framework);
            for (const [i,v] of values.entries()) {
              const el = host.querySelectorAll('select')[i]; if (el.disabled) throw Error('unavailable option');
              flushSync(() => { el.value=v; el.dispatchEvent(new Event('change',{bubbles:true})); }); app.tick();
            }
            if (JSON.stringify(changes) !== JSON.stringify([expected])) throw Error(key+' changed '+changes);
          }
        }
        for (const framework of ['Angular','React']) {
          const host = document.createElement('form'); document.querySelector('main').append(host);
          const changes = [], onChange = value => changes.push(value);
          const initial = '2025-03-20T12:30', min = '2025-02-28T09:15', max = '2025-03-21';
          let setCalendar;
          if (framework === 'React') {
            const root = createRoot(host);
            setCalendar = calendar => flushSync(() => root.render(<react.BaftDateTimePicker
              calendar={calendar} defaultValue={initial} min={min} max={max} name="when" onChange={onChange} />));
            setCalendar('jalali');
          } else {
            const ref = createComponent(ng.BaftDateTimePicker, {environmentInjector: app.injector, hostElement: host});
            ref.setInput('min',min); ref.setInput('max',max); ref.instance.writeValue(initial);
            ref.instance.registerOnChange(onChange); app.attachView(ref.hostView); app.tick();
            setCalendar = calendar => { ref.setInput('calendar', calendar); app.tick(); };
          }
          const selected = () => [...host.querySelectorAll('select')].map(select => select.value);
          const expect = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw Error(framework + ': ' + JSON.stringify(a) + ' != ' + JSON.stringify(b)); };
          const choose = (i, value) => {
            const select = host.querySelectorAll('select')[i];
            if (![...select.options].some(option => option.value === value)) throw Error(framework+' option missing '+value);
            flushSync(() => { select.value = value; select.dispatchEvent(new Event('change', {bubbles:true})); }); app.tick();
          };
          expect(selected(), ['1403','12','30','12','30']);
          setCalendar('gregorian');
          expect(selected(), ['2025','3','20','12','30']);
          expect(host.querySelectorAll('select')[1].selectedOptions[0].textContent, 'مارس');
          expect(host.querySelector('button'), null);
          choose(1, '2'); // February 20 is before the minimum; an incomplete draft must not emit.
          expect(selected().slice(0,3), ['2025','2','']);
          expect(changes, []);
          if (framework === 'React') expect([...new FormData(host)], [['when', initial]]);
          setCalendar('islamic-civil');
          expect(selected(), ['1446','9','20','12','30']);
          expect(host.querySelectorAll('select')[1].selectedOptions[0].textContent, 'رمضان');
          expect(changes, []);
          if (framework === 'React') expect(new FormData(host).get('when'), initial);
          choose(2, '21');
          expect(changes, ['2025-03-21T12:30']);
          setCalendar('jalali');
          expect(selected(), ['1404','1','1','12','30']);
          expect(changes, ['2025-03-21T12:30']);
        }
        for (const framework of ['Angular','React']) {
          const form = document.createElement('form'), host = document.createElement('section');
          form.append(host); document.querySelector('main').append(form);
          const changes = [], onChange = value => changes.push(value);
          const min = '2025-03-20T09:08', max = '2025-03-20T09:09';
          let submits = 0;
          form.addEventListener('submit', event => { event.preventDefault(); submits++; });
          if (framework === 'React') {
            flushSync(() => createRoot(host).render(<react.BaftDateTimePicker calendar="gregorian" locale="en"
              clearable min={min} max={max} defaultValue={min} name="when" onChange={onChange} />));
          } else {
            const ref = createComponent(ng.BaftDateTimePicker, {environmentInjector: app.injector, hostElement: host});
            for (const [key, value] of Object.entries({calendar: 'gregorian', locale: 'en', clearable: true, min, max, firstControlId: 'delivery-datetime',
              error: 'Choose a delivery date and time'})) ref.setInput(key, value);
            ref.instance.writeValue(min); ref.instance.registerOnChange(onChange); app.attachView(ref.hostView); app.tick();
          }
          const selects = [...host.querySelectorAll('select')];
          const expect = (a, b, message) => {
            if (JSON.stringify(a) !== JSON.stringify(b)) throw Error(framework + ' ' + message + ': ' + JSON.stringify(a) + ' != ' + JSON.stringify(b));
          };
          expect(selects.map(select => select.labels[0].textContent.replace(select.textContent, '').trim()), ['Year','Month','Day','Hour','Minute'], 'English labels');
          expect(selects.map(select => select.selectedOptions[0].textContent.trim()), ['2025','March','20','09','08'], 'English options at inclusive minimum');
          if (framework === 'Angular') {
            expect(selects[0].id, 'delivery-datetime', 'form error focus target');
            for (const select of selects) {
              expect(select.getAttribute('aria-invalid'), 'true', 'invalid control');
              expect(document.getElementById(select.getAttribute('aria-describedby'))?.textContent,
                'Choose a delivery date and time', 'linked form error');
            }
          }
          const minute = selects[4];
          expect([...minute.options].map(option => option.value).filter(Boolean), ['8','9'], 'inclusive minute bounds');
          flushSync(() => { minute.value = '9'; minute.dispatchEvent(new Event('change', {bubbles:true})); }); app.tick();
          expect(changes, [max], 'inclusive maximum commits');
          if (framework === 'React') expect([...new FormData(form)], [['when', max]], 'form submits the new commit');
          const clear = host.querySelector('button');
          expect((clear?.getAttribute('aria-label') ?? clear?.textContent)?.trim(), 'Clear date and time', 'clear button name');
          expect(clear.type, 'button', 'clear button type');
          flushSync(() => clear.click()); app.tick();
          expect(changes, [max, null], 'clear emits null once');
          expect([...host.querySelectorAll('select')].map(select => select.value), ['', '', '', '', ''], 'clear resets every field');
          expect(submits, 0, 'clear does not submit');
          if (framework === 'React') expect([...new FormData(form)], [['when', '']], 'cleared form value');
        }
        document.querySelector('output').textContent = 'PASSED';
      })().catch(e => document.querySelector('output').textContent = e.message);
    `}, bundle:true, nodePaths:[resolve('node_modules')], outfile:join(dir,'run.js')});
    for (const name of ['calendar','tokens']) await copyFile(`styles/${name}.css`,join(dir,`${name}.css`));
    const path = join(dir,'test.html');
    await writeFile(path,'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="calendar.css"><style>body{margin:0}main{width:320px;box-sizing:border-box;padding:0 16px}</style><main></main><output></output><script src="run.js"></script>');
    const {stdout} = await promisify(execFile)(chrome!, ['--headless',...(process.getuid?.()===0?['--no-sandbox']:[]),'--window-size=320,720','--disable-gpu',`--user-data-dir=${join(dir,'profile')}`,'--virtual-time-budget=6000','--dump-dom',pathToFileURL(path).href],{timeout:45000, maxBuffer:4*1024*1024});
    assert.equal(stdout.match(/<output>(.*?)<\/output>/)?.[1], 'PASSED');
  } finally { await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:100}); }
});
