import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';
import {searchDocs} from '../examples/docs-search-index';

const buttonMatches = searchDocs('Button').length;

test('Drive palette and the browsable library work on a narrow RTL viewport', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '#/gallery'});
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  await until('grid is the default with live previews', `!!document.querySelector('.ref-library-items[data-view="grid"] details[open] button')`);
  assert.equal(await evaluate(`document.querySelector('.ref-library-view button:last-child').getAttribute('aria-pressed')`), 'true');
  await evaluate(`document.querySelector('.ref-appearance-trigger').click()`);
  await until('appearance settings', `!!document.querySelector('dialog[open] select[name="palette"]')`);
  await evaluate(`for (const [name, value] of [['palette', 'drive'], ['theme', 'light']]) {
    const control = document.querySelector('dialog[open] select[name="'+name+'"]');
    control.value = value;
    control.dispatchEvent(new Event('change', {bubbles: true}));
  }`);
  await pressReferenceKey(send, 'Escape');
  await until('light Drive palette', `document.querySelector('.ref-app > .bf-shell[data-palette="drive"][data-theme="light"]') && !document.querySelector('dialog[open]')`);
  assert.equal(await evaluate(`getComputedStyle(document.querySelector('.ref-app > .bf-shell')).getPropertyValue('--ui-page').trim()`), '#f0f4f9');
  await evaluate(`document.querySelector('.ref-library-search input').focus()`);
  await send('Input.insertText', {text: 'Button'});
  await until('matching rows', `document.querySelectorAll('.ref-library-items > li').length === ${buttonMatches}`);
  assert.equal(await evaluate(`document.querySelector('.ref-library-name').getAttribute('href')`), '#/docs/components/button');
  await evaluate(`document.querySelector('.ref-library-view button:first-child').click()`);
  await until('list view with collapsed preview', `!!document.querySelector('.ref-library-items[data-view="list"] details:not([open])')`);
  await evaluate(`document.querySelector('.ref-library-view button:last-child').click()`);
  await until('grid and live preview', `!!document.querySelector('.ref-library-items[data-view="grid"] details[open] button')`);
  await evaluate(`(() => {const select = document.querySelector('[data-library-category-select]');
    select.value = 'feedback'; select.dispatchEvent(new Event('change', {bubbles: true}));})()`);
  await until('combined filter empty state', `!!document.querySelector('.ref-library-empty')`);
  await evaluate(`document.querySelector('.ref-library-empty button').click()`);
  await until('reset filters and focus search', `document.querySelectorAll('.ref-library-items > li').length > 1 && document.activeElement.matches('.ref-library-search input')`);
  assert.ok(await evaluate(`document.querySelector('.bf-shell-main').scrollWidth <= document.querySelector('.bf-shell-main').clientWidth`));
  await send('Page.navigate', {url: base + '?reopen=1#/demo'});
  await until('palette persists on dashboard', `!!document.querySelector('.bf-shell[data-palette="drive"] .ref-drive-shortcuts')`);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ref-drive-shortcuts a')].map(link => link.getAttribute('href'))`), ['#/orders', '#/dispatch']);
}));

test('workspace defaults to English and highlights Drive-style navigation without underlines', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  await send('Emulation.setDeviceMetricsOverride', {width: 1280, height: 900, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '#/demo'});
  await until('English order workspace', `document.querySelector('main h1')?.textContent === 'Order workspace'`);
  assert.deepEqual(await evaluate(`(() => {
    const app = document.querySelector('.ref-app');
    const side = app.querySelector('.bf-shell-side .bf-menu');
    const active = side.querySelector('[aria-current="page"]');
    const style = getComputedStyle(active);
    return [document.documentElement.lang, app.dir, active.textContent, style.textDecorationLine,
      style.borderRadius, style.backgroundColor !== getComputedStyle(side).backgroundColor];
  })()`), ['en', 'ltr', 'Overview', 'none', '32px', true]);
  await until('locally loaded Google Sans', "[...document.fonts].some(font => font.family === 'Google Sans' && font.status === 'loaded')");
  await evaluate("document.querySelector('.ref-drive-header-search input').focus()");
  await send('Input.insertText', {text: '۱۰۲۴'});
  await until('matching queue row', "document.querySelectorAll('.ref-demo-queue tbody tr').length === 1 && document.querySelector('.ref-demo-queue tbody tr').textContent.includes('1024')");
  await evaluate("document.querySelector('.bf-shell-side a[href=\"#/gallery\"]').click()");
  await until('English component library', `document.querySelector('.ref-library-search input')?.placeholder === 'Search in components'`);
  assert.equal(await evaluate(`document.querySelector('.bf-shell-side a[aria-current="page"]').textContent`), 'Component library');
  await evaluate("document.querySelector('.ref-drive-header-search input').focus()");
  await send('Input.insertText', {text: 'Button'});
  await until('matching components', `document.querySelectorAll('.ref-library-items > li').length === ${buttonMatches}`);
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: false});
  assert.ok(await evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"));
  await send('Page.navigate', {url: base + '?lang=fa#/gallery'});
  await until('Persian language override', `document.documentElement?.lang === 'fa' && document.querySelector('.ref-app')?.dir === 'rtl' && !!document.querySelector('.ref-library-items')`);
}, {workspaceLanguage: 'en'}));

