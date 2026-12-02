import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('token reference supports search, keyboard disclosure and empty-state recovery on mobile',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/docs/tokens'});
    await waitFor('token list', async () => await evaluate(`!!document.querySelector('.ref-token-index summary')`) || undefined);
    const count = () => evaluate(`document.querySelectorAll('.ref-token-index details').length`);
    const total = await count();
    const search = async (term: string) => {
      await evaluate(`document.querySelector('#token-search').focus()`);
      await pressReferenceKey(send, 'a', {accelerator: true});
      await send('Input.insertText', {text: term});
    };
    await search('--UI-PRIMARY');
    assert.equal(await count(), 2);
    await pressReferenceKey(send, 'Tab');
    await pressReferenceKey(send, 'Enter');
    assert.equal(await evaluate(`document.querySelector('details[open] > summary:focus')?.textContent`), '--ui-primary');
    assert.deepEqual(await evaluate(`(() => {
      const summary = document.activeElement;
      const scope = summary.closest('.ref-token-index');
      scope.style.setProperty('--ui-focus-width', '3px');
      scope.style.setProperty('--ui-focus-offset', '4px');
      const ring = getComputedStyle(summary);
      return [summary.matches(':focus-visible'), ring.outlineWidth, ring.outlineOffset];
    })()`), [true, '3px', '-4px'], 'the focused disclosure keeps its ring inside the mobile container');
    const values: string[] = await evaluate(`[...document.querySelectorAll('.ref-token-index details[open] dt')].map(el => el.textContent)`);
    assert.ok(values.includes('[data-palette="jade"]:is(.dark, [data-theme="dark"])'));
    assert.equal(await evaluate(`document.querySelector('.ref-token-index').scrollWidth <= document.querySelector('.ref-token-index').clientWidth`), true);
    await search('missing-token');
    assert.equal(await count(), 0);
    await pressReferenceKey(send, 'Tab');
    await pressReferenceKey(send, 'Enter');
    assert.equal(await count(), total);
    assert.equal(await evaluate(`document.activeElement.id`), 'token-search');
  }));
