import assert from 'node:assert/strict';
import test from 'node:test';
import {baftMenuIcons as icons} from '../shared/menu/icons';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('reference app uses consistent action icons across landing, documentation and the demo',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const show = async (hash: string, ready: string) => {
      await send('Page.navigate', {url: base + hash});
      await waitFor(ready, async () => await evaluate(`!!document.querySelector(${JSON.stringify(ready)})`) || undefined);
    };
    const expectGlyph = async (selector: string, name: keyof typeof icons) => {
      const actual = await evaluate(`(() => {
        const glyph = document.querySelector(${JSON.stringify(`${selector} .ref-icon`)});
        return glyph && [glyph.querySelector('path').getAttribute('d'), glyph.getAttribute('aria-hidden'), glyph.getAttribute('focusable')];
      })()`);
      assert.deepEqual(actual, [icons[name], 'true', 'false'], selector);
    };
    await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 720, deviceScaleFactor: 1, mobile: true});
    await show('#/', '.ref-landing-actions');
    await expectGlyph('.ref-landing-actions a[href="#/get-started"]', 'next');
    await expectGlyph('.ref-landing-actions a[href="#/demo"]', 'play');
    const arrow = `.ref-landing-actions a[href="#/get-started"] .ref-icon`;
    const getScale = () => evaluate(`getComputedStyle(document.querySelector(${JSON.stringify(arrow)})).scale`);
    assert.equal(await getScale(), '-1 1');
    await evaluate(`document.querySelector('.ref-app').dir = 'ltr'`);
    assert.equal(await getScale(), 'none');
    await evaluate(`document.querySelector('.ref-app').dir = 'rtl'`);

    await show('#/docs', '.ref-header-search input');
    await expectGlyph('.ref-header-search', 'search');
    await expectGlyph('.ref-docs-directory a[href="#/docs/categories/data"]', 'table');
    await evaluate(`document.querySelector('.ref-header-search input').focus()`);
    await send('Input.insertText', {text: 'data grid'});
    await expectGlyph('.ref-header-search button', 'close');
    await expectGlyph('.ref-docs-search-results a[href="#/docs/components/data-grid"]', 'grid');
    assert.equal(await evaluate('document.documentElement.scrollWidth'), 320);

    await show('#/docs/icons', '.ref-icon-snippets button');
    const copy = '.ref-icon-snippets [data-framework="Angular"] button';
    await expectGlyph(copy, 'copy');
    await expectGlyph('.ref-icon-pagination button:first-child', 'previous');
    await expectGlyph('.ref-icon-pagination button:last-child', 'next');
    await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {writeText: async () => {}}});
      document.querySelector(${JSON.stringify(copy)}).focus()`);
    await pressReferenceKey(send, 'Enter');
    await waitFor('the copy confirmation glyph', async () =>
      await evaluate(`document.querySelector(${JSON.stringify(copy + ' path')}).getAttribute('d') === ${JSON.stringify(icons.checkmark)}`) || undefined);
    assert.equal(await evaluate(`document.activeElement.getAttribute('aria-label')`), 'کپی کد Angular');

    await show('#/demo', '.ref-demo-scenario button');
    await expectGlyph('.ref-demo-scenario button[type="submit"]', 'play');
    await expectGlyph('.ref-demo-scenario button[type="button"]', 'reset');
    await show('#/orders', '.ref-order-filter-actions button');
    await expectGlyph('.ref-order-filter-actions button', 'reset');
    await show('#/dispatch', '.dispatch-options button[type="submit"]');
    await expectGlyph('.dispatch-options button[type="submit"]', 'checkmark');
  }));
