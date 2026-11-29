import assert from 'node:assert/strict';
import {copyFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {formatDiagnostics, performCompilation, readConfiguration} from '@angular/compiler-cli';
import {build} from 'esbuild';
import {browser, pressReferenceKey, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const types = ['column', 'bar', 'line', 'area', 'pie', 'donut'];

test('the Angular chart renders all SVG variants, inherits direction and exposes values with the keyboard',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-angular-chart-'));
    try {
      const {options} = readConfiguration(resolve('angular/tsconfig.json'));
      const {diagnostics} = performCompilation({rootNames: [resolve('angular/chart/index.ts')],
        options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
      assert.equal(formatDiagnostics(diagnostics), '');
      const symbols = JSON.stringify(join(dir, 'angular/chart/index.js'));
      await build({stdin: {resolveDir: process.cwd(), loader: 'ts', contents: `
        import '@angular/compiler';
        import {createComponent} from '@angular/core';
        import {createApplication} from '@angular/platform-browser';
        import {BaftChartComponent} from ${symbols};
        (async () => {
          const app = await createApplication();
          const host = document.querySelector('main')!;
          const chart = createComponent(BaftChartComponent, {environmentInjector: app.injector, hostElement: host});
          chart.setInput('label', 'Order totals');
          chart.setInput('locale', 'en');
          chart.setInput('categories', ['January', 'February', 'March']);
          chart.setInput('series', [{label: 'Orders', values: [24, 32, -3]}, {label: 'Returns', values: [6, 3, 0]}]);
          app.attachView(chart.hostView);
          Object.assign(window, {updateChart(type: string) { chart.setInput('type', type); app.tick(); }});
          app.tick();
        })().catch(error => { document.querySelector('output')!.textContent = String(error.stack ?? error); });
      `}, bundle: true, nodePaths: [resolve('node_modules')], outfile: join(dir, 'chart.js')});
      for (const name of ['chart', 'tokens']) await copyFile(resolve(`styles/${name}.css`), join(dir, `${name}.css`));
      const html = join(dir, 'index.html');
      await writeFile(html, `<!doctype html><html lang="en"><meta charset="utf-8"><link rel="stylesheet" href="tokens.css">
        <link rel="stylesheet" href="chart.css"><style>main { inline-size: 280px }</style>
        <main data-theme="dark" dir="rtl"></main><output></output><script src="chart.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(html).href});
        await waitFor('compiled Angular chart', async () => await evaluate("document.querySelector('output').textContent || Boolean(window.updateChart)") || undefined)
          .then(result => assert.equal(result, true, String(result)));
        for (const direction of ['rtl', 'ltr']) {
          await evaluate(`document.querySelector('main').dir = '${direction}'`);
          for (const type of types) {
            const radial = type === 'pie' || type === 'donut';
            const state = await evaluate(`(() => {
              window.updateChart('${type}');
              const figure = document.querySelector('figure');
              const svg = figure.querySelector('svg');
              const mark = svg.querySelector('path');
              return {type: figure.dataset.type, namespace: mark.namespaceURI, path: mark.getAttribute('d'),
                viewBox: svg.getAttribute('viewBox'), mirrored: getComputedStyle(svg).transform !== 'none',
                fits: figure.scrollWidth === figure.clientWidth, columnCount: figure.querySelectorAll('thead th').length};
            })()`);
            assert.equal(state.type, type);
            assert.equal(state.namespace, 'http://www.w3.org/2000/svg');
            assert.match(state.path, /^M/);
            assert.equal(state.viewBox, radial ? '0 0 240 240' : '0 0 640 240');
            assert.equal(state.mirrored, !radial && direction === 'rtl');
            assert.equal(state.fits, true, `${direction}: ${type} overflows its container`);
            assert.equal(state.columnCount, radial ? 2 : 3);
          }
        }
        await evaluate("document.querySelector('summary').focus()");
        await pressReferenceKey(send, 'Enter');
        assert.equal(await evaluate("document.querySelector('details').open"), true);
        assert.deepEqual(await evaluate("Array.from(document.querySelectorAll('tbody td'), cell => cell.textContent)"), ['24', '32', '-3']);
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 8, retryDelay: 100}); }
  });
