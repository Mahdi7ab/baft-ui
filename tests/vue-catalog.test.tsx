import assert from 'node:assert/strict';
import test from 'node:test';
import {compileScript, compileTemplate, parse} from 'vue/compiler-sfc';
import {createSSRApp, type Component} from 'vue';
import {renderToString} from 'vue/server-renderer';
import {build} from 'esbuild';
import {catalogSections, type CatalogComponent} from '../examples/component-catalog';
import {vueDemoLoaders} from '../examples/docs-vue-demo';
import * as vue from '../vue';
import {assertVueCatalogCoverage} from './helpers/vue-catalog-coverage';
import {browser, chooseDocsFramework, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('the Vue public entry and component catalog agree in both directions', () => {
  assertVueCatalogCoverage(vue);
});

test('Vue catalog coverage rejects missing exports, unregistered components and broken aliases', () => {
  const {Button: _, ...missing} = vue;
  assert.throws(() => assertVueCatalogCoverage(missing), /Missing Vue public export Button/);
  assert.throws(() => assertVueCatalogCoverage({...vue, NewComponent: () => null}), /Unclassified Vue public exports[\s\S]*NewComponent/);
  assert.throws(() => assertVueCatalogCoverage({...vue, DataGrid: {}}), /DataGrid must alias BaftDataGrid/);
});

test('every catalog entry has usable Vue example source', async () => {
  for (const {id: category, components} of catalogSections) {
    const {demos} = await vueDemoLoaders[category]();
    const catalogDemos: Partial<Record<CatalogComponent['id'], {
      component: Component; code: string; english?: {component: Component; code: string};
    }>> = demos;
    assert.deepEqual(Object.keys(demos).sort(), components.map(component => component.id).sort());
    for (const {id, reactExport} of components) {
      const demo = catalogDemos[id];
      assert.ok(demo?.english, `${id}: missing English example`);
      assert.doesNotMatch(demo.english.code, /\p{Script=Arabic}/u, `${id}: untranslated source`);
      for (const [locale, variant] of [['fa', demo], ['en', demo.english]] as const) {
        const filename = `${id}.${locale}.vue`;
        assert.ok(variant.component && variant.code.includes(reactExport), `${filename}: missing demo or example`);
        assert.ok(variant.code.includes("from '../baft-ui/vue'"), `${filename}: example must use the documented public entry point`);
        assert.ok(variant.code.includes("import '../baft-ui/styles/vue.css'"), `${filename}: example must include shared styles`);
        const rendered = await renderToString(createSSRApp(variant.component));
        assert.match(rendered, /<[a-z]/i, `${filename}: demo must render a preview`);
        const {descriptor, errors} = parse(variant.code, {filename});
        assert.deepEqual(errors, [], filename);
        if (descriptor.script || descriptor.scriptSetup) assert.doesNotThrow(() => compileScript(descriptor, {id: filename}), filename);
        if (descriptor.template) assert.deepEqual(compileTemplate({id: filename, filename, source: descriptor.template.content}).errors, [], filename);
      }
    }
  }
});

test('the public Vue entry bundles without React or Angular sources or runtimes', async () => {
  const bundle = await build({entryPoints: ['vue/index.ts'], bundle: true, format: 'esm', write: false, metafile: true});
  const frameworkImports = Object.keys(bundle.metafile!.inputs).filter(path =>
    /^(?:angular|react)[/\\]|node_modules[/\\](?:@angular|react|react-dom)[/\\]/.test(path));
  assert.deepEqual(frameworkImports, []);
});

test('component docs copy Vue code without mounting the live preview; the Preview tab mounts and unmounts it',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base + '#/docs/components/button'});
    const details = '[data-vue-component="button"]', host = `${details} .ref-vue-mount`;
    await waitFor('component guide', async () => await evaluate(`!!document.querySelector('.ref-docs-example > .bf-tabs')`) || undefined);
    await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:last-child').click()`);
    await chooseDocsFramework(evaluate, 'Vue');
    const snippet = '.ref-docs-example [data-framework="Vue"]';
    await waitFor('Vue source without preview', async () => await evaluate(`!!document.querySelector('${snippet} pre code')`) || undefined);
    assert.equal(await evaluate(`Boolean(document.querySelector('${host}'))`), false);
    await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: async text => {window.vueCopy = text}}});
      document.querySelector('${snippet} button').click();`);
    const source = await evaluate(`document.querySelector('${snippet} pre code').textContent`);
    assert.match(source, /<Button @click=/);
    assert.equal(await evaluate('window.vueCopy'), source);
    assert.equal(await evaluate(`!!document.querySelector('.ref-docs-example-controls')`), false,
      'React playground controls do not customize the standalone Vue example');

    await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:first-child').click()`);
    await waitFor('a mounted Vue Button', async () => await evaluate(`Boolean(document.querySelector('${host}[data-v-app] .bf-button'))`) || undefined);
    assert.equal(await evaluate(`document.querySelector('${details} pre code')`), null, 'The live preview does not repeat the code');
    await evaluate(`document.querySelector('${host} button').click()`);
    assert.match(await evaluate(`document.querySelector('${host} [role="status"]').textContent`), /1/);
    await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:last-child').click()`);
    await waitFor('the Vue subtree unmounting on Code', async () => await evaluate(`!document.querySelector('${details}')`) || undefined);
    await evaluate(`document.querySelector('.ref-docs-example > .bf-tabs [role="tab"]:first-child').click()`);
    await waitFor('Vue Button remounts on Preview', async () => await evaluate(`!!document.querySelector('${host}[data-v-app] .bf-button')`) || undefined);
    await chooseDocsFramework(evaluate, 'React');
    await waitFor('React preview replaces Vue', async () => await evaluate(`!document.querySelector('${details}') &&
      !!document.querySelector('.ref-docs-example > [role="tabpanel"]:not([hidden]) .bf-button')`) || undefined);
  }));
