import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, chooseDocsFramework, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('landing links to Vue and the live quick-start form uses the Vue model', {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () =>
  withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Page.navigate', {url: base});
    await chooseDocsFramework(evaluate, 'Vue');
    assert.match(await evaluate("document.querySelector('.studio-source code').textContent"), /<script setup/);
    await evaluate("document.querySelector('.studio-guide-link').click()");
    await waitFor('native Vue form', async () => await evaluate(`location.hash === '#/get-started/vue' &&
      document.querySelector('#vue-order-form')?.hasAttribute('data-v-app')`) || undefined);
    await evaluate(`(() => {
      const input = document.querySelector('#vue-order-form input');
      input.value = '۱۰۲۴'; input.dispatchEvent(new Event('input', {bubbles: true}));
      input.form.requestSubmit();
    })()`);
    assert.match(await evaluate("document.querySelector('#vue-order-form [role=status]').textContent"), /۱۰۲۴/);
    assert.match(await evaluate("document.querySelector('.ref-guide pre code').textContent"), /v-model="order"/);
  }));
