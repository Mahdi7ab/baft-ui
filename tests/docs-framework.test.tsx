import assert from 'node:assert/strict';
import test from 'node:test';
import {readDocsFramework, saveDocsFramework} from '../examples/docs-framework';
import {browser, chooseDocsFramework, docsFrameworkSelector, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('docs framework storage validates values and tolerates unavailable storage', () => {
  let value: string | null = null;
  const storage = {
    getItem(key: string) { assert.equal(key, 'baft.docs.framework'); return value; },
    setItem(key: string, next: string) { assert.equal(key, 'baft.docs.framework'); value = next; },
  };
  assert.equal(readDocsFramework(storage), 'Angular');
  for (const framework of ['React', 'Angular', 'Vue'] as const) {
    saveDocsFramework(framework, storage);
    assert.equal(readDocsFramework(storage), framework);
  }
  value = 'unrecognized';
  assert.equal(readDocsFramework(storage), 'Angular');
  const denied = () => { throw new Error('Storage access denied'); };
  assert.equal(readDocsFramework({getItem: denied}), 'Angular');
  assert.doesNotThrow(() => saveDocsFramework('Angular', {setItem: denied}));
});

test('docs framework follows navigation, survives reload and only shows the selected code',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const setup = '#/docs/components/setup-prerequisite-dialog';
    const button = '#/docs/components/button';
    const icons = '#/docs/icons';
    const codeTab = 'main .ref-docs-example > .bf-tabs [role="tab"]:last-child';
    const ready = async (hash: string) => waitFor(`docs route ${hash}`, async () =>
      await evaluate(`location.hash === ${JSON.stringify(hash)} && !!document.querySelector(${JSON.stringify(hash === icons ? docsFrameworkSelector : codeTab)})`) || undefined);
    const openCode = async () => {
      await evaluate(`document.querySelector('${codeTab}').click()`);
      await waitFor('visible framework selector', async () =>
        await evaluate(`document.querySelector('${docsFrameworkSelector}')?.checkVisibility()`) || undefined);
    };
    const expectOnly = async (framework: string, source: RegExp) => {
      const read = () => evaluate(`(() => {
        const select = document.querySelector('${docsFrameworkSelector}');
        const snippets = [...document.querySelectorAll('main [data-framework]')];
        return {value: select?.value, frameworks: snippets.map(item => item.dataset.framework),
          code: snippets[0]?.querySelector('pre code')?.textContent};
      })()`);
      const state = await waitFor(`${framework} source`, async () => {
        const state = await read();
        return state?.code && state.frameworks[0] === framework ? state : undefined;
      });
      assert.equal(state.value, framework);
      assert.deepEqual(state.frameworks, [framework]);
      assert.match(state.code, source);
    };

    await send('Page.navigate', {url: base + setup});
    await ready(setup);
    await openCode();
    await expectOnly('Angular', /<.*setup-prerequisite-dialog/);
    assert.equal(await evaluate(`document.querySelectorAll('select[name="docs-framework"]').length`), 1);
    assert.equal(await evaluate(`document.querySelector('${docsFrameworkSelector}').nextElementSibling.matches('.ref-appearance-trigger')`), true);
    await evaluate(`document.querySelector('${docsFrameworkSelector}').focus()`);
    await pressReferenceKey(send, 'ArrowDown');
    await expectOnly('React', /<SetupPrerequisiteDialog/);
    await chooseDocsFramework(evaluate, 'Angular');
    assert.equal(await evaluate(`localStorage.getItem('baft.docs.framework')`), 'Angular');

    await evaluate(`location.hash = '${button}'`);
    await ready(button);
    await openCode();
    await expectOnly('Angular', /<button app-button/);
    await send('Page.reload');
    await waitFor('a fresh button page with Preview selected', async () => await evaluate(`(() => {
      const tab = document.querySelector('${codeTab}');
      return tab?.getAttribute('aria-selected') === 'false';
    })()`) || undefined);
    await openCode();
    await expectOnly('Angular', /<button app-button/);

    await evaluate(`location.hash = '${icons}'`);
    await ready(icons);
    await expectOnly('Angular', /<span class="material-icons"/);
    await chooseDocsFramework(evaluate, 'Vue');
    await expectOnly('Vue', /<template>/);
    await evaluate('history.back(); void 0');
    await ready(button);
    await openCode();
    await expectOnly('Vue', /<Button @click=/);
    assert.equal(await evaluate(`!!document.querySelector('.ref-vue-mount')`), false);

    await evaluate(`location.hash = '#/'`);
    await waitFor('landing page follows the preference', async () => await evaluate(`
      document.querySelector('.studio-toolbar > bdi')?.textContent === 'Vue'`) || undefined);
    await chooseDocsFramework(evaluate, 'Angular');
    await evaluate(`location.hash = '${setup}';`);
    await ready(setup);
    await openCode();
    await expectOnly('Angular', /<app-setup-prerequisite-dialog/);
  }));
