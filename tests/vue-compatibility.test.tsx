import assert from 'node:assert/strict';
import {readFile, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {build} from 'esbuild';
import {componentCount} from '../examples/component-catalog';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

const project = resolve(process.env.BAFT_VUE_COMPAT_ROOT ?? '.');
const expected = process.env.BAFT_VUE_COMPAT_VERSION;

test('Vue consumer: render every catalog item and hydrate and interact using its installed Vue',
  {timeout: 60_000}, async t => {
    const dir = await mkdtemp(join(project === resolve('.') ? tmpdir() : project, 'baft-vue-consumer-'));
    try {
      const {version} = JSON.parse(await readFile(join(project, 'node_modules/vue/package.json'), 'utf8'));
      if (expected) assert.equal(version, expected);
      const server = await build({stdin: {resolveDir: project, loader: 'ts', contents: `
        import {createSSRApp, version} from 'vue';
        import {renderToString} from '@vue/server-renderer';
        import * as ui from './vue';
        import {componentCatalog} from './examples/component-catalog';
        import {demos as forms} from './examples/vue-demos/forms';
        import {demos as data} from './examples/vue-demos/data';
        import {demos as display} from './examples/vue-demos/display';
        import {demos as editing} from './examples/vue-demos/editing';
        import {demos as feedback} from './examples/vue-demos/feedback';
        import {demos as navigation} from './examples/vue-demos/navigation';
        import {ssrApp} from './tests/fixtures/vue-compatibility';
        export {version};
        export async function render() {
          const demos = {...forms,...data,...display,...editing,...feedback,...navigation};
          const catalog = [];
          for (const {id, reactExport} of componentCatalog) catalog.push({id, component: ui[reactExport],
            html: await renderToString(createSSRApp(demos[id].component))});
          const one = prefix => renderToString(ssrApp(prefix));
          const [left, right, repeat] = await Promise.all([one('left'), one('right'), one('left')]);
          return {catalog,left,right,repeat};
        }
      `}, bundle: true, platform: 'node', format: 'cjs', outfile: join(dir, 'server.cjs'), metafile: true, absWorkingDir: project});
      const runner = createRequire(import.meta.url)(join(dir, 'server.cjs'));
      assert.equal(runner.version, version);
      const {catalog, left, right, repeat} = await runner.render();
      assert.equal(catalog.length, componentCount);
      assert.equal(new Set(catalog.map((entry: {component: unknown}) => entry.component)).size, catalog.length);
      for (const {id, component, html} of catalog) {
        assert.ok(component, `${id}: public export`);
        assert.match(html, /<[a-z]/i, `${id}: renderable in Vue ${version}`);
      }
      assert.equal(left, repeat, 'identical prefixes in independent requests are deterministic');
      assert.notEqual(left, right, 'separate apps use distinct IDs');
      assert.ok(!Object.keys(server.metafile!.inputs).some(path => /node_modules\/(?:react(?:-dom)?|@angular)\//.test(path)),
        'the Vue consumer must not bundle other frameworks');
      if (!browser && !expected) {
        t.diagnostic('Chromium not found; only the bundle and SSR checks ran.');
        return;
      }
      assert.ok(browser, 'Set CHROME_BIN to run the isolated browser matrix');
      await build({stdin: {resolveDir: project, loader: 'ts', contents: `
        import {version} from 'vue';
        import {verifyBrowser} from './tests/fixtures/vue-compatibility';
        verifyBrowser().then(() => { window.compat = {version}; }, error => { window.compat = {error: String(error.stack ?? error)}; });
      `}, bundle: true, absWorkingDir: project, outfile: join(dir, 'client.js'), platform: 'browser',
        define: {'process.env.NODE_ENV': '"development"', __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'}});
      await writeFile(join(dir, 'index.html'), `<!doctype html><meta charset="utf-8">
        <div id="left" class="fixture">${left}</div><div id="right" class="fixture">${right}</div>
        <div id="client-a" class="fixture"></div><div id="client-b" class="fixture"></div><script src="client.js"></script>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        await send('Page.navigate', {url: pathToFileURL(join(dir, 'index.html')).href});
        const result = await waitFor(`Vue ${version} hydration and browser interactions`, () => evaluate('window.compat'));
        assert.deepEqual(result, {version}, result?.error);
      });
    } finally {
      await rm(dir, {recursive: true, force: true, maxRetries: 10, retryDelay: 100});
    }
  });
