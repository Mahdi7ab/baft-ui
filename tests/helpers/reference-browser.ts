import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {accessSync, constants, existsSync, statSync} from 'node:fs';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {isAbsolute, join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';

function resolveBrowser(): string | undefined {
  const configured = process.env.CHROME_BIN;
  if (process.env.BAFT_REQUIRE_BROWSER === '1') {
    assert.ok(configured && isAbsolute(configured),
      'BAFT_REQUIRE_BROWSER=1 requires CHROME_BIN to be an absolute path to Chrome or Chromium');
    try {
      accessSync(configured, constants.X_OK);
      if (!statSync(configured).isFile()) throw Error('Not a file');
    } catch (cause) {
      throw Error(`BAFT_REQUIRE_BROWSER=1 requires an executable CHROME_BIN; cannot use ${configured}`, {cause});
    }
    return configured;
  }
  return [configured, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
    .find(path => path && existsSync(path));
}

// Resolve on import so a missing required browser fails before tests can register a skip.
export const browser = resolveBrowser();

const replacedContext = /^Runtime\.evaluate: (Inspected target navigated or closed|Cannot find context with specified id|Execution context was destroyed\.)$/;

export async function waitFor<T>(description: string, read: () => Promise<T | undefined>, timeoutMs = 8_000): Promise<T> {
  const deadline = performance.now() + timeoutMs;
  let cause;
  do {
    try {
      const value = await read();
      if (value !== undefined) return value;
    } catch (error) {
      // A polling read may race navigation; do not retry an action or a different error.
      if (!(error instanceof Error) || !replacedContext.test(error.message)) throw error;
      cause = error;
    }
    await delay(50);
  } while (performance.now() < deadline);
  throw Error(`Timed out waiting for ${description}`, {cause});
}

// Chrome can announce its port before its HTTP endpoint is ready on a busy CI runner.
export async function readChromePage(port: string, request: typeof fetch = fetch): Promise<string | undefined> {
  try {
    const response = await request(`http://127.0.0.1:${port}/json/list`, {signal: AbortSignal.timeout(3_000)});
    if ([502, 503, 504].includes(response.status)) return undefined;
    if (!response.ok) throw Error(`Chrome page endpoint returned HTTP ${response.status}`);
    const tabs: {type: string; webSocketDebuggerUrl?: string}[] = await response.json();
    return tabs.find(tab => tab.type === 'page')?.webSocketDebuggerUrl;
  } catch (error) {
    if (error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError')) return undefined;
    const code = error instanceof TypeError ? (error.cause as {code?: string} | undefined)?.code : undefined;
    if (code && ['ECONNREFUSED', 'ECONNRESET', 'ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_SOCKET'].includes(code)) {
      return undefined;
    }
    throw error;
  }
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
      response.error ? reject(Error(`${method}: ${response.error.message}`)) : resolve(response.result);
    };
    const timeout = setTimeout(() => {
      socket.removeEventListener('message', listener);
      reject(Error(`Chrome did not answer ${method}`));
    }, 5000);
    socket.addEventListener('message', listener);
    socket.send(JSON.stringify({id: requestId, method, params}));
  });
}

export const docsFrameworkSelector = 'header select[name="docs-framework"]';

export async function chooseDocsFramework(evaluate: BrowserSession['evaluate'], framework: string) {
  await waitFor('framework selector', async () => await evaluate(
    `Boolean(document.querySelector(${JSON.stringify(docsFrameworkSelector)}))`) || undefined);
  await evaluate(`(() => {
    const select = document.querySelector(${JSON.stringify(docsFrameworkSelector)});
    select.value = ${JSON.stringify(framework)};
    select.dispatchEvent(new Event('change', {bubbles: true}));
  })()`);
}

const keyboardCodes = {Tab: 9, Enter: 13, Escape: 27, ' ': 32, PageUp: 33, PageDown: 34, End: 35, Home: 36,
  ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, a: 65};

