import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('React notices keep a visible border and a Highlight keyboard outline in forced colors, and can be dismissed',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-notice-colors-'));
    try {
      const page = pathToFileURL(join(dir, 'index.html'));
      const styles = ['tokens', 'feedback'].map(name =>
        `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url).href}">`).join('');
      await writeFile(page, `<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8">${styles}
        <div id="root"></div><span id="highlight-probe" style="forced-color-adjust:none;color:Highlight" hidden></span></html>`);
      const bundle = await build({bundle: true, write: false, stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
        import React from 'react';
        import {createRoot} from 'react-dom/client';
        import {flushSync} from 'react-dom';
        import {NotificationOutlet} from './react/feedback/notifications';
        import {ToastQueue} from './shared/feedback/toast';
        const queue = new ToastQueue();
        queue.notify('ارسال ناموفق بود', {variant: 'error', duration: 0});
        queue.notify('پیام ذخیره شد', {variant: 'success', duration: 0});
        const root = createRoot(document.getElementById('root'));
        flushSync(() => root.render(<NotificationOutlet queue={queue} />));
      `}});

      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'forced-colors', value: 'active'}]});
        await send('Emulation.setFocusEmulationEnabled', {enabled: true});
        await send('Page.navigate', {url: page.href});
        await waitFor('notice fixture and styles', async () => await evaluate(`
          document.readyState === 'complete' && document.querySelectorAll('link[rel=stylesheet]').length === 2 &&
          Array.from(document.querySelectorAll('link[rel=stylesheet]')).every(link => link.sheet)
        `) || undefined);
        assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), true);
        await evaluate(bundle.outputFiles[0].text);

        const borders = await evaluate(`Array.from(document.querySelectorAll('.bf-notice'), notice => {
          const style = getComputedStyle(notice);
          return {variant: notice.dataset.variant, style: style.borderInlineStartStyle,
            width: parseFloat(style.borderInlineStartWidth), color: style.borderInlineStartColor,
            background: style.backgroundColor};
        })`);
        assert.deepEqual(borders.map(({variant}: {variant: string}) => variant), ['error', 'success']);
        for (const border of borders) {
          assert.equal(border.style, border.variant === 'error' ? 'double' : 'solid', border.variant);
          assert.ok(border.width > 0, `${border.variant} notice must retain its border`);
          assert.notEqual(border.color, border.background, `${border.variant} border must stand out from its background`);
          assert.notEqual(border.color, 'rgba(0, 0, 0, 0)', `${border.variant} border must not be transparent`);
        }

        await pressReferenceKey(send, 'Tab');
        const focus = await evaluate(`(() => {
          const dismiss = document.querySelector('.bf-notice[data-variant="error"] button');
          const style = getComputedStyle(dismiss);
          return {focused: dismiss === document.activeElement && dismiss.matches(':focus-visible'),
            label: dismiss.getAttribute('aria-label'), style: style.outlineStyle,
            width: parseFloat(style.outlineWidth), color: style.outlineColor,
            highlight: getComputedStyle(document.getElementById('highlight-probe')).color};
        })()`);
        assert.equal(focus.focused, true);
        assert.equal(focus.label, 'بستن');
        assert.equal(focus.style, 'solid');
        assert.ok(focus.width > 0, 'keyboard focus must have a visible outline');
        assert.equal(focus.color, focus.highlight, 'keyboard focus must use system Highlight');

        await pressReferenceKey(send, 'Enter');
        await waitFor('React to remove the dismissed notice', async () => await evaluate(`
          !document.querySelector('.bf-notice[data-variant="error"]')
        `) || undefined);
        assert.deepEqual(await evaluate(`Array.from(document.querySelectorAll('.bf-notice'), notice => notice.dataset.variant)`), ['success']);
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
