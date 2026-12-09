import assert from 'node:assert/strict';
import {pressReferenceKey, waitFor, type withChromiumBrowser} from '../../helpers/reference-browser';

type Session = Parameters<Parameters<typeof withChromiumBrowser>[0]>[0];

export async function exerciseAngularTransferReview({send, evaluate}: Session) {
  const root = `document.querySelector('[data-host-transfer]')`;
  const element = (selector: string) => `${root}.querySelector(${JSON.stringify(selector)})`;
  const text = (selector: string) => evaluate(`${element(selector)}?.textContent.trim() ?? null`);
  const click = (selector: string) => evaluate(`${element(selector)}.click()`);
  const action = (name: string) => `[data-action="${name}"]`;
  const requests = () => evaluate(`${root}.dataset.requests`);
  const focusIs = (selector: string) => evaluate(`document.activeElement === ${element(selector)}`);
  const stage = async (label: string) => waitFor(`Angular transfer: ${label}`, async () =>
    await text('#transfer-stage') === label && await focusIs('#transfer-stage') || undefined);
  const select = (key: string, value: string) => evaluate(`(() => {
    const node = ${element('#transfer-' + key)};
    node.value = ${JSON.stringify(value)};
    node.dispatchEvent(new Event('change', {bubbles: true}));
  })()`);
  const enterAmount = async (value: string) => {
    await evaluate(`${element('#transfer-amount')}.focus(); ${element('#transfer-amount')}.select()`);
    await send('Input.insertText', {text: value});
  };
  const review = () => click('button[type=submit]');
  const amount = (name: string) => text(`[data-transfer="${name}"]`);

  await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: false});
  await review();
  await waitFor('Angular transfer focuses the first invalid input', async () => await focusIs('#transfer-from') || undefined);
  assert.equal(await requests(), '0');
  await select('from', 'everyday');
  await select('to', 'everyday');
  await enterAmount('0');
  await review();
  await waitFor('Angular transfer rejects identical accounts', async () => await focusIs('#transfer-to') || undefined);
  assert.match(await text('#transfer-to-error'), /different from the source/);
  assert.equal(await evaluate(`${element('#transfer-to')}.getAttribute('aria-describedby')`), 'transfer-to-error');
  await select('to', 'reserve');
  await review();
  await waitFor('Angular transfer rejects a zero amount', async () => await focusIs('#transfer-amount') || undefined);
  assert.match(await text('#transfer-amount-error'), /positive amount/);
  await enterAmount('9007199254740993.01');
  await review();
  await stage('Review transfer');
  assert.equal(await amount('from'), 'Everyday account');
  assert.equal(await amount('to'), 'Reserve account');
  assert.equal(await amount('amount'), '9007199254740993.01 USD');
  assert.equal(await amount('fee'), '1.25 USD');
  assert.equal(await amount('total'), '9007199254740994.26 USD');
  assert.equal(await evaluate(`${root}.scrollWidth <= ${root}.clientWidth`), true, 'Review fits the narrow viewport');
  assert.equal(await requests(), '0', 'Review does not confirm the transfer');

  await pressReferenceKey(send, 'Tab');
  assert.equal(await focusIs(action('edit')), true);
  await pressReferenceKey(send, 'Enter');
  await waitFor('Angular transfer restores focus to the amount on edit', async () => await focusIs('#transfer-amount') || undefined);
  assert.equal(await evaluate(`${element('#transfer-amount')}.value`), '9007199254740993.01');
  assert.equal(await evaluate(`${element('#transfer-to')}.value`), 'reserve');
  await enterAmount('۱۲٫۳۴');
  await review();
  await stage('Review transfer');
  assert.equal(await amount('total'), '13.59 USD');
  await click(action('cancel'));
  await waitFor('Angular transfer cancels without a request', async () =>
    await text('[role=status]') === 'Transfer cancelled. No mock request was made.' && await focusIs('#transfer-from') || undefined);
  assert.equal(await requests(), '0');
  assert.equal(await evaluate(`${element('#transfer-amount')}.value`), '');

  await select('from', 'reserve');
  await select('to', 'everyday');
  await enterAmount('20.05');
  await review();
  await stage('Review transfer');
  // Deliver two activations before rendering the pending state to exercise the handler guard.
  await evaluate(`(() => { const confirm = ${element(action('confirm'))}; confirm.click(); confirm.click(); })()`);
  await stage('Awaiting mock response');
  assert.equal(await requests(), '1');
  assert.equal(await evaluate(`Boolean(${element(action('confirm'))})`), false);
  assert.equal(await amount('reference'), null);
  await click(action('finish'));
  await stage('Mock transfer receipt');
  assert.equal(await amount('from'), 'Reserve account');
  assert.equal(await amount('to'), 'Everyday account');
  assert.equal(await amount('total'), '21.30 USD');
  assert.equal(await amount('reference'), 'DEMO-1');
  assert.equal(await requests(), '1');
  console.log('Angular mock transfer smoke passed (review, edit, cancel, pending, one receipt).');
}
