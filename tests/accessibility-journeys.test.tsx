import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const opts = {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000};
const require = createRequire(import.meta.url);
const axe = () => readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
type Session = Parameters<Parameters<typeof withReferenceBrowser>[0]>[0];
type AXNode = {nodeId: string; ignored: boolean; role: {value: string}; name?: {value: string};
  description?: {value: string}; childIds?: string[]; properties?: {name: string; value: {value: unknown}}[]};

async function open({base, send, evaluate}: Session, route: string, ready: string) {
  await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '#/docs/components/' + route});
  await waitFor(route, async () => await evaluate(`!!document.querySelector(${JSON.stringify(ready)})?.checkVisibility()`) || undefined);
}

// Traverse actual Tab stops, without focusing the target from JavaScript.
async function tabTo({send, evaluate}: Session, selector: string, limit = 90) {
  const match = `document.activeElement?.matches(${JSON.stringify(selector)})`;
  for (let i = 0; i < limit; i++) {
    await pressReferenceKey(send, 'Tab');
    if (await evaluate(match)) {
      assert.equal(await evaluate(`document.activeElement.matches(':focus-visible')`), true);
      return;
    }
  }
  assert.fail(`Keyboard could not reach ${selector}`);
}

async function focusIs({evaluate}: Session, selector: string) {
  await waitFor(`focus on ${selector}`, async () => await evaluate(
    `document.activeElement?.matches(${JSON.stringify(selector)})`) || undefined);
}

async function exposed({send}: Session) {
  const {nodes}: {nodes: AXNode[]} = await send('Accessibility.getFullAXTree');
  return nodes.filter(node => !node.ignored);
}

async function status(session: Session, text: RegExp) {
  await waitFor(`live status matching ${text}`, async () => {
    const nodes = await exposed(session);
    const byId = new Map(nodes.map(node => [node.nodeId, node]));
    return nodes.some(node => node.role.value === 'status' &&
      node.properties?.some(prop => prop.name === 'live' && prop.value.value === 'polite') &&
      text.test([node.name?.value, ...node.childIds?.map(id => byId.get(id)?.name?.value) ?? []].join('').trim())) || undefined;
  });
}

async function scan({send, evaluate}: Session, selector: string, state: string) {
  await evaluate(await axe());
  for (const theme of ['light', 'dark']) {
    await evaluate(`document.querySelector('.ref-app > .bf-shell').dataset.theme = '${theme}'`);
    const {result, exceptionDetails} = await send('Runtime.evaluate', {expression: `axe.run(${JSON.stringify(selector)}, {
      runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']}
    }).then(({violations}) => violations.map(({id, nodes}) => ({id, targets: nodes.map(node => node.target)})))`,
      awaitPromise: true, returnByValue: true});
    assert.ok(!exceptionDetails, exceptionDetails?.exception?.description);
    assert.deepEqual(result.value, [], `${state}, ${theme}`);
  }
}

test('accessible journey: invalid Persian form → summary → field → successful submission', opts, () => withReferenceBrowser(async session => {
  const {send} = session;
  const form = 'form[data-example="error-summary"]';
  await open(session, 'error-summary', form);
  await tabTo(session, `${form} [data-error-submit]`);
  await pressReferenceKey(send, 'Enter');
  await focusIs(session, `${form} .bf-error-summary`);
  await status(session, /خطا/);
  await scan(session, form, 'error-summary: invalid submission');
  await tabTo(session, `${form} .bf-error-summary__action:first-child`, 5);
  await pressReferenceKey(send, 'Enter');
  await focusIs(session, `${form} [name="phone"]`);
  assert.ok((await exposed(session)).some(node => node.role.value === 'textbox' &&
    node.name?.value === 'شمارهٔ همراه گیرنده' && /شمارهٔ همراه را وارد کنید/.test(node.description?.value ?? '')));
  await send('Input.insertText', {text: '۰۹۱۲۳۴۵۶۷۸۹'});
  await tabTo(session, `${form} [name="address"]`, 2);
  await send('Input.insertText', {text: 'تهران، ونک'});
  await tabTo(session, `${form} [data-error-submit]`, 2);
  await pressReferenceKey(send, 'Enter');
  await status(session, /نشانی ارسال در این نمونه ثبت شد/);
  assert.equal(await session.evaluate(`!!document.querySelector('${form} .bf-error-summary')`), false);
}));

test('accessible journey: open and cancel a named modal → resume at opener', opts, () => withReferenceBrowser(async session => {
  const {send, evaluate} = session;
  const demo = '[data-example="confirm-dialog"]', opener = `${demo} [data-dialog-trigger]`;
  await open(session, 'confirm-dialog', opener);
  await tabTo(session, opener);
  await pressReferenceKey(send, 'Enter');
  await waitFor('modal with focus inside', async () => await evaluate(
    `document.querySelector('${demo} dialog:modal')?.contains(document.activeElement)`) || undefined);
  assert.ok((await exposed(session)).some(node => node.role.value === 'dialog' && node.name?.value === 'حذف پیش‌نویس سفارش'));
  await scan(session, `${demo} dialog`, 'confirm-dialog: open');
  await pressReferenceKey(send, 'Tab');
  assert.equal(await evaluate(`document.querySelector('${demo} dialog:modal').contains(document.activeElement)`), true);
  await pressReferenceKey(send, 'Escape');
  await focusIs(session, opener);
  await status(session, /حذف پیش‌نویس لغو شد/);
  assert.equal(await evaluate(`!!document.querySelector('${demo} dialog[open]')`), false);
}));

test('accessible journey: narrow the grid, show an empty source and restore the announced results', opts, () => withReferenceBrowser(async session => {
  const {send, evaluate} = session;
  const preview = '.ref-docs-example [role="tabpanel"]:not([hidden])';
  const filter = `${preview} .bf-grid-filter`, source = `${preview} button`;
  await open(session, 'data-grid', filter);
  await tabTo(session, filter);
  await send('Input.insertText', {text: 'رشت'});
  await waitFor('matching grid row', async () => await evaluate(`document.querySelector('${preview} tbody').textContent.includes('رشت') && !document.querySelector('${preview} tbody').textContent.includes('تهران')`) || undefined);
  assert.ok((await exposed(session)).some(node => node.role.value === 'table' && /مرسوله‌های نمونه/.test(node.name?.value ?? '')));
  await scan(session, preview, 'data-grid: filtered');
  // Use reverse Tab from the filter to the source toggle (the first of the two preceding demo actions).
  for (let i = 0; i < 2; i++) await pressReferenceKey(send, 'Tab', {shift: true});
  await focusIs(session, `${source}:first-child`);
  assert.match(await evaluate('document.activeElement.textContent'), /نمایش منبع خالی/);
  await pressReferenceKey(send, 'Enter');
  await status(session, /تعداد ردیف‌های منبع: ۰/);
  assert.match(await evaluate(`document.querySelector('${preview} tbody').textContent`), /هنوز مرسوله‌ای در منبع نیست/);
  await pressReferenceKey(send, 'Enter');
  await status(session, /تعداد ردیف‌های منبع: ۳/);
  assert.match(await evaluate(`document.querySelector('${preview} tbody').textContent`), /شیراز/);
}));
