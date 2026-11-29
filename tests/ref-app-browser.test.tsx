import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {createServer} from 'vite';
import {componentCategories, componentCount} from '../examples/component-catalog';

const browser = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find(path => path && existsSync(path));

async function waitFor<T>(description: string, read: () => Promise<T | undefined>): Promise<T> {
  for (let i = 0; i < 160; ++i) {
    const value = await read();
    if (value !== undefined) return value;
    await delay(50);
  }
  throw Error(`Timed out waiting for ${description}`);
}

function cdp(socket: WebSocket) {
  let id = 0;
  return (method: string, params: object = {}) => new Promise<any>((resolve, reject) => {
    const requestId = ++id;
    const listener = (event: MessageEvent) => {
      const response = JSON.parse(event.data as string);
      if (response.id !== requestId) return;
      clearTimeout(timeout);
      socket.removeEventListener('message', listener);
      response.error ? reject(Error(response.error.message)) : resolve(response.result);
    };
    const timeout = setTimeout(() => {
      socket.removeEventListener('message', listener);
      reject(Error(`Chrome did not answer ${method}`));
    }, 5000);
    socket.addEventListener('message', listener);
    socket.send(JSON.stringify({id: requestId, method, params}));
  });
}

test('reference app restores deep links and browser history under a site subdirectory',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, async () => {
    const profile = await mkdtemp(join(tmpdir(), 'baft-navigation-'));
    const server = await createServer({root: 'examples', base: '/baft-ui/', configFile: false, logLevel: 'silent',
      server: {host: '127.0.0.1', port: 0, watch: null, ws: false}});
    try {
      await server.listen();
      const base = server.resolvedUrls!.local[0];
      assert.equal(new URL(base).pathname, '/baft-ui/');
      const chrome = spawn(browser!, ['--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
        '--disable-gpu', '--disable-background-networking', '--no-first-run', `--user-data-dir=${profile}`,
        '--remote-debugging-port=0', 'about:blank'], {stdio: 'ignore', windowsHide: true});
      const exit = once(chrome, 'exit').catch(() => {});
      let socket: WebSocket | undefined;
      try {
        const port = await waitFor('Chrome port', async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')
          .catch(() => undefined))?.split(/\r?\n/)[0] || undefined);
        const url = await waitFor('Chrome page', async () => {
          const tabs: {type: string; webSocketDebuggerUrl: string}[] = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
          return tabs.find(tab => tab.type === 'page')?.webSocketDebuggerUrl;
        });
        socket = new WebSocket(url);
        await once(socket, 'open');
        const send = cdp(socket);
        async function evaluate(expression: string) {
          const result = await send('Runtime.evaluate', {expression, returnByValue: true});
          if (result.exceptionDetails?.text === 'Execution context was destroyed.') return undefined;
          assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description ?? result.exceptionDetails?.text);
          return result.result.value;
        }
        async function expectPage(suffix: string, heading: string, focused = false) {
          const url = base + suffix;
          await waitFor(`${url} → ${heading}`, async () => {
            const state = await evaluate(`(() => {
              const h1 = document.querySelector('main h1');
              return [location.href, h1?.textContent, document.title, document.activeElement === h1];
            })()`);
            return state?.[0] === url && state[1] === heading && state[2] === `${heading} | برنامهٔ مرجع بافت` && (!focused || state[3])
              ? true : undefined;
          });
          assert.equal(await evaluate(`document.querySelector('.bf-shell-header .ref-appearance-link').getAttribute('href')`), '#/settings');
        }
        async function open(suffix: string, heading: string) {
          const result = await send('Page.navigate', {url: base + suffix});
          assert.ok(!result.errorText, result.errorText);
          await expectPage(suffix, heading);
        }

        async function clickHeader(href: string) {
          await evaluate(`document.querySelector('header a[href="${href}"]').click()`);
        }
        async function expectAppearance(theme: string, palette: string, direction: string, fontStack: string) {
          assert.deepEqual(await evaluate(`(() => {
            const app = document.querySelector('.ref-app');
            const shell = app.firstElementChild;
            return [shell.dataset.theme, shell.dataset.palette, getComputedStyle(app).direction,
              getComputedStyle(app).getPropertyValue('--ui-font-fa').trim(),
              shell.querySelector('.bf-shell-header button[aria-pressed]').getAttribute('aria-pressed')];
          })()`), [theme, palette, direction, fontStack, String(theme === 'dark')]);
        }
        async function selectSetting(name: string, value: string) {
          await evaluate(`(() => {
            const select = document.querySelector('select[name="${name}"]');
            select.value = '${value}';
            select.dispatchEvent(new Event('change', {bubbles: true}));
          })()`);
        }
        async function expectSidebar(label: string, links: string[], active: string[] = []) {
          const state = await evaluate(`(() => {
            const nav = document.querySelector('.bf-shell-side nav');
            return [nav.getAttribute('aria-label'), Array.from(nav.querySelectorAll('a'), a => a.getAttribute('href')),
              Array.from(nav.querySelectorAll('[aria-current="page"]'), a => a.getAttribute('href'))];
          })()`);
          assert.deepEqual(state, [label, links, active]);
        }
        const demoLinks = ['#/demo', '#/orders', '#/dispatch', '#/editor'];
        const docsLinks = Object.keys(componentCategories).map(category => `#/docs/categories/${category}`);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});

        await open('', 'بافت UI');
        await expectAppearance('light', 'blue', 'rtl', "'Baft Vazir', Tahoma, sans-serif");
        const landingActions = '.ref-landing-actions a';
        assert.equal(await evaluate(`document.querySelector('.ref-landing-count').textContent`),
          `${componentCount.toLocaleString('fa')} کامپوننت React در کاتالوگ`);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('${landingActions}'), a =>
          [a.textContent, a.getAttribute('href')])`), [['شروع کار', '#/get-started'], ['مشاهدهٔ دمو', '#/demo']]);
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 568, deviceScaleFactor: 1, mobile: true});
        assert.deepEqual(await evaluate(`(() => {
          const [primary, demo] = Array.from(document.querySelectorAll('${landingActions}'), a => a.getBoundingClientRect());
          return [innerWidth, document.documentElement.scrollWidth === document.documentElement.clientWidth,
            primary.left >= 0 && primary.right <= innerWidth && primary.top >= 0 && primary.bottom <= innerHeight,
            primary.height >= 44, primary.bottom <= demo.top];
        })()`), [320, true, true, true, true]);
        await evaluate(`document.querySelector('.ref-landing h1').focus()`);
        for (const href of ['#/get-started', '#/demo']) {
          await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9});
          await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9});
          assert.equal(await evaluate(`document.activeElement.getAttribute('href')`), href);
        }
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13});
        await expectPage('#/demo', 'نمای کلی', true);
        await evaluate('history.back()');
        await expectPage('', 'بافت UI', true);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate('document.querySelector(\'.ref-content a[href="#/get-started"]\').click()');
        await expectPage('#/get-started', 'شروع کار', true);
        assert.deepEqual(await evaluate(`(() => {
          const guide = document.querySelector('.ref-guide');
          const terminal = guide.querySelector('pre');
          const frameworks = [...guide.querySelector('.ref-guide-frameworks').children];
          return {
            direction: getComputedStyle(terminal).direction,
            commands: terminal.textContent.split('\\n'),
            frameworks: frameworks.map(framework => [framework.querySelector('h3').textContent,
              ...Array.from(framework.querySelectorAll('code'), code => code.textContent)]),
          };
        })()`), {
          direction: 'ltr',
          commands: ['git clone https://github.com/Mahdi7ab/baft-ui.git', 'cd baft-ui', 'npm ci', 'npm run dev'],
          frameworks: [
            ['React', 'react/index.tsx', 'styles/tokens.css', 'styles/react.css'],
            ['Angular', 'angular/index.ts', 'styles/tokens.css', 'styles/angular-controls.css'],
          ],
        });
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.deepEqual(await evaluate(`(() => {
          const code = document.querySelector('.ref-guide pre');
          return [innerWidth, document.documentElement.scrollWidth === document.documentElement.clientWidth,
            code.scrollWidth === code.clientWidth];
        })()`), [320, true, true]);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate('document.querySelector(\'.ref-content a[href="#/demo"]\').click()');
        await expectPage('#/demo', 'نمای کلی', true);
        await evaluate('history.back()');
        await expectPage('#/get-started', 'شروع کار', true);
        await evaluate('history.back()');
        await expectPage('', 'بافت UI', true);
        await evaluate('history.forward()');
        await expectPage('#/get-started', 'شروع کار', true);

        await evaluate(`document.querySelector('.ref-content a[href="#/get-started/react"]').click()`);
        await expectPage('#/get-started/react', 'شروع کار با React', true);
        const examplePath = new URL('../examples/first-order-form.tsx', import.meta.url);
        const sameLines = (source: string) => source.replace(/\r\n/g, '\n').trimEnd();
        const compiledSource = await readFile(examplePath, 'utf8');
        assert.equal(sameLines(await evaluate(`document.querySelector('.ref-guide pre code').textContent`)), sameLines(compiledSource));
        assert.deepEqual(await evaluate(`(() => {
          const form = document.querySelector('.ref-guide-preview form');
          const input = form.querySelector('input');
          const label = form.querySelector('label');
          label.click();
          form.querySelector('button').click();
          return [getComputedStyle(form).direction, getComputedStyle(document.querySelector('.ref-guide pre')).direction,
            label.textContent.trim(), label.control === input, document.activeElement === input, input.validity.valueMissing,
            document.getElementById(input.getAttribute('aria-describedby'))?.textContent, form.querySelector('[role="status"]').textContent];
        })()`), ['rtl', 'ltr', 'شمارهٔ سفارش *', true, true, true, 'مثلاً ۱۰۲۴', '']);
        await send('Input.insertText', {text: '۱۰۲۴'});
        await evaluate(`document.querySelector('.ref-guide-preview button').click()`);
        await waitFor('the submitted order number', async () => await evaluate(
          `document.querySelector('.ref-guide-preview [role="status"]').textContent === 'شمارهٔ واردشده: ۱۰۲۴'`) || undefined);
        assert.equal(await evaluate('location.hash'), '#/get-started/react');
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate(`document.querySelector('.ref-content a[href="#/get-started"]').click()`);
        await expectPage('#/get-started', 'شروع کار', true);

        await evaluate(`document.querySelector('.ref-content a[href="#/get-started/angular"]').click()`);
        await expectPage('#/get-started/angular', 'شروع کار با Angular', true);
        const angularSource = await readFile(new URL('../examples/angular-order-alerts.component.ts', import.meta.url), 'utf8');
        const codeBlocks = await evaluate(`Array.from(document.querySelectorAll('.ref-guide pre'), pre =>
          [getComputedStyle(pre).direction, pre.querySelector('code').textContent])`);
        assert.deepEqual(codeBlocks.map(([direction]: [string, string]) => direction), ['ltr', 'ltr']);
        assert.equal(sameLines(codeBlocks[0][1]), "@import '../baft-ui/styles/tokens.css';\n@import '../baft-ui/styles/angular-controls.css';");
        assert.equal(sameLines(codeBlocks[1][1]), sameLines(angularSource));
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
        assert.equal(await evaluate('document.documentElement.scrollWidth === document.documentElement.clientWidth'), true);
        await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate(`document.querySelector('.ref-content a[href="#/get-started"]').click()`);
        await expectPage('#/get-started', 'شروع کار', true);

        await clickHeader('#/demo');
        await expectPage('#/demo', 'نمای کلی', true);
        await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('header nav a'), a => a.getAttribute('href'))`),
          ['#/', '#/demo', '#/docs']);
        await evaluate(`window.demoHeader = document.querySelector('.bf-shell-header');
          window.demoHeader.querySelector('button[aria-pressed]').click()`);
        await clickHeader('#/settings');
        await expectPage('#/settings', 'تنظیمات', true);
        assert.equal(await evaluate(`document.querySelector('header [aria-current="page"]').getAttribute('href')`), '#/settings');
        assert.equal(await evaluate(`document.querySelector('select[name="theme"]').value`), 'dark');
        await selectSetting('palette', 'jade');
        await selectSetting('font', 'system');
        await selectSetting('direction', 'ltr');
        await clickHeader('#/docs');
        await expectPage('#/docs', 'مستندات', true);
        await expectSidebar('منوی مستندات', docsLinks);
        assert.equal(await evaluate(`document.querySelector('.bf-shell-header') === window.demoHeader`), true);
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
        await evaluate(`document.querySelector('.bf-shell-side a[href="#/docs/categories/data"]').click()`);
        await expectPage('#/docs/categories/data', 'داده و گردش‌کار', true);
        await expectSidebar('منوی مستندات', docsLinks, ['#/docs/categories/data']);
        await evaluate(`location.hash = '#/docs/components/data-grid'`);
        await expectPage('#/docs/components/data-grid', 'گرید داده', true);
        await expectSidebar('منوی مستندات', docsLinks);
        await clickHeader('#/demo');
        await expectPage('#/demo', 'نمای کلی', true);
        await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');

        await send('Emulation.setDeviceMetricsOverride', {width: 375, height: 812, deviceScaleFactor: 1, mobile: false});
        await clickHeader('#/docs');
        await expectPage('#/docs', 'مستندات', true);
        assert.equal(await evaluate(`document.documentElement.scrollWidth`), 375);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-shell-side nav')).display`), 'none');
        await evaluate(`document.querySelector('.bf-shell-toggle').focus()`);
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13});
        assert.equal(await evaluate(`document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded')`), 'true');
        await evaluate(`document.querySelector('.bf-shell-side a[href="#/docs/categories/data"]').focus()`);
        await send('Input.dispatchKeyEvent', {type: 'keyDown', key: 'Escape', windowsVirtualKeyCode: 27});
        await send('Input.dispatchKeyEvent', {type: 'keyUp', key: 'Escape', windowsVirtualKeyCode: 27});
        assert.deepEqual(await evaluate(`(() => {
          const toggle = document.querySelector('.bf-shell-toggle');
          return [toggle.getAttribute('aria-expanded'), document.activeElement === toggle];
        })()`), ['false', true]);
        await evaluate(`document.querySelector('.bf-shell-toggle').click()`);
        await waitFor('expanded docs menu', async () => await evaluate(
          `document.querySelector('.bf-shell-toggle').getAttribute('aria-expanded') === 'true'`) || undefined);
        await evaluate(`document.querySelector('.bf-shell-side a[href="#/docs/categories/data"]').click()`);
        await expectPage('#/docs/categories/data', 'داده و گردش‌کار', true);
        assert.equal(await evaluate(`getComputedStyle(document.querySelector('.bf-shell-side nav')).display`), 'none');
        await send('Emulation.clearDeviceMetricsOverride');

        await send('Page.reload');
        await waitFor('a fresh document after reload', async () => await evaluate(
          `document.readyState === 'complete' && !window.demoHeader`) || undefined);
        await expectPage('#/docs/categories/data', 'داده و گردش‌کار');
        await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
        await clickHeader('#/settings');
        await expectPage('#/settings', 'تنظیمات', true);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.settings select[name]'), select => select.value)`),
          ['jade', 'dark', 'ltr', 'system']);
        await selectSetting('theme', 'light');
        await expectAppearance('light', 'jade', 'ltr', 'system-ui, sans-serif');
        await selectSetting('theme', 'dark');

        // Distinct queries force full document loads rather than only a hash change.
        for (const [hash, heading] of Object.entries({overview: 'نمای کلی', orders: 'پیگیری سفارش‌ها',
          dispatch: 'هماهنگی ارسال', settings: 'تنظیمات', editor: 'ویرایشگر متن', gallery: 'کتابخانهٔ کامپوننت‌ها',
          'get-started/react': 'شروع کار با React', 'get-started/angular': 'شروع کار با Angular',
          docs: 'مستندات', 'docs/categories/data': 'داده و گردش‌کار', 'docs/components/data-grid': 'گرید داده'})) {
          await open(`?direct=${hash}#/${hash}`, heading);
          if (hash === 'overview') await expectSidebar('منوی دمو', demoLinks, ['#/demo']);
          if (hash === 'docs/categories/data') await expectSidebar('منوی مستندات', docsLinks, ['#/docs/categories/data']);
          if (hash === 'docs/components/data-grid') {
            await expectSidebar('منوی مستندات', docsLinks);
            await expectAppearance('dark', 'jade', 'ltr', 'system-ui, sans-serif');
          }
        }
        await evaluate(`window.location.hash = '#/docs/components/button'`);
        await expectPage('?direct=docs/components/data-grid#/docs/components/button', 'دکمه', true);
        await evaluate(`window.location.hash = '#/docs/components/missing'`);
        await expectPage('?direct=docs/components/data-grid#/docs/components/missing', 'صفحه پیدا نشد', true);
        await evaluate(`document.querySelector('.ref-content a[href="#/"]').click()`);
        await expectPage('?direct=docs/components/data-grid#/', 'بافت UI', true);

        await open('?poster=1#/gallery', 'کتابخانهٔ کامپوننت‌ها');
        assert.equal(await evaluate('document.querySelectorAll(".catalog[data-poster] .specimen").length'), componentCount);
        await waitFor('gallery poster dialogs', async () => await evaluate(`(() => {
          const frames = [...document.querySelectorAll('.catalog[data-poster] iframe')];
          return frames.length > 0 && frames.every(frame => frame.contentDocument?.querySelector('dialog[open]'));
        })()`) || undefined);
      } finally {
        socket?.close();
        chrome.kill();
        await exit;
      }
    } finally {
      await server.close();
      await rm(profile, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
    }
  });
