import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

const opts = {skip: !browser && 'Set CHROME_BIN to run', timeout: 60_000};
const require = createRequire(import.meta.url);
const axeSource = () => readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
type Session = Parameters<Parameters<typeof withReferenceBrowser>[0]>[0];
type AXNode = {nodeId: string; ignored: boolean; role: {value: string}; name?: {value: string};
  description?: {value: string}; childIds?: string[]; properties?: {name: string; value: {value: unknown}}[]};

async function open({base, send, evaluate}: Session, route: string, ready: string) {
  await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '#/' + route});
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

async function expectAX(session: Session, role: string, name: string, properties: Record<string, unknown> = {}) {
  return waitFor(`${role} “${name}” ${JSON.stringify(properties)}`, async () =>
    (await exposed(session)).find(node => node.role.value === role && node.name?.value === name &&
      Object.entries(properties).every(([key, value]) =>
        node.properties?.some(prop => prop.name === key && prop.value.value === value))));
}

async function scan({send, evaluate}: Session, selector: string, state: string) {
  const shell = '.ref-app > .bf-shell';
  const originalTheme = await evaluate(`document.querySelector('${shell}').dataset.theme`);
  try {
    for (const theme of ['light', 'dark']) {
      await evaluate(`document.querySelector('${shell}').dataset.theme = '${theme}'`);
      assert.equal(await evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(selector)})).colorScheme`),
        theme, `${state}: the intended theme must reach the scanned stage`);
      const {result, exceptionDetails} = await send('Runtime.evaluate', {expression: `axe.run(${JSON.stringify(selector)}, {
        runOnly: {type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']}
      }).then(({passes, violations}) => ({
        checkedText: passes.find(rule => rule.id === 'color-contrast')?.nodes.length ?? 0,
        violations: violations.map(({id, nodes}) => ({id, nodes: nodes.map(({target, failureSummary}) => ({target, failureSummary}))})),
      }))`,
        awaitPromise: true, returnByValue: true});
      assert.ok(!exceptionDetails, exceptionDetails?.exception?.description);
      assert.deepEqual(result.value.violations, [], `${state}, ${theme}`);
      assert.ok(result.value.checkedText > 0, `${state}, ${theme}: axe must actually check text contrast`);
    }
  } finally {
    await evaluate(`document.querySelector('${shell}').dataset.theme = ${JSON.stringify(originalTheme)}`);
  }
}

async function prepareColors({send, evaluate}: Session, forced: boolean) {
  await send('Emulation.setEmulatedMedia', {media: 'screen', features: [
    {name: 'forced-colors', value: forced ? 'active' : 'none'},
    // Audit settled styles, not transient foreground/background pairs during a theme change.
    {name: 'prefers-reduced-motion', value: 'reduce'},
  ]});
  assert.equal(await evaluate(`matchMedia('(forced-colors: active)').matches`), forced);
  if (!forced) await evaluate(await axeSource());
}

async function expectFocusOutline({evaluate}: Session, state: string) {
  const {visible, style, width, color} = await evaluate(`(() => {
    const el = document.activeElement, css = getComputedStyle(el);
    return {visible: el.matches(':focus-visible'), style: css.outlineStyle,
      width: parseFloat(css.outlineWidth), color: css.outlineColor};
  })()`);
  assert.ok(visible && !['none', 'hidden'].includes(style) && width > 0, `${state}: keyboard focus outline`);
  assert.notEqual(color, 'rgba(0, 0, 0, 0)', `${state}: outline is not transparent`);
}

for (const forced of [false, true]) {
  const colors = forced ? 'forced colors' : 'light/dark scans';
  // axe in normal themes complements the native/AX cue checks replayed with forced system colors.
  const audit = async (session: Session, selector: string, state: string) => {
    if (!forced) await scan(session, selector, state);
  };

  test(`accessible Persian form: error, correction and success (${colors})`, opts, () => withReferenceBrowser(async session => {
    const {send, evaluate} = session;
    const form = 'form[data-example="error-summary"]';
    const summary = `${form} .bf-error-summary`, submit = `${form} [data-error-submit]`;
    const phone = `${form} [name="phone"]`, address = `${form} [name="address"]`;
    await open(session, 'docs/components/error-summary', form);
    await prepareColors(session, forced);
    await audit(session, form, 'error-summary: initial');
    await tabTo(session, submit);
    await pressReferenceKey(send, 'Enter');
    await focusIs(session, summary);
    await status(session, /خطا/);
    const errors = [
      [phone, 'شمارهٔ همراه گیرنده', 'شمارهٔ همراه را وارد کنید.'],
      [address, 'نشانی تحویل', 'نشانی تحویل را وارد کنید.'],
    ] as const;
    for (const [selector, name, message] of errors) {
      const field = await expectAX(session, 'textbox', name, {invalid: 'true'});
      assert.ok(field.description?.value.includes(message), `${name}: associated error description`);
      await expectAX(session, 'button', message);
      const errorText = await evaluate(`(() => {
        const error = document.querySelector(${JSON.stringify(selector)}).closest('.demo-error-field').querySelector('[data-field-error]');
        return error?.checkVisibility({visibilityProperty: true, opacityProperty: true}) ? error.innerText : null;
      })()`);
      assert.equal(errorText, message, `${name}: visible inline error`);
    }
    await audit(session, form, 'error-summary: invalid submission');
    await tabTo(session, `${summary} .bf-error-summary__action`, 5);
    if (forced) await expectFocusOutline(session, 'error-summary jump action');
    await pressReferenceKey(send, 'Enter');
    await focusIs(session, phone);
    await send('Input.insertText', {text: '۰۹۱۲۳۴۵۶۷۸۹'});
    await tabTo(session, address, 2);
    await send('Input.insertText', {text: 'تهران، ونک'});
    await tabTo(session, submit, 2);
    await pressReferenceKey(send, 'Enter');
    await status(session, /نشانی ارسال در این نمونه ثبت شد/);
    assert.equal(await evaluate(`document.querySelector('${form} [data-error-result]').checkVisibility()`), true);
    assert.equal(await evaluate(`document.querySelector('${form} :is(.bf-error-summary, [aria-invalid="true"], [data-field-error])') === null`), true);
    await audit(session, form, 'error-summary: successful submission');
  }));

  test(`accessible destructive dialog: cancel, confirm and restore focus (${colors})`, opts, () => withReferenceBrowser(async session => {
    const {send, evaluate} = session;
    const demo = '[data-example="confirm-dialog"]', opener = `${demo} [data-dialog-trigger]`, dialog = `${demo} dialog:modal`;
    const cancel = `${dialog} footer button:first-child`, confirm = `${dialog} footer button:last-child`;
    await open(session, 'docs/components/confirm-dialog', opener);
    await prepareColors(session, forced);
    await audit(session, demo, 'confirm-dialog: before decision');
    await tabTo(session, opener);
    for (const decision of ['cancel', 'escape', 'confirm']) {
      await pressReferenceKey(send, 'Enter');
      await focusIs(session, cancel);
      const modal = await expectAX(session, 'dialog', 'حذف پیش‌نویس سفارش');
      assert.equal(modal.description?.value, 'پیش‌نویس سفارش ۱۰۴۲ حذف شود؟ این نمونه داده‌ای را تغییر نمی‌دهد.');
      await expectAX(session, 'button', 'انصراف');
      await expectAX(session, 'button', 'حذف پیش‌نویس');
      if (decision !== 'cancel') await tabTo(session, confirm, 1);
      if (forced) await expectFocusOutline(session, `confirm-dialog: ${decision}`);
      await audit(session, dialog, `confirm-dialog: open before ${decision}`);
      await pressReferenceKey(send, decision === 'escape' ? 'Escape' : 'Enter');
      await focusIs(session, opener);
      const result = decision === 'confirm' ? /حذف پیش‌نویس تأیید شد/ : /حذف پیش‌نویس لغو شد/;
      await status(session, result);
      assert.match(await evaluate(`document.querySelector('${demo} [role="status"]').innerText`), result);
      assert.equal(await evaluate(`!!document.querySelector('${demo} dialog[open]')`), false);
      await audit(session, demo, `confirm-dialog: ${decision} result`);
    }
  }));

  test(`accessible orders grid: selected, unavailable, empty and restored (${colors})`, opts, () => withReferenceBrowser(async session => {
    const {send, evaluate} = session;
    const grid = '.order-grid', filter = 'input[name="order-number"]';
    const rowChoice = `${grid} tbody input[aria-label="انتخاب ردیف ۱۰۲۴"]`;
    const choices = `${grid} tbody input[type="checkbox"]`;
    const pageChoice = 'انتخاب ردیف‌های این صفحه';
    await open(session, 'orders', rowChoice);
    await prepareColors(session, forced);
    const count = await evaluate(`document.querySelectorAll('${choices}').length`);
    assert.ok(count > 1, 'selection starts on a page with multiple orders');
    await expectAX(session, 'table', 'سفارش‌ها');
    await status(session, /^[0۰] ردیف انتخاب شده$/);
    await expectAX(session, 'button', 'لغو انتخاب', {disabled: true});
    await audit(session, grid, 'orders: available rows, no selection');

    await tabTo(session, rowChoice);
    if (forced) await expectFocusOutline(session, 'orders: row checkbox');
    await pressReferenceKey(send, ' ');
    await expectAX(session, 'checkbox', 'انتخاب ردیف ۱۰۲۴', {checked: 'true'});
    await expectAX(session, 'checkbox', pageChoice, {checked: 'mixed'});
    await status(session, /^[1۱] ردیف انتخاب شده$/);
    assert.equal(await evaluate(`document.querySelector('${rowChoice}').matches(':checked')`), true);
    await audit(session, grid, 'orders: selected row and mixed page checkbox');

    await tabTo(session, filter);
    await send('Input.insertText', {text: '9999'});
    await status(session, /سفارشی با این فیلترها پیدا نشد/);
    await status(session, /^[0۰] ردیف انتخاب شده$/);
    await expectAX(session, 'checkbox', pageChoice, {disabled: true, checked: 'false'});
    for (const action of ['انتخاب همه نتایج', 'لغو انتخاب', 'دریافت خروجی']) {
      await expectAX(session, 'button', action, {disabled: true});
    }
    assert.equal(await evaluate(`document.querySelectorAll('${choices}').length`), 0);
    assert.match(await evaluate(`document.querySelector('${grid} tbody [role="status"]').innerText`), /فیلترها را پاک کنید/);
    await audit(session, grid, 'orders: empty results and disabled actions');

    await tabTo(session, '.ref-order-filter-actions button', 5);
    await pressReferenceKey(send, 'Enter');
    await focusIs(session, filter);
    await waitFor('original grid rows restored', async () =>
      await evaluate(`document.querySelectorAll('${choices}').length`) === count || undefined);
    await expectAX(session, 'checkbox', 'انتخاب ردیف ۱۰۲۴', {checked: 'false'});
    await expectAX(session, 'checkbox', pageChoice, {checked: 'false'});
    assert.equal(await evaluate(`document.querySelector('${grid} thead input[type="checkbox"]').disabled`), false);
    await audit(session, grid, 'orders: restored rows with selection cleared');
  }));
}

test('accessible journey: narrow the grid, show an empty source and restore the announced results', opts, () => withReferenceBrowser(async session => {
  const {send, evaluate} = session;
  const preview = '.ref-docs-example [role="tabpanel"]:not([hidden])';
  const filter = `${preview} input[aria-label="فیلتر شهر مقصد"]`, source = `${preview} .list-source-toggle`;
  const filterToggle = `${preview} .bf-grid-filters summary`;
  await open(session, 'docs/components/data-grid', filterToggle);
  await prepareColors(session, false);
  await scan(session, preview, 'data-grid: initial source');
  await tabTo(session, filterToggle);
  await pressReferenceKey(send, 'Enter');
  await tabTo(session, filter);
  await send('Input.insertText', {text: 'رشت'});
  await waitFor('matching grid row', async () => await evaluate(`document.querySelector('${preview} tbody').textContent.includes('رشت') && !document.querySelector('${preview} tbody').textContent.includes('تهران')`) || undefined);
  assert.ok((await exposed(session)).some(node => node.role.value === 'table' && /مرسوله‌های نمونه/.test(node.name?.value ?? '')));
  await scan(session, preview, 'data-grid: filtered');
  // Reverse through the list selection controls to the source toggle.
  for (let i = 0; i < 12 && !(await evaluate(`document.activeElement.matches('${source}')`)); i++) await pressReferenceKey(send, 'Tab', {shift: true});
  await focusIs(session, source);
  assert.match(await evaluate('document.activeElement.textContent'), /نمایش منبع خالی/);
  await pressReferenceKey(send, 'Enter');
  await status(session, /تعداد ردیف‌های منبع: ۰/);
  assert.match(await evaluate(`document.querySelector('${preview} tbody').textContent`), /هنوز مرسوله‌ای در منبع نیست/);
  await scan(session, preview, 'data-grid: empty source');
  await pressReferenceKey(send, 'Enter');
  await status(session, /تعداد ردیف‌های منبع: ۳/);
  assert.match(await evaluate(`document.querySelector('${preview} tbody').textContent`), /شیراز/);
  await scan(session, preview, 'data-grid: restored source');
}));
