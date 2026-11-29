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
import {componentCount} from '../examples/component-catalog';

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
        }
        async function open(suffix: string, heading: string) {
          const result = await send('Page.navigate', {url: base + suffix});
          assert.ok(!result.errorText, result.errorText);
          await expectPage(suffix, heading);
        }

        await open('', 'بافت UI');
        await evaluate('document.querySelector(\'.ref-content a[href="#/get-started"]\').click()');
        await expectPage('#/get-started', 'شروع کار', true);
        await evaluate('document.querySelector(\'.ref-content a[href="#/demo"]\').click()');
        await expectPage('#/demo', 'نمای کلی', true);
        await evaluate('history.back()');
        await expectPage('#/get-started', 'شروع کار', true);
        await evaluate('history.back()');
        await expectPage('', 'بافت UI', true);
        await evaluate('history.forward()');
        await expectPage('#/get-started', 'شروع کار', true);

        // Distinct queries force full document loads rather than only a hash change.
        for (const [hash, heading] of Object.entries({overview: 'نمای کلی', orders: 'پیگیری سفارش‌ها',
          dispatch: 'هماهنگی ارسال', settings: 'تنظیمات', editor: 'ویرایشگر متن', gallery: 'کتابخانهٔ کامپوننت‌ها',
          docs: 'مستندات', 'docs/categories/data': 'داده و گردش‌کار', 'docs/components/data-grid': 'گرید داده'})) {
          await open(`?direct=${hash}#/${hash}`, heading);
          if (hash === 'overview') assert.equal(await evaluate(`document.querySelector('nav [aria-current="page"]').getAttribute('href')`), '#/demo');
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
