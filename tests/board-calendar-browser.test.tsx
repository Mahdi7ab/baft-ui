import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('board moves and calendar disclosures work in all three adapters',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-board-calendar-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: ['angular/kanban-board.ts', 'angular/calendar-heatmap.ts'].map(file => resolve(file)),
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const source = (file: string) => JSON.stringify(resolve(file));
      const compiled = (file: string) => JSON.stringify(join(dir, 'angular', file + '.js'));
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createComponent} from '@angular/core';
        import {createApplication} from '@angular/platform-browser';
        import {createElement} from 'react';
        import {flushSync} from 'react-dom';
        import {createRoot} from 'react-dom/client';
        import {createApp, h, reactive, nextTick} from 'vue';
        import {BaftKanbanBoard as ReactBoard} from ${source('react/kanban-board.tsx')};
        import {BaftCalendarHeatmap as ReactCalendar} from ${source('react/calendar-heatmap.tsx')};
        import {BaftKanbanBoard as VueBoard} from ${source('vue/kanban-board.ts')};
        import {BaftCalendarHeatmap as VueCalendar} from ${source('vue/calendar-heatmap.ts')};
        import {BaftKanbanBoardComponent} from ${compiled('kanban-board')};
        import {BaftCalendarHeatmapComponent} from ${compiled('calendar-heatmap')};
        (async () => {
          const app = await createApplication();
          const columns = [{id: 'todo', label: 'To do'}, {id: 'done', label: 'Done'}];
          const initial = [{id: 'a', columnId: 'todo', title: 'Review'}, {id: 'b', columnId: 'todo', title: 'Ship'}];
          const calendar = {label: 'Activity', locale: 'en', year: 2024, values: [{date: '2024-02-29', value: 5}]};
          const state = {angular: {cards: initial, disabled: false, accept: true}, react: {cards: initial, disabled: false, accept: true},
            vue: reactive({cards: initial, disabled: false, accept: true})};
          const requests = {angular: [], react: [], vue: []};
          const update = (name, request) => {
            requests[name].push(request);
            const current = state[name];
            if (current.accept) current.cards = current.cards.map(card => card.id === request.cardId ? {...card, columnId: request.toColumnId} : card);
          };
          const board = createComponent(BaftKanbanBoardComponent, {environmentInjector: app.injector, hostElement: document.querySelector('#angular-board')});
          for (const [key, value] of Object.entries({label: 'Workflow', locale: 'en', columns, cards: initial, movable: true})) board.setInput(key, value);
          board.instance.cardMove.subscribe(request => {
            update('angular', request); board.setInput('cards', state.angular.cards); queueMicrotask(() => app.tick());
          });
          app.attachView(board.hostView);
          const heat = createComponent(BaftCalendarHeatmapComponent, {environmentInjector: app.injector, hostElement: document.querySelector('#angular-calendar')});
          for (const [key, value] of Object.entries(calendar)) heat.setInput(key, value);
          app.attachView(heat.hostView);
          const react = createRoot(document.querySelector('#react'));
          function renderReact() {
            flushSync(() => react.render([createElement(ReactBoard, {key: 'b', label: 'Workflow', locale: 'en', columns,
              cards: state.react.cards, disabled: state.react.disabled, movable: true, onCardMove: request => {update('react', request); renderReact();}}),
              createElement(ReactCalendar, {key: 'c', ...calendar})]));
          }
          renderReact();
          createApp({render: () => h('div', [h(VueBoard, {label: 'Workflow', locale: 'en', columns, cards: state.vue.cards,
            disabled: state.vue.disabled, movable: true, onCardMove: request => update('vue', request)}), h(VueCalendar, calendar)])}).mount('#vue');
          app.tick();
          Object.assign(window, {requests, async setFlags(name, flags) {
            Object.assign(state[name], flags);
            if (name === 'angular') {board.setInput('disabled', state.angular.disabled); app.tick();}
            if (name === 'react') renderReact();
            await nextTick();
          }});
        })().catch(error => {document.querySelector('output').textContent = String(error.stack || error);});
      `}, bundle: true, jsx: 'automatic', nodePaths: [resolve('node_modules')], outfile: join(dir, 'fixture.js')});
      for (const name of ['tokens', 'kanban-board', 'calendar-heatmap', 'accessibility']) {
        await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
      }
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><html lang="en" dir="rtl" data-theme="dark"><meta charset="utf-8">
        ${['tokens', 'kanban-board', 'calendar-heatmap', 'accessibility'].map(name => '<link rel="stylesheet" href="' + name + '.css">').join('')}
        <style>main {inline-size: 280px}</style><main><div id="angular"><div id="angular-board"></div><div id="angular-calendar"></div></div>
        <div id="react" hidden></div><div id="vue" hidden></div></main><output></output><script src="fixture.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(html).href});
        await waitFor('board fixture', async () => await evaluate("document.querySelector('output')?.textContent || Boolean(window.setFlags)") || undefined)
          .then(value => assert.equal(value, true, String(value)));
        for (const name of ['angular', 'react', 'vue']) {
          const host = '#' + name;
          await evaluate(`for (const id of ['angular','react','vue']) document.getElementById(id).hidden = id !== '${name}'`);
          const select = host + ' [data-board-card="a"] select';
          await evaluate(`(() => {const s = document.querySelector(${JSON.stringify(select)}); s.focus(); s.value='done'; s.dispatchEvent(new Event('change', {bubbles:true}));})()`);
          await waitFor(name + ' move and focus', async () => await evaluate(`document.activeElement?.matches('${host} [data-board-column="done"] [data-board-card="a"] select')`) || undefined);
          assert.deepEqual(await evaluate(`window.requests.${name}[0]`), {cardId: 'a', fromColumnId: 'todo', toColumnId: 'done'});
          assert.match(await evaluate(`document.querySelector('${host} [role=status]').textContent`), /Move requested: Review to Done/);
          await evaluate(`window.setFlags('${name}', {accept:false})`);
          await evaluate(`(() => {const s = document.querySelector('${host} [data-board-card="b"] select'); s.value='done'; s.dispatchEvent(new Event('change', {bubbles:true}));})()`);
          assert.equal(await evaluate(`document.querySelector('${host} [data-board-card="b"] select').value`), 'todo');
          await evaluate(`window.setFlags('${name}', {accept:true, disabled:true})`);
          assert.equal(await evaluate(`document.querySelector('${host} [data-board-card="b"] select').disabled && !document.querySelector('${host} .bf-kanban__handle')`), true);
          await evaluate(`window.setFlags('${name}', {disabled:false})`);
          await evaluate(`(() => {
            const handle = document.querySelector('${host} [data-board-card="b"] .bf-kanban__handle');
            const target = document.querySelector('${host} [data-board-column="done"]'), transfer = new DataTransfer();
            handle.dispatchEvent(new DragEvent('dragstart', {bubbles:true, dataTransfer:transfer}));
            target.dispatchEvent(new DragEvent('dragover', {bubbles:true, cancelable:true, dataTransfer:transfer}));
            window.dragTransfer = transfer;
          })()`);
          await waitFor(name + ' drop target highlight', async () => await evaluate(`document.querySelector('${host} [data-board-column="done"]').hasAttribute('data-over')`) || undefined);
          await evaluate(`document.querySelector('${host} [data-board-column="done"]').dispatchEvent(
            new DragEvent('drop', {bubbles:true, cancelable:true, dataTransfer:window.dragTransfer}))`);
          await waitFor(name + ' drop', async () => await evaluate(`!!document.querySelector('${host} [data-board-column="done"] [data-board-card="b"]')`) || undefined);
          assert.deepEqual(await evaluate(`window.requests.${name}[2]`), {cardId: 'b', fromColumnId: 'todo', toColumnId: 'done'});
          const calendarState = await evaluate(`(() => {const f = document.querySelector('${host} .bf-calendar-heatmap');
            return [f.querySelectorAll('.bf-calendar-heatmap__day[data-level]').length,
              f.querySelector('time').getAttribute('datetime'), f.querySelector('.bf-calendar-heatmap__scroll').scrollWidth > 280];})()`);
          assert.deepEqual(calendarState, [366, '2024-02-29', true]);
          await evaluate(`document.querySelector('${host} .bf-calendar-heatmap summary').focus()`);
          await pressReferenceKey(send, 'Enter');
          await waitFor(name + ' calendar disclosure', async () => await evaluate(
            `document.querySelector('${host} .bf-calendar-heatmap details').open`) || undefined);
          const fitsLongLabels = await evaluate(`(() => {
            return ['.bf-kanban', '.bf-calendar-heatmap'].every(selector => {
              const root = document.querySelector('${host} ' + selector);
              const label = root.querySelector(selector === '.bf-kanban' ? 'h2' : 'figcaption strong');
              const original = label.textContent; label.textContent = 'LongLabel'.repeat(40);
              const fits = root.scrollWidth <= root.clientWidth + 1;
              label.textContent = original; return fits;
            });
          })()`);
          assert.equal(fitsLongLabels, true, name + ' wraps long titles');
          // A later focus choice must survive the deferred card focus restoration.
          await evaluate(`(() => {
            const select = document.querySelector('${host} [data-board-card="b"] select');
            select.focus(); select.value = 'todo'; select.dispatchEvent(new Event('change', {bubbles: true}));
            document.querySelector('${host} .bf-calendar-heatmap summary').focus();
            window.boardFrameDone = false;
            requestAnimationFrame(() => requestAnimationFrame(() => window.boardFrameDone = true));
          })()`);
          await waitFor(name + ' focus restoration frame', async () => await evaluate('window.boardFrameDone') || undefined);
          assert.equal(await evaluate(`document.activeElement === document.querySelector('${host} .bf-calendar-heatmap summary')`),
            true, name + ' preserves the later focus choice');
        }
      });
    } finally {await rm(dir, {recursive: true, force: true});}
  });
