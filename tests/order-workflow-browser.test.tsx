import assert from 'node:assert/strict';
import {execFile} from 'node:child_process';
import {mkdir, mkdtemp, rm} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {createRequire} from 'node:module';
import test from 'node:test';
import {promisify} from 'node:util';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const run = promisify(execFile);
const require = createRequire(import.meta.url);
const config = 'examples/workflows/vite.config.ts';

test('the standalone order journey works in React, Angular and Vue production builds', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 90_000,
}, async t => {
  const ngc = require.resolve('@angular/compiler-cli/package.json').replace(/package\.json$/, 'bundles/src/bin/ngc.js');
  await mkdir('dist', {recursive: true});
  const scratch = await mkdtemp(resolve('dist/.order-workflow-test-'));
  const compiled = join(scratch, 'compiled');
  const {build, preview} = await import('vite');
  let server: Awaited<ReturnType<typeof preview>> | undefined;
  try {
    await run(process.execPath, [ngc, '-p', 'examples/workflows/tsconfig.angular.json', '--outDir', compiled]);
    const options = {configFile: config, logLevel: 'silent' as const, build: {outDir: join(scratch, 'site')},
      resolve: {alias: {'/order-workflow-angular-entry.js': join(compiled, 'examples/workflows/angular/main.js')}}};
    await build(options);
    server = await preview({...options, preview: {host: '127.0.0.1', port: 0}});
    const base = server.resolvedUrls!.local[0];
    await withChromiumBrowser(async ({send, evaluate}) => {
      await send('Emulation.setDeviceMetricsOverride', {width: 360, height: 800, deviceScaleFactor: 1, mobile: false});
      for (const adapter of ['react', 'angular', 'vue']) await t.test(adapter, async () => {
        const page = base + `workflows/${adapter}/`;
        await send('Page.navigate', {url: page});
        const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
        const press = (key: 'Tab' | 'Enter') => pressReferenceKey(send, key);
        const focus = (selector: string) => until(`focus: ${selector}`, `document.activeElement?.matches(${JSON.stringify(selector)})`);
        const text = (selector: string) => evaluate(`document.querySelector(${JSON.stringify(selector)})?.textContent?.trim()`);
        const submit = 'button[type="submit"]';
        const recipient = 'input[name="recipient"]';
        const quantity = 'input[name="quantity"]';
        const target = (name: string) => `[data-order-focus="${name}"]`;
        const expectPending = async () => {
          await focus(target('pending'));
          assert.equal(await text(target('pending')), 'در حال ثبت سفارش…');
          assert.equal(await evaluate(`document.querySelector('${submit}').disabled && document.querySelector('form').getAttribute('aria-busy') === 'true'`), true);
        };
        await until('form ready', `location.href === ${JSON.stringify(page)} && !!document.querySelector('form')`);
        assert.match(await text('main > p'), /نمونه.*۵.*خطای موجودی.*خطای موقت/);
        assert.equal(await evaluate(`document.documentElement.dir`), 'rtl');
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('main')).display`), 'grid');
        assert.match(await evaluate(`getComputedStyle(document.querySelector('main')).fontFamily`), /Baft Vazir/);
        assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true);

        await press('Tab'); await focus(recipient);
        await press('Enter'); await focus('.bf-error-summary');
        assert.equal(await evaluate(`document.querySelectorAll('.bf-error-summary li').length`), 2);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(quantity)}).getAttribute('aria-invalid')`), 'true');
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(quantity)}).getAttribute('aria-describedby').split(' ').some(id => document.getElementById(id)?.textContent.includes('وارد کنید.'))`), true);
        await press('Tab'); await focus('.bf-error-summary__action');
        await press('Enter'); await focus(recipient);
        await send('Input.insertText', {text: 'سارا احمدی'});
        // Tab order can include the remaining summary link earlier in the form, not between fields.
        await press('Tab'); await focus(quantity);
        await send('Input.insertText', {text: '۶'});
        await until('corrected errors clear', `!document.querySelector('.bf-error-summary')`);
        await press('Enter'); await expectPending();
        await focus('.bf-error-summary');
        assert.equal(await evaluate(`document.querySelectorAll('.bf-error-summary li').length`), 1);
        const stockError = await text('.bf-error-summary__action');
        assert.match(stockError, /۵ عدد موجود است/);
        assert.match(stockError, /تعداد را کم کنید/);
        assert.deepEqual(await evaluate(`[...document.querySelectorAll('form input[aria-invalid="true"]')].map(e => e.name)`), ['quantity']);
        assert.equal(await evaluate(`document.querySelector(${JSON.stringify(quantity)}).getAttribute('aria-describedby')?.split(/\\s+/)
          .some(id => document.getElementById(id)?.textContent.trim() === ${JSON.stringify(stockError)})`), true);
        assert.deepEqual(await evaluate(`[...document.querySelectorAll('form input')].map(e => [e.value, e.readOnly || e.matches(':disabled')])`), [['سارا احمدی', false], ['۶', false]]);
        assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true);

        await press('Tab'); await focus('.bf-error-summary__action');
        await press('Enter'); await focus(quantity);
        await pressReferenceKey(send, 'a', {accelerator: true});
        await send('Input.insertText', {text: '۲'});
        await until('stock error clears', `!document.querySelector('.bf-error-summary') && document.querySelector(${JSON.stringify(quantity)}).value === '۲'`);
        await press('Enter'); await expectPending();
        // Even a direct duplicate submit while pending must not consume the successful retry.
        await evaluate(`document.querySelector('form').dispatchEvent(new Event('submit', {bubbles: true, cancelable: true}))`);
        await focus(target('failure'));
        assert.equal(await text(target('failure')), 'ثبت سفارش موقتاً ممکن نیست');
        assert.equal(await text(submit), 'تلاش دوباره');
        assert.deepEqual(await evaluate(`[...document.querySelectorAll('form input')].map(e => [e.value, e.readOnly])`), [['سارا احمدی', true], ['۲', true]]);

        await press('Tab'); await focus(submit);
        await press('Enter'); await focus(target('pending'));
        await focus(target('success'));
        assert.equal(await text(target('success')), 'سفارش ثبت شد');
        assert.equal(await evaluate(`!!document.querySelector('form, dl')`), false);
        await press('Tab'); await focus('section button');
        await press('Enter'); await focus(target('result'));
        assert.deepEqual(await evaluate(`[...document.querySelectorAll('dl dd')].map(e => e.textContent.trim())`),
          ['ORD-1042', 'سارا احمدی', 'دفتر برنامه‌ریزی هفتگی', '۲']);
        await press('Tab'); await press('Enter'); await focus(recipient);
        assert.equal(await evaluate(`[...document.querySelectorAll('form input')].every(e => !e.value && !e.readOnly)`), true);
      });
    });
  } finally {
    const http = server?.httpServer;
    if (http) await new Promise<void>((resolve, reject) => http.close(error => error ? reject(error) : resolve()));
    await rm(scratch, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
  }
});