export async function pressReferenceKey(send: ReturnType<typeof cdp>, key: keyof typeof keyboardCodes,
  {shift = false, accelerator = false}: {shift?: boolean; accelerator?: boolean} = {}) {
  const code = key === ' ' ? 'Space' : key === 'a' ? 'KeyA' : key;
  const params = {key, code, windowsVirtualKeyCode: keyboardCodes[key], modifiers: (shift ? 8 : 0) | (accelerator ? (process.platform === 'darwin' ? 4 : 2) : 0)};
  await send('Input.dispatchKeyEvent', {type: 'keyDown', ...params, text: key === 'Enter' ? '\r' : key === ' ' ? ' ' : undefined});
  await send('Input.dispatchKeyEvent', {type: 'keyUp', ...params});
}

type BrowserSession = {
  send: ReturnType<typeof cdp>;
  evaluate: (expression: string) => Promise<any>;
};

// The same headless browser can exercise either Vite's development server or the static build.
export async function withChromiumBrowser<T>(run: (session: BrowserSession) => Promise<T>): Promise<T> {
  assert.ok(browser, 'Set CHROME_BIN to run the reference app browser tests');
  const profile = await mkdtemp(join(tmpdir(), 'baft-chromium-'));
  const chrome = spawn(browser, ['--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
    '--disable-gpu', '--disable-background-networking', '--no-first-run', `--user-data-dir=${profile}`,
    '--remote-debugging-port=0', 'about:blank'], {stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true});
  const exit = once(chrome, 'exit').catch(() => {});
  let stderr = '';
  let spawnError: Error | undefined;
  chrome.stderr?.setEncoding('utf8').on('data', chunk => { stderr = (stderr + chunk).slice(-4096); });
  chrome.on('error', error => { spawnError = error; });
  let socket: WebSocket | undefined;
  try {
    const assertRunning = () => {
      if (spawnError) throw spawnError;
      if (chrome.exitCode !== null || chrome.signalCode !== null) {
        throw Error(`Chrome exited before CDP was ready (${chrome.exitCode ?? chrome.signalCode})`);
      }
    };
    let url: string;
    try {
      const port = await waitFor('Chrome port', async () => {
        assertRunning();
        const info = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(error => {
          // On Windows Chrome may briefly lock the port file while writing it.
          if (error.code !== 'ENOENT' && error.code !== 'EBUSY') throw error;
        });
        const port = info?.split(/\r?\n/)[0];
        return port && /^\d+$/.test(port) ? port : undefined;
      }, 25_000);
      url = await waitFor('Chrome page', async () => {
        assertRunning();
        return readChromePage(port);
      }, 25_000);
    } catch (cause) {
      throw Error(`Chrome startup failed: ${cause instanceof Error ? cause.message : cause}\nChrome stderr: ${stderr.trim() || '(empty)'}`, {cause});
    }
    socket = new WebSocket(url);
    await once(socket, 'open');
    const send = cdp(socket);
    async function evaluate(expression: string) {
      const result = await send('Runtime.evaluate', {expression, returnByValue: true});
      if (result.exceptionDetails?.text === 'Execution context was destroyed.') return undefined;
      assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description ?? result.exceptionDetails?.text);
      return result.result.value;
    }
    return await run({send, evaluate});
  } finally {
    socket?.close();
    chrome.kill();
    await exit;
    await rm(profile, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
  }
}

export async function withReferenceBrowser<T>(run: (session: BrowserSession & {base: string}) => Promise<T>, {workspaceLanguage = 'fa'}: {workspaceLanguage?: 'en' | 'fa'} = {}): Promise<T> {
  const scratch = await mkdtemp(join(tmpdir(), 'baft-ref-browser-'));
  try {
    const {createServer} = await import('vite');
    const server = await createServer({root: 'examples', base: '/baft-ui/', configFile: false, logLevel: 'silent',
      cacheDir: join(scratch, 'vite'), server: {host: '127.0.0.1', port: 0, watch: null, ws: false}});
    try {
      await server.listen();
      const base = server.resolvedUrls!.local[0];
      assert.equal(new URL(base).pathname, '/baft-ui/');
      return await withChromiumBrowser(async session => {
        if (workspaceLanguage === 'fa') {
          await session.send('Page.enable');
          await session.send('Page.addScriptToEvaluateOnNewDocument', {
            source: `try { localStorage.setItem('baft.workspace.language', 'fa'); } catch {}`,
          });
        }
        return await run({...session, base});
      });
    } finally {
      await server.close();
    }
  } finally {
    await rm(scratch, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
  }
}
