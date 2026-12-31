// Run against the local reference app: node scripts/gallery-image.mjs http://localhost:5173
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
import {componentCatalog, componentCount, formatCatalogCount} from '../examples/component-catalog.ts';

const chrome = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find(path => path && existsSync(path));
if (!chrome) throw Error('Set CHROME_BIN to a Chromium executable');

const target = new URL(process.argv[2] ?? 'http://localhost:5173');
target.searchParams.set('poster', '1');
target.searchParams.set('lang', 'fa');
target.hash = '/gallery';
const countLabel = `${formatCatalogCount(componentCount)} مستقل`;
const expectedSpecimens = componentCatalog.map(({reactExport}) => reactExport);

const profile = await mkdtemp(join(tmpdir(), 'baft-gallery-'));
const proc = spawn(chrome, ['--headless', '--disable-gpu', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'],
  {stdio: 'ignore', windowsHide: true});
const exited = once(proc, 'exit').catch(() => {});
let socket;

async function wait(description, read) {
  for (let n = 0; n < 150; n++) {
    const value = await read();
    if (value) return value;
    await delay(100);
  }
  throw Error(`Timed out waiting for ${description}`);
}

try {
  const port = await wait('Chromium DevTools port', () => readFile(join(profile, 'DevToolsActivePort'), 'utf8')
    .then(text => text.split(/\r?\n/)[0]).catch(() => null));
  const page = await wait('the blank Chromium tab', async () => (await (await fetch(`http://127.0.0.1:${port}/json/list`,
    {signal: AbortSignal.timeout(5000)})).json()).find(tab => tab.type === 'page' && tab.url === 'about:blank'));
  socket = new WebSocket(page.webSocketDebuggerUrl);
  await once(socket, 'open', {signal: AbortSignal.timeout(5000)});

  let id = 0;
  const replies = new Map();
  socket.onmessage = event => {
    const reply = JSON.parse(event.data);
    replies.get(reply.id)?.(reply);
  };
  async function send(method, params = {}) {
    const requestId = ++id;
    const {promise, resolve, reject} = Promise.withResolvers();
    replies.set(requestId, resolve);
    const timeout = setTimeout(() => reject(Error(`Chromium did not answer ${method}`)), 15000);
    try {
      socket.send(JSON.stringify({id: requestId, method, params}));
      const reply = await promise;
      if (reply.error) throw Error(`${method}: ${reply.error.message}`);
      return reply.result;
    } finally {
      clearTimeout(timeout);
      replies.delete(requestId);
    }
  }
  async function evaluate(expression) {
    const {result, exceptionDetails} = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
    if (exceptionDetails) throw Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  await send('Emulation.setDeviceMetricsOverride', {width: 2200, height: 900, deviceScaleFactor: 1, mobile: false});
  // Beyond-viewport capture hides the viewport scrollbar. Measure in the same layout to keep both gutters.
  await send('Emulation.setScrollbarsHidden', {hidden: true});
  // Keep the published poster consistent across hosts with different themes.
  await send('Emulation.setEmulatedMedia', {features: [
    {name: 'prefers-reduced-motion', value: 'reduce'},
    {name: 'prefers-color-scheme', value: 'light'},
  ]});
  const navigation = await send('Page.navigate', {url: target.href});
  if (navigation.errorText) throw Error(`Cannot open ${target.href}: ${navigation.errorText}`);

  const ready = await wait(`the complete gallery at ${target.href}`, () => evaluate(`(() => {
    const catalog = document.querySelector('.catalog[data-poster]');
    if (catalog?.closest('.bf-shell')?.dataset.theme !== 'light') return null;
    const header = catalog?.querySelector(':scope > header > p');
    const frames = [...(catalog?.querySelectorAll('iframe') ?? [])];
    if (location.hash !== '#/gallery' || !header || !catalog.querySelector('.bf-editor-content') ||
        !frames.length || !frames.every(frame => frame.contentDocument?.querySelector('dialog[open]'))) return null;
    return {count: header.textContent.trim(), specimens: [...catalog.querySelectorAll('.catalog-grid > .specimen > h3')]
      .map(heading => heading.textContent.trim())};
  })()`));
  assert.equal(ready.count, countLabel, 'Gallery heading must show the local catalog count');
  assert.deepEqual(ready.specimens, expectedSpecimens, 'Gallery specimens must match the local catalog in order');
  assert.deepEqual(await evaluate(`(() => {
    const compare = document.querySelector('.bf-image-compare__stage');
    const before = compare?.querySelector('.bf-image-compare__before');
    const copy = document.querySelector('.bf-copy-field__control');
    const highlight = document.querySelector('.bf-text-highlight mark');
    const bulk = document.querySelector('.bf-bulk-action-bar');
    const metric = document.querySelector('.bf-metric-change__badge');
    const duration = document.querySelector('.bf-duration-display time');
    return [compare && getComputedStyle(compare).position, before && getComputedStyle(before).position,
      copy && getComputedStyle(copy).display, highlight && getComputedStyle(highlight).textDecorationLine,
      bulk && getComputedStyle(bulk).display, metric && getComputedStyle(metric).display, duration?.getAttribute('datetime')];
  })()`), ['relative', 'absolute', 'flex', 'underline', 'flex', 'flex', 'PT1H2M5S'], 'Gallery specimens must load their component styles');

  const clip = await evaluate(`(async () => {
    const catalog = document.querySelector('.catalog[data-poster]');
    await Promise.all([document, ...[...catalog.querySelectorAll('iframe')].map(frame => frame.contentDocument)]
      .map(doc => doc.fonts.ready));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const rect = catalog.getBoundingClientRect();
    const x = Math.floor(rect.left + scrollX), y = Math.floor(rect.top + scrollY);
    return {x, y, width: Math.ceil(rect.right + scrollX) - x, height: Math.ceil(rect.bottom + scrollY) - y, scale: 1};
  })()`);
  assert.ok(clip.width > 0 && clip.height > 0, 'Gallery crop must be nonempty');
  const shot = await send('Page.captureScreenshot', {format: 'png', captureBeyondViewport: true, clip});
  const png = Buffer.from(shot.data, 'base64');
  // The PNG header stores its width and height in the first chunk (IHDR).
  assert.equal(png.toString('ascii', 12, 16), 'IHDR');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [clip.width, clip.height], 'Poster must match the gallery crop');
  await writeFile(new URL('../docs/components.png', import.meta.url), png);
  console.log(`${ready.count} · ${ready.specimens.length} specimens · ${clip.width} × ${clip.height} px`);
} finally {
  socket?.close();
  proc.kill();
  await exited;
  await rm(profile, {recursive: true, force: true, maxRetries: 6, retryDelay: 150});
}
