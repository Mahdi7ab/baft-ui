import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {DataGrid} from '../react/data-grid';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const sort = '.bf-grid-sort';
const toggle = '.ui-grid-toggle-cell > button';

test('forced colors mark grid controls and keyboard focus without moving the layout',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-grid-colors-'));
    try {
      const page = join(dir, 'index.html');
      const styles = ['tokens', 'data-grid'].map(name =>
        `<link rel="stylesheet" href="${pathToFileURL(resolve(`styles/${name}.css`)).href}">`).join('');
      const fixture = renderToStaticMarkup(<DataGrid rows={[{id: 1, name: 'Item one'}]}
        rowKey={row => row.id} columns={[{field: 'name', header: 'Name'}]}
        sortable renderDetail={row => `Details for ${row.name}`}/>);
      await writeFile(page, `<!doctype html><html lang="en"><head><meta charset="utf-8">${styles}</head>
        <body><main>${fixture}</main></body></html>`);

      await withChromiumBrowser(async ({send, evaluate}) => {
        const media = (value: string) => send('Emulation.setEmulatedMedia', {
          media: 'screen', features: [{name: 'forced-colors', value}],
        });
        await media('none');
        await send('Page.navigate', {url: pathToFileURL(page).href});
        await waitFor('grid and its linked styles', async () => (await evaluate(
          `document.readyState === 'complete' && document.styleSheets.length === 2 &&
            !!document.querySelector('${sort}') && !!document.querySelector('${toggle}')`)) || undefined);
        assert.ok(await evaluate(`matchMedia('(forced-colors: none)').matches`));

        const bounds = () => evaluate(`Array.from(document.querySelectorAll('.ui-data-grid, .ui-data-grid *'),
          el => { const {x, y, width, height} = el.getBoundingClientRect(); return [x, y, width, height]; })`);
        const decoration = () => evaluate(`getComputedStyle(document.querySelector('${sort}')).textDecorationLine`);
        const borders = () => evaluate(`(() => {
          const css = getComputedStyle(document.querySelector('${toggle}'));
          return ['Top', 'Right', 'Bottom', 'Left'].map(side =>
            [css['border' + side + 'Style'], parseFloat(css['border' + side + 'Width']), css['border' + side + 'Color']]);
        })()`);
        const normal = await bounds();
        assert.equal(await decoration(), 'none');
        for (const [, width] of await borders()) assert.equal(width, 0);

        await media('active');
        assert.ok(await evaluate(`matchMedia('screen and (forced-colors: active)').matches`));
        // Sample the browser's system palette with the same CSS properties as the controls.
        const palette = await evaluate(`(() => {
          const probe = document.createElement('button');
          probe.style.cssText = 'position:absolute; border:1px solid ButtonText; outline:2px dashed Highlight';
          document.body.append(probe);
          const css = getComputedStyle(probe);
          const colors = {border: css.borderTopColor, focus: css.outlineColor};
          probe.remove();
          return colors;
        })()`);
        assert.match(await decoration(), /\bunderline\b/);
        for (const [style, width, color] of await borders()) {
          assert.equal(style, 'solid');
          assert.ok(width > 0);
          assert.equal(color, palette.border);
        }
        assert.deepEqual(await bounds(), normal, 'forced-color cues must not change grid geometry');

        for (const selector of ['.ui-data-grid', sort, toggle]) {
          await pressReferenceKey(send, 'Tab');
          const focus = await evaluate(`(() => {
            const el = document.querySelector('${selector}');
            const css = getComputedStyle(el);
            return {keyboard: document.activeElement === el && el.matches(':focus-visible'),
              style: css.outlineStyle, color: css.outlineColor, width: parseFloat(css.outlineWidth)};
          })()`);
          assert.ok(focus.keyboard, `Tab should move keyboard focus to ${selector}`);
          assert.equal(focus.style, 'dashed', selector);
          assert.equal(focus.color, palette.focus, selector);
          assert.ok(focus.width > 0, selector);
          assert.deepEqual(await bounds(), normal, `focus on ${selector} must not move the grid`);
        }
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
