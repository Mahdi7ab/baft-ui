import assert from 'node:assert/strict';
import test from 'node:test';
import {compileScript, compileTemplate, parse} from 'vue/compiler-sfc';
import {createSSRApp, type Component} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {build} from 'esbuild';
import {componentCatalog, catalogSections, type CatalogComponent} from '../examples/component-catalog';
import {vueDemoLoaders} from '../examples/docs-vue-demo';
import * as vue from '../vue';
import {browser, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('every catalog entry has a distinct Vue public component and usable Vue example source', async () => {
  const names = new Set<Component>();
  for (const {id: category, components} of catalogSections) {
    const {demos}: {demos: Partial<Record<CatalogComponent['id'], {component: Component; code: string}>>} = await vueDemoLoaders[category]();
    assert.deepEqual(Object.keys(demos).sort(), components.map(component => component.id).sort());
    for (const {id, reactExport} of components) {
      const component = vue[reactExport];
      assert.ok(component && typeof component === 'object', `Missing Vue component ${reactExport}`);
      assert.ok(!names.has(component), `${reactExport} is not a distinct Vue component`);
      names.add(component);
      const demo = demos[id];
      assert.ok(demo?.component && demo.code.includes(reactExport), `${id}: missing demo or example`);
      assert.ok(demo.code.includes("from '../baft-ui/vue'"), `${id}: example must use the documented public entry point`);
      assert.ok(demo.code.includes("import '../baft-ui/styles/vue.css'"), `${id}: example must include shared styles`);
      const rendered = await renderToString(createSSRApp(demo.component));
      assert.match(rendered, /<[a-z]/i, `${id}: demo must render a preview`);
      const {descriptor, errors} = parse(demo.code, {filename: `${id}.vue`});
      assert.deepEqual(errors, [], id);
      if (descriptor.script || descriptor.scriptSetup) assert.doesNotThrow(() => compileScript(descriptor, {id}), id);
      if (descriptor.template) assert.deepEqual(compileTemplate({id, filename: `${id}.vue`, source: descriptor.template.content}).errors, [], id);
    }
  }
  assert.equal(names.size, componentCatalog.length);
});

test('the public Vue entry bundles without a React or Angular runtime', async () => {
  const bundle = await build({entryPoints: ['vue/index.ts'], bundle: true, format: 'esm', write: false, metafile: true});
  const frameworkImports = Object.keys(bundle.metafile!.inputs).filter(path =>
    /node_modules[/\\](?:@angular|react|react-dom)[/\\]/.test(path));
  assert.deepEqual(frameworkImports, []);
});

test('component docs open a live Vue example, copy its code, and tear it down on close',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base + '#/docs/components/button'});
    const details = '.ref-docs-vue', host = `${details} .ref-vue-mount`;
    await waitFor('the Vue disclosure', async () => await evaluate(`!!document.querySelector('${details} > summary')`) || undefined);
    assert.equal(await evaluate(`Boolean(document.querySelector('${host}'))`), false);
    await evaluate(`document.querySelector('${details} > summary').click()`);
    await waitFor('a mounted Vue Button', async () => await evaluate(`Boolean(document.querySelector('${host}[data-v-app] .bf-button'))`) || undefined);
    await evaluate(`document.querySelector('${host} button').click()`);
    assert.match(await evaluate(`document.querySelector('${host} [role="status"]').textContent`), /1/);
    await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: async text => {window.vueCopy = text}}});
      document.querySelector('${details} [data-framework="Vue"] button').click();`);
    assert.match(await evaluate('window.vueCopy'), /<Button @click=/);
    await evaluate(`document.querySelector('${details} > summary').click()`);
    await waitFor('the Vue subtree unmounting', async () => await evaluate(`!document.querySelector('${host}')`) || undefined);
  }));
