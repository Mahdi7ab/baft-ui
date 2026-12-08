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
