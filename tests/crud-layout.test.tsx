import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CrudSimpleForm} from '../react/crud';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

test('CRUD toggles and text areas remain readable in narrow and wide layouts',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-crud-layout-'));
    try {
      const form = renderToStaticMarkup(<CrudSimpleForm fields={[
        {key: 'active', type: 'toggle', header: 'A long option label that may wrap on a narrow screen'},
        {key: 'name', header: 'Name'}, {key: 'notes', type: 'textarea', header: 'Notes'},
      ]} values={{}} onValuesChange={() => {}} onSave={() => {}}/>);
      const styles = ['tokens', 'crud'].map(name =>
        `<link rel="stylesheet" href="${pathToFileURL(resolve(`styles/${name}.css`)).href}">`).join('');
      const path = join(dir, 'index.html');
      await writeFile(path, `<!doctype html><html lang="en"><head><meta charset="utf-8">${styles}
        <style>body{margin:0}</style></head><body>${form}</body></html>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(path).href});
        await waitFor('form styles', async () => await evaluate(`document.readyState === 'complete' && document.styleSheets.length === 3`) || undefined);
        for (const width of [320, 768]) for (const direction of ['ltr', 'rtl']) {
          await send('Emulation.setDeviceMetricsOverride', {width, height: 800, deviceScaleFactor: 1, mobile: false});
          const layout = await evaluate(`(() => {
            document.documentElement.dir = '${direction}';
            const toggle = document.querySelector('.baft-crud-toggle'), label = toggle.querySelector('label');
            const input = toggle.querySelector('input'), area = document.querySelector('textarea');
            const before = input.checked; label.click();
            return {linked: label.control === input, toggled: input.checked !== before,
              target: label.getBoundingClientRect().height, area: area.getBoundingClientRect().height,
              scroll: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth};
          })()`);
          assert.ok(layout.linked && layout.toggled, `${width} ${direction} toggle label`);
          assert.ok(layout.target >= 44 && layout.area >= 96, `${width} ${direction} control size ${JSON.stringify(layout)}`);
          assert.equal(layout.scroll, layout.viewport, `${width} ${direction} page width`);
        }
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100});
    }
  });
