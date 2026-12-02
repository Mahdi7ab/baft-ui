import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const adapters = ['angular', 'react', 'vue'] as const;
const cases = {
  default: {}, text: {variant: 'text', lines: 5}, invalid: {variant: 'unknown', lines: 5},
  avatar: {variant: 'avatar', lines: 7}, media: {variant: 'media', lines: 7},
};

async function buildFixture(dir: string) {
  const {readConfiguration, performCompilation, formatDiagnostics} = await import('@angular/compiler-cli');
  const {options} = readConfiguration(resolve('angular/tsconfig.json'));
  const compilation = performCompilation({rootNames: [resolve('angular/skeleton/index.ts')],
    options: {...options, compilationMode: 'full', rootDir: resolve('.'), outDir: dir}});
  assert.equal(formatDiagnostics(compilation.diagnostics), '');
  await build({bundle: true, outfile: join(dir, 'fixture.js'), nodePaths: [resolve('node_modules')],
    stdin: {resolveDir: process.cwd(), loader: 'tsx', contents: `
      import '@angular/compiler';
      import {createApplication} from '@angular/platform-browser';
      import {createComponent} from '@angular/core';
      import {BaftSkeletonComponent} from ${JSON.stringify(join(dir, 'angular/skeleton/index.js'))};
      import React from 'react'; import {createRoot} from 'react-dom/client'; import {flushSync} from 'react-dom';
      import {BaftSkeleton as ReactSkeleton} from './react/skeleton';
      import {createApp, h} from 'vue'; import {BaftSkeleton as VueSkeleton} from './vue/feedback';
      createApplication().then(app => {
        for (const [id, props] of Object.entries(${JSON.stringify(cases)})) {
          const slot = adapter => document.getElementById(adapter + '-' + id);
          const host = slot('angular').appendChild(document.createElement('baft-skeleton'));
          const component = createComponent(BaftSkeletonComponent, {hostElement: host, environmentInjector: app.injector});
          for (const [key, value] of Object.entries(props)) component.setInput(key, value);
          app.attachView(component.hostView); component.changeDetectorRef.detectChanges();
          const root = createRoot(slot('react')); flushSync(() => root.render(<ReactSkeleton {...props}/>));
          createApp({render: () => h(VueSkeleton, props)}).mount(slot('vue'));
        }
        document.body.dataset.ready = 'true';
      });
    `}});
  const html = join(dir, 'fixture.html');
  const styles = ['tokens', 'components'].map(name =>
    `<link rel="stylesheet" href="${pathToFileURL(resolve(`styles/${name}.css`)).href}">`).join('');
  await writeFile(html, `<!doctype html><meta charset="utf-8">${styles}
    <style>html { font-size: 20px; } section { inline-size: var(--slot-width); }</style>
    <body>${adapters.flatMap(adapter => Object.keys(cases).map(id => `<section id="${adapter}-${id}"></section>`)).join('')}
    <script src="fixture.js"></script>`);
  return pathToFileURL(html).href;
}

test('skeleton variants preserve decorative markup and fit the available screen width',
  {skip: !browser && 'Set CHROME_BIN to run'}, async t => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-skeleton-'));
    try {
      const url = await buildFixture(dir);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url});
        await waitFor('skeleton fixtures and styles', async () => await evaluate(
          `document.readyState === 'complete' && document.body?.dataset.ready === 'true'`) || undefined);
        for (const adapter of adapters) for (const id of Object.keys(cases)) await t.test(`${adapter}/${id}`, async () => {
          for (const direction of ['ltr', 'rtl']) for (const width of [320, 24]) {
            await evaluate(`document.documentElement.dir = '${direction}';
              document.body.style.setProperty('--slot-width', '${width}px')`);

            const context = `${adapter}/${id} ${direction} at ${width}px`;
            const state = await evaluate(`(() => {
              const slot = document.getElementById('${adapter}-${id}');
              const root = slot.firstElementChild, children = [...root.children];
              const bounds = slot.getBoundingClientRect();
              const fits = rect => rect.left >= bounds.left - 0.02 && rect.right <= bounds.right + 0.02;
              const span = children[0], rect = span.getBoundingClientRect(), css = getComputedStyle(span);
              const round = ['borderTopLeftRadius','borderTopRightRadius','borderBottomLeftRadius','borderBottomRightRadius']
                .every(key => css[key].split(' ').every(v => parseFloat(v) >= (v.endsWith('%') ? 50 : rect.width / 2)));
              const focusable = [root, ...root.querySelectorAll('*')].some(el => {
                el.focus(); return document.activeElement === el;
              });
              return {tag: root.localName, skeleton: root.classList.contains('bf-skeleton'), hidden: root.getAttribute('aria-hidden'),
                emptySpans: children.every(el => el.localName === 'span' && !el.childNodes.length), count: children.length,
                focusable, fits: [root, ...children].every(el => fits(el.getBoundingClientRect())), round,
                width: rect.width, height: rect.height, lastWidth: children.at(-1).getBoundingClientRect().width};
            })()`);
            const shape = id === 'avatar' || id === 'media';
            assert.deepEqual([state.tag, state.skeleton, state.hidden, state.emptySpans, state.count, state.focusable, state.fits],
              [adapter === 'angular' ? 'baft-skeleton' : 'div', true, 'true', true, shape ? 1 : id === 'default' ? 3 : 5, false, true], context);
            const near = (actual: number, expected: number) => assert.ok(Math.abs(actual - expected) < 0.03,
              `${context}: expected ${expected}px, got ${actual}px`);
            if (id === 'avatar') {
              near(state.width, Math.min(2.5 * 20, width)); near(state.height, state.width);
              assert.ok(state.round, `${context}: all four corners must be round`);
            } else if (id === 'media') {
              near(state.width, width); near(state.height, width * 9 / 16);
            } else {
              near(state.width, width); near(state.lastWidth, width * 0.64);
            }
          }
        });
      });
    } finally { await rm(dir, {recursive: true, force: true, maxRetries: 5, retryDelay: 100}); }
  });
