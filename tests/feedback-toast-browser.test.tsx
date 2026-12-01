import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { build } from 'esbuild';
import { browser, withChromiumBrowser } from './helpers/reference-browser';

test('each outlet holds a timed toast across hover, focus transfer and unmount', { skip: !browser && 'Set CHROME_BIN' }, async () => {
  const dir = await mkdtemp(join(tmpdir(), 'baft-toast-'));
  try {
    const { readConfiguration, performCompilation, formatDiagnostics } = await import('@angular/compiler-cli');
    const { options } = readConfiguration(resolve('angular/tsconfig.json'));
    const compilation = performCompilation({ rootNames: [resolve('angular/feedback/notifications.ts')],
      options: { ...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir } });
    assert.equal(formatDiagnostics(compilation.diagnostics), '');
    const bundle = await build({ bundle: true, write: false, nodePaths: [resolve('node_modules')],
      stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
        import '@angular/compiler'; import {createApplication} from '@angular/platform-browser';
        import {createComponent} from '@angular/core';
        import {NotificationOutletComponent, ToastService} from ${JSON.stringify(join(dir, 'angular/feedback/notifications.js'))};
        import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
        import {NotificationOutlet} from './react/feedback/notifications';
        import {createApp, h, nextTick} from 'vue'; import {BaftNotificationOutlet} from './vue/feedback/notifications';
        import {ToastQueue} from './shared/feedback/toast';
        const wait = () => new Promise(resolve => setTimeout(resolve, 220));
        window.exercise = async framework => {
          const queue = new ToastQueue();
          const host = document.createElement('div'); document.body.append(host);
          let tick, unmount;
          if (framework === 'react') {
            const root = createRoot(host);
            flushSync(() => root.render(<NotificationOutlet queue={queue}/>));
            tick = () => flushSync(() => {}); unmount = () => root.unmount();
          } else if (framework === 'angular') {
            const app = await createApplication({providers:[{provide:ToastService,useValue:queue}]});
            const ref = createComponent(NotificationOutletComponent, {environmentInjector:app.injector,hostElement:host});
            app.attachView(ref.hostView); tick = () => app.tick(); unmount = () => app.destroy();
          } else {
            const app = createApp(() => h(BaftNotificationOutlet, {queue})); app.mount(host);
            tick = nextTick; unmount = () => app.unmount();
          }
          const results = [];
          for (const end of ['blur', 'leave', 'unmount']) {
            queue.notify('Timed', {duration:100, action:{label:'Undo',run(){}}});
            await tick();
            const notice = host.querySelector('.bf-notice'), [action, dismiss] = notice.querySelectorAll('button');
            notice.dispatchEvent(new MouseEvent('mouseenter'));
            action.focus(); dismiss.focus();
            if (end === 'leave') dismiss.blur(); else notice.dispatchEvent(new MouseEvent('mouseleave'));
            await wait(); results.push(queue.snapshot().length);
            if (end === 'unmount') unmount(); else if (end === 'blur') dismiss.blur();
            else notice.dispatchEvent(new MouseEvent('mouseleave'));
            await wait(); results.push(queue.snapshot().length);
          }
          host.remove(); return results;
        };
      ` } });
    await withChromiumBrowser(async ({ send, evaluate }) => {
      await send('Emulation.setFocusEmulationEnabled', { enabled: true });
      await evaluate(bundle.outputFiles[0].text);
      for (const framework of ['react', 'angular', 'vue']) {
        const result = await send('Runtime.evaluate', { expression: `window.exercise('${framework}')`, awaitPromise: true, returnByValue: true });
        assert.ok(!result.exceptionDetails, result.exceptionDetails?.exception?.description);
        assert.deepEqual(result.result.value, [1, 0, 1, 0, 1, 0], framework);
      }
    });
  } finally { await rm(dir, { recursive: true, force: true }); }
});
