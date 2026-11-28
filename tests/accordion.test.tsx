import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {existsSync} from 'node:fs';
import {copyFile, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {setTimeout as delay} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {BaftAccordion} from '../react/accordion';

const items = [
  {id: 'shipping', label: 'ارسال سفارش', content: 'پیگیری مرسوله'},
  {id: 'payment', label: 'پرداخت', content: 'رسید پرداخت'},
];

test('React renders named native disclosures and normalizes initial open IDs', () => {
  const defaults = ['unknown', 'payment', 'shipping', 'shipping'];
  function markup(multiple = false) {
    return renderToStaticMarkup(<BaftAccordion items={items} label="جزئیات سفارش" multiple={multiple} defaultOpenIds={defaults}/>);
  }
  const single = markup();
  assert.match(single, /role="group" aria-label="جزئیات سفارش"/);
  assert.match(single, /<details[^>]*id="shipping"[^>]* name="[^"]+" open=""><summary[^>]*><span>ارسال سفارش<\/span>/);
  assert.match(single, /aria-hidden="true" focusable="false"/);
  assert.match(single, /پیگیری مرسوله/);
  assert.equal((single.match(/ open=""/g) ?? []).length, 1);
  const multiple = markup(true);
  assert.doesNotMatch(multiple, / name=/);
  assert.equal((multiple.match(/ open=""/g) ?? []).length, 2);
  assert.doesNotMatch(renderToStaticMarkup(<BaftAccordion items={items} label="  "/>), /aria-label|role=| open=/);
});

const browser = [process.env.CHROME_BIN, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find(path => path && existsSync(path));

async function waitFor<T>(read: () => Promise<T | undefined>): Promise<T> {
  for (let i = 0; i < 100; i++) {
    const result = await read();
    if (result !== undefined) return result;
    await delay(50);
  }
  throw Error('Timed out waiting for the accordion fixture');
}

test('standalone Angular compiles and both adapters toggle through native browser input', {timeout: 60_000}, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-accordion-'));
  try {
    const {options} = readConfiguration(resolve('angular/tsconfig.json'));
    const {diagnostics} = performCompilation({rootNames: [resolve('angular/accordion/index.ts')], options: {
      ...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir,
    }});
    assert.equal(formatDiagnostics(diagnostics), '');

    await t.test('click, Tab, Enter, Space, group isolation, change events and RTL theme', {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
      await writeFixture(dir);
      const profile = join(dir, 'profile');
      const fixture = pathToFileURL(join(dir, 'fixture.html')).href;
      const chrome = spawn(browser!, ['--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
        '--disable-gpu', '--disable-background-networking', '--no-first-run', `--user-data-dir=${profile}`,
        '--remote-debugging-port=0', fixture], {stdio: 'ignore', windowsHide: true});
      const exit = once(chrome, 'exit');
      void exit.catch(() => {});
      let socket: WebSocket | undefined;
      try {
        const port = await waitFor(async () => (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')
          .catch(() => undefined))?.split(/\r?\n/)[0] || undefined);
        const url = await waitFor(async () => {
          const tabs = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
          return (tabs as {url: string; webSocketDebuggerUrl: string}[]).find(tab => tab.url === fixture)?.webSocketDebuggerUrl;
        });
        socket = new WebSocket(url);
        await once(socket, 'open');
        const send = cdp(socket);
        async function evaluate(expression: string) {
          const result = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
          assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description ?? result.exceptionDetails?.text);
          return result.result.value;
        }
        await waitFor(async () => (await evaluate('document.readyState === "complete"')) || undefined);
        await waitFor(async () => await evaluate('window.accordionReady === true') || undefined);
        const {root: documentNode} = await send('DOM.getDocument', {});
        for (const [index, framework] of ['React', 'Angular'].entries()) {
          const run = (expression: string) => evaluate(`window.accordions.${framework}.${expression}`);
          const state = async (expected: string[], changes: string[][]) => {
            assert.deepEqual(await run('snapshot()'), {open: expected, changes}, framework);
          };
          const press = async (key: string, code: string, virtualKey: number) => {
            for (const type of ['keyDown', 'keyUp']) {
              const text = type === 'keyDown' ? ({Enter: '\r', Space: ' '} as Record<string, string>)[code] : undefined;
              await send('Input.dispatchKeyEvent', {type, key, code, text, windowsVirtualKeyCode: virtualKey});
            }
          };

          async function verifyExpanded(expanded: boolean) {
            const {nodeId} = await send('DOM.querySelector', {nodeId: documentNode.nodeId,
              selector: `section:nth-child(${index + 1}) .bf-accordion-summary`});
            const {nodes} = await send('Accessibility.getPartialAXTree', {nodeId, fetchRelatives: false});
            assert.equal(nodes[0].name?.value, 'ارسال سفارش', framework);
            assert.equal(nodes[0].properties.find((property: {name: string}) => property.name === 'expanded')?.value.value,
              expanded, framework);
          }
          await state(['shipping'], []);
          await verifyExpanded(true);
          assert.equal(await run('verifyLayout()'), true, framework);
          await run('start.focus()');
          await press('Tab', 'Tab', 9);
          assert.equal(await run('focused()'), 'shipping', framework);
          await press('Enter', 'Enter', 13);
          await state([], [[]]);
          await verifyExpanded(false);
          await press('Tab', 'Tab', 9);
          assert.equal(await run('focused()'), 'payment', framework);
          await press(' ', 'Space', 32);
          await state(['payment'], [[], ['payment']]);
          assert.equal(await run('focused()'), 'payment', framework);

          await run('click("shipping")');
          await state(['shipping'], [[], ['payment'], ['shipping']]);
          assert.equal(await run('verifyIndependentGroups()'), true, framework);
          await run('clickNested()');
          await state(['shipping'], [[], ['payment'], ['shipping']]);
          assert.equal(await run('nestedIsOpen()'), true, framework);
          await run('rerender()');
          await state(['shipping'], [[], ['payment'], ['shipping']]);

          await run('enableMultiple()');
          await run('click("payment")');
          await state(['payment', 'shipping'], [[], ['payment'], ['shipping'], ['payment', 'shipping']]);
          await run('click("shipping")');
          await state(['payment'], [[], ['payment'], ['shipping'], ['payment', 'shipping'], ['payment']]);
          await run('click("payment")');
          const multipleChanges = [[], ['payment'], ['shipping'], ['payment', 'shipping'], ['payment'], []];
          await state([], multipleChanges);

          await run('click("payment")');
          await state(['payment'], [...multipleChanges, ['payment']]);
          await run('replacePayment()');
          await run('click("payment")');
          await state(['payment'], [...multipleChanges, ['payment'], ['payment']]);
          await run('click("shipping")');
          await run('enableSingle()');
          const regrouped = await run('snapshot()');
          assert.equal(regrouped.open.length, 1, framework);
          assert.deepEqual(regrouped.changes.at(-1), regrouped.open, framework);
        }
      } finally {
        socket?.close();
        chrome.kill();
        await exit.catch(() => {});
      }
    });
  } finally {
    await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
  }
});

