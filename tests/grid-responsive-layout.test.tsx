import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {DataGrid} from '../react/data-grid';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('long grid values wrap and bounded grids retain their headers and keyboard scrolling',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-grid-layout-'));
    try {
      const rows = Array.from({length: 40}, (_, id) => ({id, name: `Order ${id}`, notes: 'Long delivery identifier '.repeat(60)}));
      const columns = [{field: 'id', header: 'ID'}, {field: 'name', header: 'Name'}, {field: 'notes', header: 'Notes'}];
      const auto = renderToStaticMarkup(<DataGrid rows={rows} columns={columns} rowKey={r => r.id} label="Automatic"/>);
      const pinned = renderToStaticMarkup(<DataGrid rows={rows} rowKey={r => r.id} label="Pinned"
        columns={[{...columns[0], width: 100, pinned: 'start'}, {...columns[1], width: 500}, {...columns[2], width: 100, pinned: 'end'}]}
        virtual={{rowHeight: 40, viewportHeight: 200, overscan: 2}}/>);
      const styles = ['tokens', 'data-grid'].map(name =>
        `<link rel="stylesheet" href="${pathToFileURL(resolve(`styles/${name}.css`)).href}">`).join('');
      const path = join(dir, 'index.html');
      await writeFile(path, `<!doctype html><html lang="en"><head><meta charset="utf-8">${styles}
        <style>body{margin:0} main{width:100%}</style></head><body><main>${auto}${pinned}</main></body></html>`);

      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(path).href});
        await waitFor('grid styles', async () => await evaluate(`document.readyState === 'complete' && document.styleSheets.length === 3`) || undefined);
        for (const width of [320, 768, 1280]) for (const direction of ['ltr', 'rtl']) {
          await send('Emulation.setDeviceMetricsOverride', {width, height: 800, deviceScaleFactor: 1, mobile: false});
          await evaluate(`document.documentElement.dir = '${direction}'`);
          const layout = await evaluate(`(() => {
            const grid = document.querySelector('[aria-label="Automatic"].ui-data-grid');
            const cell = grid.querySelector('tbody td:last-child');
            return {grid: grid.clientWidth, scroll: grid.scrollWidth, height: cell.getBoundingClientRect().height,
              page: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth};
          })()`);
          assert.equal(layout.page, layout.viewport, `${width} ${direction} page width`);
          assert.ok(layout.scroll <= Math.max(layout.grid, 560), `${width} ${direction} long value expanded the grid`);
          assert.ok(layout.height > 100, `${width} ${direction} long value did not wrap`);

          const sticky = await evaluate(`(() => {
            const grid = document.querySelector('[aria-label="Pinned"].ui-data-grid');
            grid.scrollTop = 320; grid.scrollLeft = '${direction}' === 'rtl' ? -150 : 150;
            const bounds = el => {const r = el.getBoundingClientRect(); return {left:r.left, right:r.right, top:r.top};};
            const rect = grid.getBoundingClientRect();
            return {grid:{left:rect.left + grid.clientLeft, right:rect.left + grid.clientLeft + grid.clientWidth, top:rect.top + grid.clientTop}, head:bounds(grid.querySelector('thead')),
              first:bounds(grid.querySelector('thead th:first-child')), last:bounds(grid.querySelector('thead th:last-child')),
              top:grid.scrollTop, left:grid.scrollLeft};
          })()`);
          assert.ok(sticky.top > 0, 'virtual grid should scroll vertically');
          assert.ok(Math.abs(sticky.head.top - sticky.grid.top) <= 2, `${width} ${direction} header should stick`);
          if (width === 320) {
            assert.ok(Math.abs(sticky.left) > 0, 'narrow grid should scroll horizontally');
            const start = direction === 'ltr' ? 'left' : 'right';
            const end = direction === 'ltr' ? 'right' : 'left';
            assert.ok(Math.abs(sticky.first[start] - sticky.grid[start]) <= 2, `start column should remain pinned ${direction} ${JSON.stringify(sticky)}`);
            assert.ok(Math.abs(sticky.last[end] - sticky.grid[end]) <= 2, `end column should remain pinned ${direction} ${JSON.stringify(sticky)}`);
          }
        }
        await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 800, deviceScaleFactor: 1, mobile: false});
        await evaluate(`document.documentElement.dir = 'rtl'; const grid = document.querySelector('[aria-label="Pinned"].ui-data-grid'); grid.scrollLeft = 0; grid.scrollTop = 0; grid.focus()`);
        assert.ok(await evaluate(`document.activeElement === grid`));
        await pressReferenceKey(send, 'ArrowLeft');
        await waitFor('keyboard horizontal scrolling', async () => await evaluate(`grid.scrollLeft < 0`) || undefined);
        assert.ok(await evaluate(`grid.matches(':focus-visible')`));
        await pressReferenceKey(send, 'ArrowDown');
        await waitFor('keyboard vertical scrolling', async () => await evaluate(`grid.scrollTop > 0`) || undefined);
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
