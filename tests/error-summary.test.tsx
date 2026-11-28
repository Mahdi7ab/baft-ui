import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { formatDiagnostics, performCompilation, readConfiguration } from '@angular/compiler-cli';
import { build } from 'esbuild';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { BaftErrorSummary, type BaftErrorSummaryItem } from '../react/error-summary';

const errors: readonly BaftErrorSummaryItem[] = [
  { fieldId: 'contact:ایمیل[0]', message: 'ایمیل را وارد کنید' },
  { fieldId: 'missing', message: 'فیلد در فرم نیست' },
  { fieldId: 'disabled', message: 'فیلد غیرفعال است' },
  { fieldId: 'hidden', message: 'فیلد پنهان است' },
  { fieldId: 'inert', message: 'فیلد در بخش غیرفعال است' },
  { fieldId: 'aria-hidden', message: 'فیلد از فناوری کمکی پنهان است' },
  { fieldId: 'section', message: 'این بخش قابل تمرکز نیست' },
  { fieldId: ' ', message: 'خطای بدون فیلد' },
  { message: '<strong>خطای فرم</strong>' },
];

const initialMarkup = renderToString(<BaftErrorSummary errors={errors} />);

test('React SSR exposes a Persian heading, list, field actions and a persistent live status', () => {
  assert.match(initialMarkup, /<section[^>]*aria-label="لطفاً خطاهای فرم را برطرف کنید"[^>]*tabindex="-1"/);
  assert.match(initialMarkup, /<h2[^>]*>لطفاً خطاهای فرم را برطرف کنید<\/h2>/);
  assert.match(initialMarkup, /<div[^>]*role="status"[^>]*>[^<]*ایمیل را وارد کنید/);
  assert.match(initialMarkup, /<ul[^>]*><li><button[^>]*type="button">ایمیل را وارد کنید<\/button>/);
  assert.match(initialMarkup, /<li>&lt;strong&gt;خطای فرم&lt;\/strong&gt;<\/li>/);
  assert.equal((initialMarkup.match(/<button/g) ?? []).length, 7);
  assert.match(renderToString(<BaftErrorSummary errors={[]} />), /^<div[^>]*role="status"><\/div>$/);
  assert.doesNotMatch(renderToString(<BaftErrorSummary errors={errors} autoFocus />), /autofocus/i);
});

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find(path => path && existsSync(path));

