import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('editor preserves pressed, keyboard focus, and disabled cues in forced colors',
  {skip: !browser && 'Set CHROME_BIN to run'}, async t => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-editor-colors-'));
    try {
      await build({stdin: {resolveDir: process.cwd(), contents: `
        import {mountEditor} from './shared/editor';
        for (const id of ['enabled', 'disabled']) {
          const editor = mountEditor(document.getElementById(id), () => {}, () => {});
          editor.configure({toolbar: ['bold', 'italic', 'link'], disabled: id === 'disabled'});
          editor.write('<p><strong>Bold text</strong> and plain text</p>');
        }
      `}, bundle: true, outfile: join(dir, 'fixture.js')});
      const page = pathToFileURL(join(dir, 'index.html'));
      const styles = ['tokens', 'editor'].map(name =>
        `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url).href}">`).join('');
      await writeFile(page, `<!doctype html><meta charset="utf-8">${styles}
        <main><div id="enabled"></div><div id="disabled"></div></main><script src="fixture.js"></script>`);

      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Emulation.setEmulatedMedia', {media: 'screen', features: [{name: 'forced-colors', value: 'active'}]});
        await send('Page.navigate', {url: page.href});
        await waitFor('editor fixture and styles', async () => await evaluate(`
          document.readyState === 'complete' && document.querySelector('#disabled .bf-editor-tools button') !== null
        `) || undefined);
        assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), true);

        await t.test('Tab gives the toolbar button a visible dashed outline', async () => {
          await pressReferenceKey(send, 'Tab');
          const focus = await evaluate(`(() => {
            const el = document.querySelector('#enabled [data-action="bold"]');
            const css = getComputedStyle(el);
            return {focused: el === document.activeElement, focusVisible: el.matches(':focus-visible'),
              style: css.outlineStyle, width: parseFloat(css.outlineWidth)};
          })()`);
          assert.equal(focus.focused, true);
          assert.equal(focus.focusVisible, true);
          assert.equal(focus.style, 'dashed');
          assert.ok(focus.width > 0);
        });

        await t.test('the pressed command has a visible marker without a shadow', async () => {
          await evaluate(`(() => {
            const area = document.querySelector('#enabled .bf-editor-content');
            area.focus();
            getSelection().collapse(area.querySelector('strong').firstChild, 1);
          })()`);
          await waitFor('bold toolbar state', async () => await evaluate(`
            document.querySelector('#enabled [data-action="bold"]').getAttribute('aria-pressed') === 'true'
          `) || undefined);
          const [bold, italic] = await evaluate(`['bold', 'italic'].map(action => {
            const el = document.querySelector('#enabled [data-action="' + action + '"]');
            const marker = getComputedStyle(el, '::after');
            return {pressed: el.getAttribute('aria-pressed'), shadow: getComputedStyle(el).boxShadow,
              content: marker.content, style: marker.borderBlockEndStyle, width: parseFloat(marker.borderBlockEndWidth)};
          })`);
          assert.equal(bold.shadow, 'none');
          assert.notEqual(bold.content, 'none');
          assert.notEqual(bold.content, 'normal');
          assert.equal(bold.style, 'solid');
          assert.ok(bold.width > 0);
          assert.equal(italic.pressed, 'false');
          assert.equal(italic.width, 0, 'unpressed italic must not show the marker');
        });

        await t.test('the editing surface has its own visible focus indicator', async () => {
          const focus = await evaluate(`(() => {
            const el = document.querySelector('#enabled .bf-editor-content'), css = getComputedStyle(el);
            return {focused: el === document.activeElement, visible: el.matches(':focus-visible'),
              style: css.outlineStyle, width: parseFloat(css.outlineWidth), offset: parseFloat(css.outlineOffset)};
          })()`);
          assert.equal(focus.focused, true);
          assert.equal(focus.visible, true);
          assert.equal(focus.style, 'solid');
          assert.ok(focus.width > 0 && focus.offset < 0);
        });

        await t.test('disabled toolbar controls retain full opacity', async () => {
          const buttons = await evaluate(`Array.from(document.querySelectorAll('#disabled .bf-editor-tools button'), el => ({
            action: el.dataset.action, disabled: el.matches(':disabled'), opacity: getComputedStyle(el).opacity,
          }))`);
          assert.deepEqual(buttons, ['bold', 'italic', 'link'].map(action => ({action, disabled: true, opacity: '1'})));
        });
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
