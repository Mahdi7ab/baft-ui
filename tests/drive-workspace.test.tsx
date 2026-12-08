import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('Drive palette and the browsable library work on a narrow RTL viewport', {
  skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000,
}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: false});
  await send('Page.navigate', {url: base + '#/gallery'});
  const until = (label: string, expression: string) => waitFor(label, async () => await evaluate(expression) || undefined);
  await until('library ready', '!!document.querySelector(".ref-library-items")');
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
  await until('matching row', `document.querySelectorAll('.ref-library-items > li').length === 1`);
  assert.equal(await evaluate(`document.querySelector('.ref-library-name').getAttribute('href')`), '#/docs/components/button');
  await evaluate(`document.querySelector('.ref-library-view button:last-child').click()`);
  await until('grid and live preview', `!!document.querySelector('.ref-library-items[data-view="grid"] details[open] button')`);
  await evaluate(`document.querySelector('.ref-library-filters button:last-child').click()`);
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
  await until('matching component', "document.querySelectorAll('.ref-library-items > li').length === 1");
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: false});
  assert.ok(await evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"));
  await send('Page.navigate', {url: base + '?lang=fa#/gallery'});
  await until('Persian language override', `document.documentElement.lang === 'fa' && document.querySelector('.ref-app')?.dir === 'rtl' && !!document.querySelector('.ref-library-items')`);
}, {workspaceLanguage: 'en'}));