test('app launcher supports keyboard, route changes and narrow RTL layout', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  const trigger = '.ref-app-launcher-trigger', panel = '.ref-app-launcher-panel';
  const close = `document.querySelector('${panel}').hidden`;
  await send('Page.navigate', {url: base + '#/demo'});
  await until('closed launcher', `document.querySelector('${panel}')?.hidden`);
  await evaluate(`document.querySelector('${trigger}').focus()`);
  await pressReferenceKey(send, 'Enter');
  await until('open launcher', `!(${close})`);
  assert.deepEqual(await evaluate(`[...document.querySelectorAll('${panel} a')].map(a => a.textContent)`), ['Home', 'Demo', 'Docs', 'Components', 'Drive']);
  assert.equal(await evaluate(`document.querySelector('${panel} [aria-current="page"]').hash`), '#/demo');
  await pressReferenceKey(send, 'Tab');
  assert.equal(await evaluate('document.activeElement.hash'), '#/');
  await pressReferenceKey(send, 'Escape');
  await until('trigger regains focus', `(${close}) && document.activeElement.matches('${trigger}')`);
  await pressReferenceKey(send, 'Enter');
  await until('reopened launcher', `!(${close})`);
  const point = await evaluate(`(() => { const r = document.querySelector('main h1').getBoundingClientRect(); return {x: r.left + 5, y: r.top + 5}; })()`);
  await send('Input.dispatchMouseEvent', {type: 'mousePressed', button: 'left', clickCount: 1, ...point});
  await send('Input.dispatchMouseEvent', {type: 'mouseReleased', button: 'left', clickCount: 1, ...point});
  await until('outside click closes launcher', close);
  await evaluate(`document.querySelector('${trigger}').click()`);
  await until('launcher links available', `!(${close})`);
  await evaluate(`document.querySelector('${panel} a[href="#/gallery"]').click()`);
  await until('route change dismisses launcher', `location.hash === '#/gallery' && (${close}) && document.activeElement.matches('main h1')`);

  await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 600, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '?lang=fa#/gallery'});
  await until('Persian launcher ready', `document.querySelector('${trigger}')?.ariaLabel === 'برنامه‌های بافت'`);
  await evaluate(`document.querySelector('${trigger}').click()`);
  await until('RTL launcher stays in view', `(() => {
    const el = document.querySelector('${panel}');
    const r = el.getBoundingClientRect();
    return !el.hidden && getComputedStyle(el).direction === 'rtl' && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight;
  })()`);
  assert.equal(await evaluate(`document.querySelector('${panel} [aria-current="page"]').hash`), '#/gallery');
}, {workspaceLanguage: 'en'}));