function cdp(socket: WebSocket) {
  let id = 0;
  return async (method: string, params: object) => {
    const requestId = ++id;
    return new Promise<any>((resolve, reject) => {
      const listener = (event: MessageEvent) => {
        const message = JSON.parse(event.data as string);
        if (message.id !== requestId) return;
        clearTimeout(timeout);
        socket.removeEventListener('message', listener);
        message.error ? reject(Error(message.error.message)) : resolve(message.result);
      };
      const timeout = setTimeout(() => {
        socket.removeEventListener('message', listener);
        reject(Error(`Chrome did not answer ${method}`));
      }, 5000);
      socket.addEventListener('message', listener);
      socket.send(JSON.stringify({id: requestId, method, params}));
    });
  };
}

async function writeFixture(dir: string) {
  for (const name of ['tokens', 'accordion']) await copyFile(`styles/${name}.css`, join(dir, `${name}.css`));
  await writeFile(join(dir, 'fixture.html'), `<!doctype html>
    <html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="accordion.css">
    <style>body{font:1rem system-ui} section{inline-size:min(100%, 18rem);padding-block-end:1em}</style>
    <main></main><script src="fixture.js"></script></html>`);
  await build({stdin: {loader: 'tsx', resolveDir: process.cwd(), contents: `
    import '@angular/compiler';
    import {Component, createComponent, ViewChild} from '@angular/core';
    import {createApplication} from '@angular/platform-browser';
    import React from 'react';
    import {createRoot} from 'react-dom/client';
    import {flushSync} from 'react-dom';
    import {BaftAccordion} from './react/accordion';
    import {BaftAccordionComponent} from ${JSON.stringify(join(dir, 'angular/accordion/index.js'))};

    const delay = () => new Promise(resolve => setTimeout(resolve, 40));
    const source = ${JSON.stringify(items)};
    const nestedItems = [{id: 'shipping', label:'نشانی', content:'تهران'}];
    class Templates { nestedItems = nestedItems; }
    ViewChild('shipping', {static: true})(Templates.prototype, 'shipping');
    Component({standalone: true, imports: [BaftAccordionComponent], template: \`
      <ng-template #shipping>پیگیری مرسوله <baft-accordion label="نشانی سفارش" [items]="nestedItems"/></ng-template>
    \`})(Templates);

    window.accordionReady = (async () => {
      const app = await createApplication();
      const templates = createComponent(Templates, {environmentInjector: app.injector});
      templates.changeDetectorRef.detectChanges();
      window.accordions = {};
      for (const framework of ['React','Angular']) {
        const host = document.createElement('section');
        const start = document.createElement('button'); start.textContent = 'قبل از جزئیات';
        const mount = document.createElement(framework === 'Angular' ? 'baft-accordion' : 'div');
        const sibling = document.createElement(framework === 'Angular' ? 'baft-accordion' : 'div');
        host.append(start, mount, sibling); document.querySelector('main').append(host);
        const changes = [];
        const openChange = value => changes.push(value);
        let items = [{...source[0], content: framework === 'Angular' ? templates.instance.shipping :
          <>پیگیری مرسوله <BaftAccordion items={nestedItems} label="نشانی سفارش"/></>}, source[1]];
        let defaults = ['missing', 'payment', 'shipping'];
        function setup(el, initial, onOpenChange) {
          if (framework === 'React') {
            const root = createRoot(el);
            return props => flushSync(() => root.render(<BaftAccordion {...initial} {...props} onOpenChange={onOpenChange}/>));
          }
          const ref = createComponent(BaftAccordionComponent, {environmentInjector: app.injector, hostElement: el});
          app.attachView(ref.hostView);
          if (onOpenChange) ref.instance.openChange.subscribe(onOpenChange);
          return props => {
            for (const [key, value] of Object.entries({...initial, ...props})) ref.setInput(key, value);
            app.tick();
          };
        }
        const update = setup(mount, {label: 'جزئیات سفارش'}, openChange);
        update({items, defaultOpenIds: defaults});
        setup(sibling, {items: source, defaultOpenIds: ['shipping']})();
        const group = framework === 'Angular' ? mount : mount.firstElementChild;
        const details = () => [...group.children].filter(el => el.localName === 'details');
        const find = id => details().find(el => el.dataset.baftAccordionId === id);
        const nestedGroup = () => find('shipping').querySelector('.bf-accordion');
        window.accordions[framework] = {
          start,
          focused: () => document.activeElement?.parentElement.dataset.baftAccordionId,
          snapshot: async () => {
            await delay();
            return {open: details().filter(el => el.open).map(el => el.dataset.baftAccordionId), changes};
          },
          click: id => find(id).firstElementChild.click(),
          clickNested: () => nestedGroup().querySelector('summary').click(),
          nestedIsOpen: () => nestedGroup().querySelector('details').open,
          rerender: () => {
            items = [{...items[1], label: 'روش پرداخت'}, items[0]];
            update({items, defaultOpenIds: ['payment']});
          },
          enableMultiple: () => update({items, multiple: true}),
          enableSingle: () => update({items, multiple: false}),
          replacePayment: () => {
            update({items: items.filter(item => item.id !== 'payment'), multiple: true});
            update({items, multiple: true});
          },
          verifyIndependentGroups: () => {
            const a = find('shipping');
            const b = sibling.querySelector('details');
            const c = nestedGroup().querySelector('details');
            return a.open && b.open && a.name !== b.name && a.name !== c.name;
          },
          verifyLayout: () => {
            const item = find('shipping');
            const summary = item.firstElementChild;
            const text = summary.firstElementChild;
            const icon = summary.lastElementChild;
            const rectangle = el => el.getBoundingClientRect();
            const light = getComputedStyle(group).backgroundColor;
            const rtl = getComputedStyle(summary).direction === 'rtl' && rectangle(icon).right < rectangle(text).right;
            host.dir = 'ltr';
            const ltr = getComputedStyle(summary).direction === 'ltr' && rectangle(icon).left > rectangle(text).left;
            host.dir = 'rtl';
            host.dataset.theme = 'dark';
            const dark = getComputedStyle(group).backgroundColor;
            return group.getAttribute('role') === 'group' && group.getAttribute('aria-label') === 'جزئیات سفارش' &&
              summary.textContent.trim() === 'ارسال سفارش' && !summary.hasAttribute('role') &&
              icon.getAttribute('aria-hidden') === 'true' && rectangle(summary).height >= 44 && rtl && ltr && light !== dark &&
              item.querySelector('.bf-accordion-panel').textContent.includes('پیگیری مرسوله') && host.scrollWidth <= host.clientWidth;
          },
        };
      }
      await delay();
      return true;
    })();
  `}, nodePaths: [resolve('node_modules')], bundle: true, outfile: join(dir, 'fixture.js')});
}