test('standalone Angular compiles with strict template checking', { timeout: 60_000 }, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-error-summary-'));
  try {
    const { options } = readConfiguration(resolve('angular/tsconfig.json'));
    const { diagnostics } = performCompilation({
      rootNames: [resolve('angular/error-summary/index.ts')],
      options: { ...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir },
    });
    assert.equal(formatDiagnostics(diagnostics), '');
    await t.test('field activation and opt-in focus in both adapters', { skip: !chrome && 'Set CHROME_BIN to run' }, async () => {
      await build({ stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler';
        import { createApplication } from '@angular/platform-browser';
        import { createComponent } from '@angular/core';
        import { BaftErrorSummaryComponent } from ${JSON.stringify(join(dir, 'angular/error-summary/index.js'))};
        import React from 'react';
        import { hydrateRoot } from 'react-dom/client';
        import { flushSync } from 'react-dom';
        import { BaftErrorSummary } from './react/error-summary';
        import { focusErrorField } from './shared/error-summary';
        const errors = ${JSON.stringify(errors)};
        const form = document.querySelector('form'), outside = document.querySelector('#outside');
        const field = document.getElementById(errors[0].fieldId);
        const result = document.querySelector('output');
        const check = (value, label) => { if (!value) throw Error(label); };
        let submissions = 0;
        form.addEventListener('submit', event => { event.preventDefault(); submissions++; });
        const element = (errors, heading, autoFocus) => <BaftErrorSummary {...{errors, heading, autoFocus}} />;
        (async () => {
          const app = await createApplication();
          for (const framework of ['React', 'Angular']) {
            const host = document.getElementById(framework);
            const expect = (value, label) => check(value, framework + ': ' + label);
            const status = () => host.querySelector('[role=status]');
            const panel = () => host.querySelector('section');
            const focusIs = target => document.activeElement === target;
            let render, dispose;
            outside.focus();
            if (framework === 'React') {
              const ssrPanel = panel(), hydrationErrors = [];
              const hydrated = Promise.withResolvers();
              function View({ errors, heading, autoFocus }) {
                React.useEffect(hydrated.resolve, []);
                return element(errors, heading, autoFocus);
              }
              const root = hydrateRoot(host, <View errors={errors} />, { onRecoverableError: error => hydrationErrors.push(error) });
              await hydrated.promise;
              expect(panel() === ssrPanel && !hydrationErrors.length, 'server markup not reused');
              render = (errors, heading, autoFocus) => flushSync(() => root.render(<View {...{errors, heading, autoFocus}} />));
              dispose = () => root.unmount();
            } else {
              const ref = createComponent(BaftErrorSummaryComponent, { environmentInjector: app.injector, hostElement: host });
              app.attachView(ref.hostView);
              render = (errors, heading, autoFocus) => {
                ref.setInput('errors', errors);
                if (heading !== undefined) ref.setInput('heading', heading);
                ref.setInput('autoFocus', autoFocus);
                app.tick();
              };
              dispose = () => ref.destroy();
              render([]);
              const before = status();
              expect(before && !before.textContent.trim() && !panel(), 'invalid empty render');
              render(errors);
              expect(status() === before, 'live region replaced when errors arrived');
            }
            const liveRegion = status();
            expect(focusIs(outside), 'moved focus without request');
            expect(panel().getAttribute('aria-label') === 'لطفاً خطاهای فرم را برطرف کنید', 'default heading');
            expect(panel().querySelectorAll('li').length === errors.length, 'list count');
            expect(!panel().querySelector('strong'), 'error rendered as HTML');
            const buttons = [...panel().querySelectorAll('button')];
            expect(buttons.length === 7 && buttons.every(button => button.type === 'button'), 'field buttons');
            buttons[0].focus();
            const ring = getComputedStyle(buttons[0]);
            expect(ring.outlineStyle === 'solid' && ring.outlineWidth === '2px', 'focus indicator');
            const url = location.href;
            buttons[0].click();
            expect(focusIs(field), 'literal Persian/punctuated id not focused');
            buttons.slice(1).forEach(button => {
              button.focus(); button.click();
              expect(focusIs(button), 'moved focus for unavailable target: ' + button.textContent);
            });
            expect(location.href === url && !submissions, 'activation navigated or submitted the form');

            render(errors, 'Review the form', true);
            expect(focusIs(panel()), 'did not honor opt-in');
            expect(panel().querySelector('h2').textContent === 'Review the form', 'heading override');
            field.focus();
            render([{ message: 'شناسه'.repeat(80), fieldId: errors[0].fieldId }], 'Review the form', true);
            expect(focusIs(field), 'stole focus again on error update');
            expect(status() === liveRegion && liveRegion.textContent.includes('شناسه'), 'updated errors not announced');
            for (const direction of ['rtl', 'ltr']) {
              form.dir = direction;
              expect(getComputedStyle(panel()).direction === direction, 'direction did not inherit');
              expect(form.scrollWidth <= form.clientWidth, 'long error overflows');
            }
            render([], 'Review the form', true);
            expect(!panel() && status() === liveRegion && !liveRegion.textContent.trim(), 'empty state');
            render(errors, 'Review the form', true);
            expect(focusIs(panel()), 'not focused when errors returned');
            dispose();
          }
          app.destroy();
          const shadow = document.querySelector('#shadow').attachShadow({ mode: 'open' });
          const localField = document.createElement('input'), trigger = document.createElement('button');
          localField.id = field.id;
          shadow.append(trigger, localField);
          focusErrorField(trigger, localField.id);
          check(shadow.activeElement === localField, 'escaped the shadow root');
          localField.remove();
          trigger.focus();
          focusErrorField(trigger, field.id);
          check(shadow.activeElement === trigger, 'fell back to the document');
          result.textContent = 'PASSED';
        })().catch(error => { result.textContent = 'FAILED: ' + error.message; });
      ` }, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'run.js') });
      for (const name of ['error-summary', 'tokens']) await copyFile(resolve('styles', name + '.css'), join(dir, name + '.css'));
      const page = join(dir, 'test.html');
      await writeFile(page, `<!doctype html><html lang="fa"><meta charset="utf-8">
        <link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="error-summary.css">
        <form dir="rtl" style="width: 288px"><div id="React">${initialMarkup}</div>
          <baft-error-summary id="Angular"></baft-error-summary>
          <input id="${errors[0].fieldId}"><input id="disabled" disabled>
          <div hidden><input id="hidden"></div><div inert><input id="inert"></div>
          <div aria-hidden="true"><input id="aria-hidden"></div><div id="section"></div>
        </form><button id="outside" type="button">Outside</button><div id="shadow"></div><output></output>
        <script>addEventListener('error', event => { document.querySelector('output').textContent = event.message; });</script>
        <script src="run.js"></script>`);
      const { stdout } = await promisify(execFile)(chrome!, [
        '--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), '--disable-gpu', '--disable-background-networking',
        `--user-data-dir=${join(dir, 'profile')}`, '--virtual-time-budget=6000', '--dump-dom', pathToFileURL(page).href,
      ], { timeout: 45000 });
      assert.equal(stdout.match(/<output>(.*?)<\/output>/)?.[1], 'PASSED');
    });
  } finally {
    await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
