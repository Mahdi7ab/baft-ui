import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {existsSync} from 'node:fs';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {promisify} from 'node:util';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftRecordDetails, BaftTimeline, type BaftRecordField, type BaftTimelineEvent} from '../react/record-views';

const longIdentifier = `BAFT-${'1234567890'.repeat(12)}`;
const fields: readonly BaftRecordField[] = [
  {label: 'شناسهٔ سفارش', value: longIdentifier},
  {label: 'مانده', value: 0},
  {label: 'گیرنده', value: 'سارا <همکار>'},
  {label: 'نشانی', value: null},
  {label: 'شمارهٔ پیگیری'},
  {label: 'یادداشت', value: '  '},
];
const events: readonly BaftTimelineEvent[] = [
  {id: 'approved', title: 'تأیید سفارش', dateTime: '2026-03-23T11:00:00+03:30', timeLabel: '۳ فروردین، ساعت ۱۱:۰۰', description: 'تأیید توسط واحد فروش'},
  {id: 'created', title: 'ثبت سفارش', dateTime: '2026-03-22T09:15:00Z'},
  {id: 'queued', title: 'در صف ارسال', dateTime: '2026-03-24T16:00:00Z'},
];

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find(path => path && existsSync(path));

function compileAngular(outDir: string) {
  const {options} = readConfiguration(resolve('angular/tsconfig.json'));
  const {diagnostics} = performCompilation({
    rootNames: [resolve('angular/record-views/index.ts')],
    options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir},
  });
  assert.equal(formatDiagnostics(diagnostics), '');
}

test('React SSR preserves zero, missing values, and machine-readable times', () => {
  const details = renderToStaticMarkup(<BaftRecordDetails fields={fields}/>);
  assert.match(details, /<dl\b.*<dt>مانده<\/dt><dd><bdi>0<\/bdi><\/dd>/);
  assert.equal(details.match(/<bdi>ثبت نشده<\/bdi>/g)?.length, 3);
  assert.match(details, /سارا &lt;همکار&gt;/);
  const timeline = renderToStaticMarkup(<BaftTimeline events={events}/>);
  assert.match(timeline, /<ol\b.*<li\b.*<time dateTime="2026-03-23T11:00:00\+03:30"><bdi>۳ فروردین، ساعت ۱۱:۰۰<\/bdi><\/time>/i);
  assert.ok(timeline.indexOf(events[0].title) < timeline.indexOf(events[1].title));
  assert.ok(timeline.indexOf(events[1].title) < timeline.indexOf(events[2].title));
});

