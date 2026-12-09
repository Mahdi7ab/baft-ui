import assert from 'node:assert/strict';
import test from 'node:test';
import {compileScript, parse} from 'vue/compiler-sfc';
import {browser, chooseDocsFramework, docsFrameworkSelector, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const workflows = [
  {id: 'crud-form', component: 'CrudSimpleForm', selector: 'baft-crud-simple-form'},
  {id: 'crud-wizard', component: 'CrudWizard', selector: 'baft-crud-wizard'},
  {id: 'select-public-product-dialog', component: 'SelectPublicProductDialog', selector: 'app-select-public-product-dialog'},
] as const;

const crudContract = {
  React: {values: 'CrudValues', onValuesChange: '(values: CrudValues) => void', onSave: '(values: CrudValues) => void', onCancel: '() => void (optional)'},
  Angular: {'values': 'CrudValues', 'showCancel': 'boolean (optional; default: false)', '(valuesChange)': 'CrudValues', '(saved)': 'CrudValues', '(canceled)': 'void'},
  Vue: {'values': 'CrudValues (optional)', '@update:values': 'CrudValues', onValuesChange: '(values: CrudValues) => void (optional)', '@save': 'CrudValues', 'onCancel': '() => void (optional)'},
};
const pickerContract = {
  React: {onSelect: '(product: T) => void', onDismiss: '() => void', onLoadMore: '() => void (optional)', onRetry: '() => void (optional)'},
  Angular: {'(selected)': 'T', '(dismissed)': 'void', '(loadMore)': 'void', '(retry)': 'void'},
  Vue: {'@select': '(product: T) => void', '@dismiss': '() => void', '@load-more': '() => void (optional)', '@retry': '() => void (optional)'},
};

const codeTab = '.ref-docs-example > .bf-tabs [role="tab"]:last-child';
const previewTab = '.ref-docs-example > .bf-tabs [role="tab"]:first-child';
const read = `(() => {
  const api = document.querySelector('main .ref-docs-api');
  const snippets = [...document.querySelectorAll('main .ref-docs-snippet')].filter(item => item.checkVisibility());
  return {
    heading: api?.closest('section').querySelector('h2 bdi').textContent,
    identity: api && [...api.previousElementSibling.querySelectorAll('code')].map(code => code.textContent),
    api: api && Object.fromEntries([...api.querySelectorAll('dt')].map(dt => [dt.textContent, dt.nextElementSibling.querySelector('code').textContent])),
    selectorCount: document.querySelectorAll('${docsFrameworkSelector}').length,
    selected: document.querySelector('${docsFrameworkSelector}')?.value,
    source: snippets[0]?.querySelector('pre code')?.textContent,
    sourceFrameworks: snippets.map(item => item.dataset.framework),
  };
})()`;

test('workflow API and snippets follow the same framework preference, including outside the Code tab',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const frameworks = ['React', 'Angular', 'Vue'] as const;
    await send('Page.navigate', {url: base + `#/docs/components/${workflows[0].id}`});
    for (const [index, {id, component, selector}] of workflows.entries()) {
      if (index) await evaluate(`location.hash = '#/docs/components/${id}'`);
      await waitFor(`${id} guide ready`, async () => await evaluate(`location.hash === '#/docs/components/${id}' &&
        document.querySelector('${previewTab}')?.getAttribute('aria-selected') === 'true'`) || undefined);
      const initial = await evaluate(read);
      assert.equal(initial.heading, index ? 'Vue' : 'Angular', `${id}: retain the framework when navigating`);
      assert.equal(initial.selectorCount, 1);
      assert.deepEqual(initial.sourceFrameworks, [], `${id}: defer code on Preview`);
      assert.equal(await evaluate(`!!document.querySelector('[data-vue-component="${id}"]')`), index > 0);

      // Change preference while Preview is still active; the API must not depend on mounting Code.
      if (!index) {
        await chooseDocsFramework(evaluate, 'React');
        await waitFor(`${id} React API on Preview`, async () => (await evaluate(read)).heading === 'React' || undefined);
      }
      await chooseDocsFramework(evaluate, 'Angular');
      await waitFor(`${id} Angular API on Preview`, async () => (await evaluate(read)).heading === 'Angular' || undefined);
      assert.equal(await evaluate(`document.querySelector('${previewTab}').getAttribute('aria-selected')`), 'true');
      await evaluate(`document.querySelector('${codeTab}').click()`);
      const picker = id === 'select-public-product-dialog';
      const contract = picker ? pickerContract : crudContract;
      for (const framework of frameworks) {
        await chooseDocsFramework(evaluate, framework);
        const state = await waitFor(`${id} ${framework} API and code`, async () => {
          const state = await evaluate(read);
          return state.heading === framework && state.sourceFrameworks[0] === framework && state.source ? state : undefined;
        });
        assert.equal(state.selectorCount, 1);
        assert.equal(state.selected, framework);
        assert.deepEqual(state.sourceFrameworks, [framework]);
        assert.deepEqual(state.identity, framework === 'Angular' ? [`${component}Component`, selector] : [component]);
        for (const [member, type] of Object.entries(contract[framework])) {
          assert.equal(state.api[member], type, `${id} ${framework} ${member}`);
        }
        for (const other of frameworks.filter(other => other !== framework)) {
          for (const member of Object.keys(contract[other]).filter(key => !(key in contract[framework]))) {
            assert.ok(!(member in state.api), `${id} ${framework} should not show ${other} member ${member}`);
          }
        }
        const entries = {React: '../../react', Angular: '../../angular', Vue: '../baft-ui/vue'};
        assert.ok(state.source.includes(`from '${entries[framework]}'`));
        assert.ok(state.source.includes(`<${framework === 'Angular' ? selector : component}`));
        if (picker) {
          assert.equal(state.api.errorMessage, 'string (optional)');
          assert.ok(state.source.includes({React: 'onSelect=', Angular: '(selected)=', Vue: '@select='}[framework]));
        } else {
          assert.equal(state.api.messages, 'Partial<CrudFormMessages> (optional)');
          assert.equal('fields[].stepTitle' in state.api, id === 'crud-wizard');
          assert.match(state.source, /\bcrudFormMessagesFa\b/);
          assert.ok(state.source.includes({React: 'onSave=', Angular: '(saved)=', Vue: '@save='}[framework]));
        }
        if (framework === 'Vue') {
          const {descriptor, errors} = parse(state.source, {filename: `${id}.vue`});
          assert.deepEqual(errors, []);
          assert.ok(compileScript(descriptor, {id, inlineTemplate: true}).bindings?.[component]);
        }
      }
      await evaluate(`document.querySelector('${previewTab}').click()`);
      assert.equal((await evaluate(read)).heading, 'Vue');
    }

    await send('Page.reload');
    const reloaded = await waitFor('saved Vue API before opening Code', async () => {
      const state = await evaluate(read);
      return state?.heading === 'Vue' && state.selected === 'Vue' ? state : undefined;
    });
    assert.deepEqual(reloaded.sourceFrameworks, []);

    await evaluate(`location.hash = '#/docs/components/setup-prerequisite-dialog'`);
    await waitFor('legacy guide displays the saved Vue preview', async () => await evaluate(`
      !!document.querySelector('[data-vue-component="setup-prerequisite-dialog"]')`) || undefined);
    const legacy = await evaluate(read);
    assert.equal(legacy.selectorCount, 1);
    assert.equal(legacy.selected, 'Vue');
    assert.equal(legacy.api, null, 'Do not show React-only API rows under Vue');
    assert.deepEqual(legacy.sourceFrameworks, []);
    await chooseDocsFramework(evaluate, 'Angular');
    await waitFor('legacy Angular Preview without React API rows', async () => await evaluate(`
      !!document.querySelector('[data-angular-component="setup-prerequisite-dialog"]') && !document.querySelector('main .ref-docs-api')`) || undefined);
    await chooseDocsFramework(evaluate, 'React');
    await waitFor('legacy React API on Preview', async () => {
      const state = await evaluate(read);
      return state.heading === 'React' && state.api?.['onDismiss / onSetup'] || undefined;
    });
    await chooseDocsFramework(evaluate, 'Vue');
    await evaluate(`document.querySelector('${codeTab}').click()`);
    await waitFor('legacy Vue code without React API rows', async () => {
      const state = await evaluate(read);
      return state.api === null && state.selected === 'Vue' && state.sourceFrameworks[0] === 'Vue' || undefined;
    });
  }));
