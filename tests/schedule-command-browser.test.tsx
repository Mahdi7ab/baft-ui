import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('schedule and command palette support keyboard, controlled state and focus in all adapters', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-schedule-command-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: ['angular/schedule-calendar.ts', 'angular/command-palette.ts'].map(file => resolve(file)),
      options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
    assert.equal(formatDiagnostics(diagnostics), '');
    const source = (file: string) => JSON.stringify(resolve(file));
    const compiled = (file: string) => JSON.stringify(join(dir, 'angular', file + '.js'));
    await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
      import '@angular/compiler';
      import {createComponent} from '@angular/core';
      import {createApplication} from '@angular/platform-browser';
      import {createElement, useState} from 'react';
      import {createRoot} from 'react-dom/client';
      import {flushSync} from 'react-dom';
      import {createApp, h, ref} from 'vue';
      import {BaftScheduleCalendar as ReactSchedule} from ${source('react/schedule-calendar.tsx')};
      import {BaftCommandPalette as ReactCommands} from ${source('react/command-palette.tsx')};
      import {BaftScheduleCalendar as VueSchedule} from ${source('vue/schedule-calendar.ts')};
      import {BaftCommandPalette as VueCommands} from ${source('vue/command-palette.ts')};
      import {BaftScheduleCalendarComponent} from ${compiled('schedule-calendar')};
      import {BaftCommandPaletteComponent} from ${compiled('command-palette')};
      (async () => {
        const app = await createApplication();
        const events = [{id:'early',title:'Early',date:'2026-05-18',start:'09:00'},
          {id:'next',title:'Unavailable',date:'2026-05-19',disabled:true}];
        const commands = [{id:'off',label:'بایگانی',disabled:true}, {id:'show',label:'نمایش گزارش'},
          {id:'other',label:'فرمان دیگر'}];
        const schedule = {label:'برنامه', locale:'fa', dir:'rtl', calendar:'jalali', events, selectableEvents:true};
        const palette = {label:'فرمان‌ها', locale:'fa', dir:'rtl', commands};
        const requests = {angular:[], react:[], vue:[]};
        const make = (component, host, props) => {
          const instance = createComponent(component, {environmentInjector:app.injector, hostElement:document.querySelector(host)});
          for (const [key,value] of Object.entries(props)) instance.setInput(key,value);
          app.attachView(instance.hostView); return instance;
        };
        const cal = make(BaftScheduleCalendarComponent, '#angular-schedule', {...schedule,month:'2026-05-18',selectedDate:'2026-05-18'});
        const cmd = make(BaftCommandPaletteComponent, '#angular-command', palette);
        const update = () => queueMicrotask(() => app.tick());
        cal.instance.monthChange.subscribe(date => {requests.angular.push(['month',date]); cal.setInput('month',date); cal.setInput('selectedDate',date); update();});
        cal.instance.dateSelect.subscribe(date => {requests.angular.push(['date',date]); cal.setInput('selectedDate',date); update();});
        cal.instance.eventSelect.subscribe(id => requests.angular.push(['event',id]));
        cmd.instance.commandSelect.subscribe(id => requests.angular.push(['command',id]));
        cmd.instance.openChange.subscribe(open => {cmd.setInput('open',open); update();});
        document.querySelector('#angular .trigger').onclick = () => {cmd.setInput('open',true); update();};
        function ReactFixture() {
          const [month,setMonth] = useState('2026-05-18'), [date,setDate] = useState(month), [open,setOpen] = useState(false);
          return createElement('div', null,
            createElement(ReactSchedule, {...schedule, month, selectedDate:date,
              onMonthChange:d => {requests.react.push(['month',d]); setMonth(d); setDate(d);},
              onDateSelect:d => {requests.react.push(['date',d]); setDate(d);},
              onEventSelect:id => requests.react.push(['event',id])}),
            createElement('button', {className:'trigger', onClick:() => setOpen(true)}, 'Open'),
            createElement(ReactCommands, {...palette,open,onOpenChange:setOpen,
              onCommandSelect:id => requests.react.push(['command',id])}));
        }
        flushSync(() => createRoot(document.querySelector('#react')).render(createElement(ReactFixture)));
        createApp({setup() {
          const month = ref('2026-05-18'), date = ref(month.value), open = ref(false);
          return () => h('div', [
            h(VueSchedule, {...schedule,month:month.value,selectedDate:date.value,
              onMonthChange:d => {requests.vue.push(['month',d]); month.value=d; date.value=d;},
              onDateSelect:d => {requests.vue.push(['date',d]); date.value=d;},
              onEventSelect:id => requests.vue.push(['event',id])}),
            h('button', {class:'trigger',onClick:() => {open.value=true;}}, 'Open'),
            h(VueCommands, {...palette,open:open.value,onOpenChange:value => {open.value=value;},
              onCommandSelect:id => requests.vue.push(['command',id])}),
          ]);
        }}).mount('#vue');
        app.tick(); Object.assign(window, {requests, ready:true});
      })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
    `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
    const styles = ['tokens', 'schedule-calendar', 'agenda', 'command-palette', 'accessibility'];
    for (const name of styles) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
    const html = join(dir, 'index.html');
    await writeFile(html, `<!doctype html><html lang="fa" dir="rtl" data-theme="dark"><meta charset="utf-8">
      ${styles.map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
      <style>main {inline-size:280px}</style><main>
      <div id="angular"><div id="angular-schedule"></div><button class="trigger">Open</button><div id="angular-command"></div></div>
      <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Page.navigate', {url: pathToFileURL(html).href});
      const ready = await waitFor('schedule fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.ready)") || undefined);
      assert.equal(ready, true, String(ready));
      for (const name of ['angular', 'react', 'vue']) {
        const host = '#' + name;
        await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
        const cal = host + ' .bf-schedule', dialog = host + ' dialog';
        const metrics = await evaluate(`(() => {const root = document.querySelector('${cal}');
          return [root.scrollWidth <= root.clientWidth + 1, root.querySelectorAll('[tabindex="0"]').length,
            root.querySelector('[aria-pressed=true]').dataset.date, root.querySelectorAll('thead th').length];})()`);
        assert.deepEqual(metrics, [true, 1, '2026-05-18', 7], name);
        await evaluate(`document.querySelector('${cal} [data-date="2026-05-18"]').focus()`);
        await pressReferenceKey(send, 'ArrowLeft');
        assert.equal(await evaluate('document.activeElement.dataset.date'), '2026-05-19', name + ' RTL');
        await pressReferenceKey(send, ' ');
        await waitFor(name + ' date selection', async () => await evaluate(`document.querySelector('${cal} [aria-pressed=true]').dataset.date === '2026-05-19'`) || undefined);
        assert.equal(await evaluate(`document.querySelector('${cal} .bf-agenda__event').disabled`), true);
        await evaluate(`document.querySelector('${cal} [data-date="2026-05-18"]').focus()`);
        await pressReferenceKey(send, 'Enter');
        await waitFor(name + ' agenda', async () => await evaluate(`Boolean(document.querySelector('${cal} .bf-agenda__event:not(:disabled)'))`) || undefined);
        await evaluate(`document.querySelector('${cal} .bf-agenda__event').focus()`);
        await pressReferenceKey(send, 'Enter');
        await evaluate(`document.querySelector('${cal} .bf-schedule__header button:last-child').click()`);
        await waitFor(name + ' month navigation', async () => await evaluate(`!document.querySelector('${cal} [data-date="2026-05-18"]')`) || undefined);
        assert.deepEqual((await evaluate(`window.requests.${name}`)).slice(0, 3),
          [['date', '2026-05-19'], ['date', '2026-05-18'], ['event', 'early']]);
        await evaluate(`document.querySelector('${host} .trigger').focus(); document.querySelector('${host} .trigger').click()`);
        await waitFor(name + ' modal focus', async () => await evaluate(`document.querySelector('${dialog}').open && document.activeElement === document.querySelector('${dialog} input')`) || undefined);
        const ime = await evaluate(`(() => {const input = document.querySelector('${dialog} input');
          return ['Enter', 'Escape', 'ArrowDown'].map(key => input.dispatchEvent(new KeyboardEvent('keydown',
            {key, isComposing:true, bubbles:true, cancelable:true})));})()`);
        assert.deepEqual(ime, [true, true, true], name + ' composition remains native');
        assert.equal(await evaluate(`document.querySelector('${dialog}').open && document.activeElement === document.querySelector('${dialog} input')`), true);
        // Modified arrows belong to text selection while editing the search query.
        await send('Input.insertText', {text: 'نمايش'});
        await pressReferenceKey(send, 'ArrowDown', {shift: true});
        assert.equal(await evaluate(`document.activeElement === document.querySelector('${dialog} input')`), true, name + ' text selection');
        await pressReferenceKey(send, 'a', {accelerator: true});
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Backspace', code: 'Backspace', windowsVirtualKeyCode: 8});
        await waitFor(name + ' cleared query', async () => await evaluate(`document.querySelector('${dialog} input').value === '' && document.querySelectorAll('${dialog} [data-command-id]').length === 3`) || undefined);
        await pressReferenceKey(send, 'ArrowDown');
        assert.equal(await evaluate('document.activeElement.dataset.commandId'), 'show', name);
        await pressReferenceKey(send, 'ArrowDown');
        assert.equal(await evaluate('document.activeElement.dataset.commandId'), 'other', name);
        await pressReferenceKey(send, 'ArrowUp');
        await pressReferenceKey(send, 'Enter');
        await waitFor(name + ' command close', async () => await evaluate(`!document.querySelector('${dialog}').open && document.activeElement === document.querySelector('${host} .trigger')`) || undefined);
        assert.deepEqual((await evaluate(`window.requests.${name}`)).at(-1), ['command', 'show']);
        await evaluate(`document.querySelector('${host} .trigger').click()`);
        await waitFor(name + ' reopened', async () => await evaluate(`document.querySelector('${dialog}').open`) || undefined);
        await send('Input.insertText', {text: 'نمايش'});
        await waitFor(name + ' Persian search', async () => await evaluate(`document.querySelectorAll('${dialog} [data-command-id]').length === 1`) || undefined);
        await pressReferenceKey(send, 'Escape');
        await waitFor(name + ' escape', async () => await evaluate(`!document.querySelector('${dialog}').open`) || undefined);
        await evaluate(`document.querySelector('${host} .trigger').click()`);
        await waitFor(name + ' query reset', async () => await evaluate(`document.querySelector('${dialog}').open && document.querySelector('${dialog} input').value === ''`) || undefined);
        await send('Emulation.setEmulatedMedia', {features: [{name:'forced-colors', value:'active'}]});
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('${dialog} button:disabled')).opacity`), '1');
        await send('Emulation.setEmulatedMedia', {features: []});
        await pressReferenceKey(send, 'Escape');
        await waitFor(name + ' final close', async () => await evaluate(`!document.querySelector('${dialog}').open`) || undefined);
      }
    });
  } finally {await rm(dir, {recursive: true, force: true});}
});