test('record views compile as standalone Angular components', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-record-views-'));
  try {
    compileAngular(dir);
    await t.test('Angular and React render the same semantic lists and responsive LTR/RTL layouts', {
      skip: !chrome && 'Set CHROME_BIN to run',
    }, async () => {
      await build({
        stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
          import '@angular/compiler';
          import {createComponent} from '@angular/core';
          import {createApplication} from '@angular/platform-browser';
          import React from 'react';
          import {createRoot} from 'react-dom/client';
          import {flushSync} from 'react-dom';
          import {BaftRecordDetailsComponent, BaftTimelineComponent} from ${JSON.stringify(join(dir, 'angular/record-views/index.js'))};
          import {BaftRecordDetails, BaftTimeline} from './react/record-views';

          const fields = ${JSON.stringify(fields)}, events = ${JSON.stringify(events)};
          const result = document.querySelector('output');
          const text = (root, selector) => [...root.querySelectorAll(selector)].map(node => node.textContent.trim());

          (async () => {
            const app = await createApplication();
            for (const framework of ['angular', 'react']) {
              const container = document.createElement('div');
              container.dir = 'rtl';
              container.style.inlineSize = '100%';
              container.style.maxInlineSize = '30rem';
              document.body.append(container);
              const check = (ok, message) => {if (!ok) throw Error(framework + ': ' + message)};
              function mount(Component, AngularComponent, selector) {
                const host = document.createElement(framework === 'angular' ? selector : 'div');
                container.append(host);
                if (framework === 'angular') {
                  const ref = createComponent(AngularComponent, {environmentInjector: app.injector, hostElement: host});
                  app.attachView(ref.hostView);
                  return {host, render: props => {
                    for (const [key, value] of Object.entries(props)) ref.setInput(key, value);
                    app.tick();
                  }};
                }
                const root = createRoot(host);
                let current = {};
                return {host, render: props => {
                  current = {...current, ...props};
                  flushSync(() => root.render(<Component {...current}/>));
                }};
              }

              const details = mount(BaftRecordDetails, BaftRecordDetailsComponent, 'baft-record-details');
              const timeline = mount(BaftTimeline, BaftTimelineComponent, 'baft-timeline');
              details.render({}); timeline.render({});
              check(!details.host.querySelector('dl') && details.host.textContent.trim() === 'جزئیاتی برای نمایش وجود ندارد.', 'Persian details empty state');
              check(!timeline.host.querySelector('ol') && timeline.host.textContent.trim() === 'هنوز رویدادی ثبت نشده است.', 'Persian timeline empty state');

              details.render({fields}); timeline.render({events});
              check(details.host.querySelector('section').ariaLabel === 'جزئیات پرونده', 'default details label');
              check(timeline.host.querySelector('section').ariaLabel === 'تاریخچهٔ رویدادها', 'default timeline label');
              check(text(details.host, 'dl > div > dt').join('|') === fields.map(f => f.label).join('|'), 'semantic field labels in supplied order');
              check(text(details.host, 'dl > div > dd > bdi').join('|') === [fields[0].value, '0', 'سارا <همکار>', 'ثبت نشده', 'ثبت نشده', 'ثبت نشده'].join('|'), 'literal, isolated values; zero is not absent');
              const rows = () => [...timeline.host.querySelectorAll('ol > li')];
              check(text(timeline.host, 'ol > li > .bf-timeline-title').join('|') === events.map(e => e.title).join('|'), 'events are not sorted');
              check(rows().every((row, i) => row.querySelector('time').dateTime === events[i].dateTime), 'machine-readable timestamps');
              check(text(timeline.host, 'ol > li > time').join('|') === events.map(e => e.timeLabel ?? e.dateTime).join('|'), 'display text and timestamp fallback');
              check(text(timeline.host, '.bf-timeline-description').join('|') === events[0].description, 'optional event description');

              const pairs = [...details.host.querySelectorAll('dl > div')];
              const [first, second] = rows();
              for (const direction of ['rtl', 'ltr']) {
                container.dir = direction;
                const style = getComputedStyle(first), marker = getComputedStyle(first, '::before');
                const inlineStart = direction === 'rtl' ? 'Right' : 'Left';
                check(style.direction === direction && parseFloat(style['padding' + inlineStart]) > 0, 'timeline mirrors its leading inset');
                check(marker[inlineStart.toLowerCase()] === '0px', 'timeline marker mirrors without reordering');
                check(pairs[0].getBoundingClientRect().top === pairs[1].getBoundingClientRect().top, 'field grid uses available space');
                check(direction === 'rtl' ? pairs[0].offsetLeft > pairs[1].offsetLeft : pairs[0].offsetLeft < pairs[1].offsetLeft, 'field reading order mirrors');
                container.style.maxInlineSize = '10rem';
                check(pairs[0].getBoundingClientRect().top < pairs[1].getBoundingClientRect().top, 'field grid stacks in a narrow container');
                check(container.scrollWidth === container.clientWidth, 'long identifiers and timeline stay within the narrow container');
                container.style.maxInlineSize = '30rem';
              }

              timeline.render({events: [events[1], events[0]], label: 'Order history'});
              check(rows()[0] === second && rows()[1] === first, 'stable identity when caller reorders events');
              check(timeline.host.querySelector('section').ariaLabel === 'Order history', 'timeline label override');
              details.render({missingValue: 'Not supplied', label: 'Order details'});
              check(text(details.host, 'dd').slice(3).every(v => v === 'Not supplied'), 'missing value override');
              check(details.host.querySelector('section').ariaLabel === 'Order details', 'details label override');
              details.render({fields: [], emptyMessage: 'No details'});
              timeline.render({events: [], emptyMessage: 'No events'});
              check(!details.host.querySelector('dl') && details.host.textContent.trim() === 'No details', 'details empty override');
              check(!timeline.host.querySelector('ol') && timeline.host.textContent.trim() === 'No events', 'timeline empty override');
            }
            result.textContent = 'PASS';
          })().catch(error => result.textContent = error.message);
        `},
        nodePaths: [resolve('node_modules')], bundle: true, outfile: join(dir, 'app.js'),
      });
      for (const file of ['tokens.css', 'record-views.css']) await copyFile(resolve('styles', file), join(dir, file));
      const fixture = join(dir, 'fixture.html');
      await writeFile(fixture, '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="record-views.css"><output></output><script src="app.js"></script>');
      const {stdout} = await promisify(execFile)(chrome!, [
        '--headless', '--disable-gpu', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
        `--user-data-dir=${join(dir, 'profile')}`, '--virtual-time-budget=5000', '--dump-dom', pathToFileURL(fixture).href,
      ], {timeout: 45000});
      assert.equal(stdout.match(/<output>(.*?)<\/output>/)?.[1], 'PASS');
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