test('workspace profile opens locally and dismisses by keyboard, pointer, and route change', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  const trigger = '.ref-workspace-profile-trigger';
  const state = () => evaluate(`(() => {
    const button = document.querySelector('${trigger}');
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    return [location.hash, button.getAttribute('aria-expanded'), panel.checkVisibility(), panel.textContent.includes('Guest profile')];
  })()`);
  await send('Emulation.setDeviceMetricsOverride', {width: 320, height: 740, deviceScaleFactor: 1, mobile: true});
  await send('Page.navigate', {url: base + '#/demo'});
  await until('profile trigger', `!!document.querySelector('${trigger}[aria-expanded="false"]')`);
  assert.deepEqual(await state(), ['#/demo', 'false', false, true]);
  await evaluate(`document.querySelector('${trigger}').focus()`);
  await pressReferenceKey(send, 'Enter');
  assert.deepEqual(await state(), ['#/demo', 'true', true, true]);
  assert.equal(await evaluate(`(() => {
    const button = document.querySelector('${trigger}');
    const r = document.getElementById(button.getAttribute('aria-controls')).getBoundingClientRect();
    return r.left >= 0 && r.right <= document.documentElement.clientWidth && r.top >= 0 && r.bottom <= innerHeight;
  })()`), true);
  await pressReferenceKey(send, 'Escape');
  assert.deepEqual(await state(), ['#/demo', 'false', false, true]);
  assert.equal(await evaluate(`document.activeElement.matches('${trigger}')`), true);

  await pressReferenceKey(send, ' ');
  assert.deepEqual(await state(), ['#/demo', 'true', true, true]);
  const point = await evaluate(`(() => {
    const r = document.querySelector('main').getBoundingClientRect();
    return {x: r.left + 5, y: Math.min(r.bottom - 5, innerHeight - 5)};
  })()`);
  await send('Input.dispatchMouseEvent', {type: 'mousePressed', button: 'left', clickCount: 1, ...point});
  await send('Input.dispatchMouseEvent', {type: 'mouseReleased', button: 'left', clickCount: 1, ...point});
  assert.deepEqual(await state(), ['#/demo', 'false', false, true]);

  await evaluate(`document.querySelector('${trigger}').click(); location.hash = '#/gallery'; void 0`);
  await until('gallery ready', `!!document.querySelector('.ref-library-items')`);
  assert.deepEqual(await state(), ['#/gallery', 'false', false, true]);
}, {workspaceLanguage: 'en'}));

test('application language follows navigation, deep links, and reloads', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  async function expectPage(lang: string, dir: string, heading: string) {
    await until(heading, `document.documentElement?.lang === '${lang}' && document.documentElement.dir === '${dir}' &&
      document.querySelector('main h1')?.textContent === ${JSON.stringify(heading)}`);
  }
  await send('Page.navigate', {url: base + '#/demo'});
  await expectPage('en', 'ltr', 'Order workspace');
  await evaluate(`document.querySelector('.ref-drive-shortcuts a[href="#/orders"]').click()`);
  await expectPage('en', 'ltr', 'Orders');
  assert.equal(await evaluate(`document.querySelector('.bf-grid-pager button:last-of-type').textContent.trim()`), 'Next page');
  assert.ok(await evaluate(`!!document.querySelector('main input[name="order-number"]') && document.querySelector('main').textContent.includes('Order filters')`));
  await evaluate(`document.querySelector('.bf-shell-side a[href="#/dispatch"]').click()`);
  await expectPage('en', 'ltr', 'Shipping');
  await evaluate(`document.querySelector('.bf-shell-header .ref-workspace-help').click()`);
  await expectPage('en', 'ltr', 'Documentation');
  await evaluate(`document.querySelector('.ref-appearance-trigger').click()`);
  await until('language preference', `!!document.querySelector('dialog[open] select[name="language"]')`);
  await evaluate(`(() => {
    const select = document.querySelector('dialog[open] select[name="language"]');
    select.value = 'fa'; select.dispatchEvent(new Event('change', {bubbles: true}));
  })()`);
  await expectPage('fa', 'rtl', 'مستندات');
  assert.equal(await evaluate(`new URL(location.href).searchParams.get('lang')`), 'fa');
  await send('Page.navigate', {url: base + '?reopen=1#/orders?status=needs-scheduling'});
  await expectPage('fa', 'rtl', 'پیگیری سفارش‌ها');
  await send('Page.navigate', {url: base + '?lang=en#/orders?status=needs-scheduling'});
  await expectPage('en', 'ltr', 'Orders');
  assert.equal(await evaluate(`document.querySelector('select[name="order-status"]').value`), 'needs-scheduling');
}, {workspaceLanguage: 'en'}));
