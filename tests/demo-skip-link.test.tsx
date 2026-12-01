import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('demo skip link moves keyboard focus into filtered orders without changing the route',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const url = `${base}#/orders?status=shipped`;
    await send('Page.navigate', {url});
    await waitFor('filtered orders', async () =>
      await evaluate(`document.querySelector('main select[name="order-status"]')?.value === 'shipped'`) || undefined);

    const historyLength = await evaluate('history.length');
    await pressReferenceKey(send, 'Tab');
    assert.deepEqual(await evaluate(`(() => {
      const link = document.activeElement;
      return [link.matches('a.bf-shell-skip.bf-skip-link:focus-visible'), link.textContent.trim(),
        link.hash === '#' + document.querySelector('main').id];
    })()`), [true, 'رفتن به محتوا', true]);

    await pressReferenceKey(send, 'Enter');
    assert.equal(await evaluate(`document.activeElement === document.querySelector('main')`), true);
    assert.equal(await evaluate('location.href'), url);
    assert.equal(await evaluate('history.length'), historyLength);
    await pressReferenceKey(send, 'Tab');
    assert.equal(await evaluate(`document.activeElement.matches('main input[name="order-number"]')`), true);
  }));
