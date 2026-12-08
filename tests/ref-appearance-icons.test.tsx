import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {RefIcon} from '../examples/ref-icon';
import {baftMenuIcons as icons} from '../shared/menu/icons';
import {browser, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('reference icons render without a browser or icon font', () => {
  const glyph = renderToStaticMarkup(<RefIcon name="settings" />);
  assert.match(glyph, /<svg[^>]*aria-hidden="true"[^>]*focusable="false"/);
  assert.ok(glyph.includes(icons.settings));
});

test('appearance uses decorative icons and keeps the header toggle in sync with the settings',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    const theme = '.ref-app .bf-shell-theme';
    await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/settings'});
    await waitFor('appearance controls', async () => await evaluate(`!!document.querySelector('.settings select')`) || undefined);
    const tree = () => send('Accessibility.getFullAXTree');
    const names = () => [...(document.querySelectorAll('.settings select') as NodeListOf<HTMLSelectElement>)].map(select => ({
      label: select.labels?.[0].querySelector('.ref-icon-label')?.textContent,
      glyph: select.labels?.[0].querySelector('path')?.getAttribute('d'),
    }));
    assert.deepEqual(await evaluate(`(${names.toString()})()`), [
      {label: 'پالت رنگی', glyph: icons.palette}, {label: 'حالت نمایش', glyph: icons.moon},
      {label: 'زبان', glyph: icons.chat}, {label: 'جهت چیدمان', glyph: icons.textRtl}, {label: 'فونت فارسی', glyph: icons.font},
      {label: 'اندازهٔ متن', glyph: icons.font}, {label: 'تراکم محتوا', glyph: icons.list},
    ]);
    const link = await evaluate(`(() => {
      const link = document.querySelector('.ref-appearance-trigger');
      const glyph = link.querySelector('svg');
      return [link.getAttribute('aria-haspopup'), glyph.getAttribute('aria-hidden'), glyph.getAttribute('focusable'), glyph.getBoundingClientRect().width];
    })()`);
    assert.deepEqual(link.slice(0, 3), ['dialog', 'true', 'false']);
    assert.ok(link[3] >= 16);
    const {nodes} = await tree();
    for (const [role, name] of [['button', 'تنظیمات ظاهر'], ['radiogroup', 'حالت نمایش'], ['radio', 'روشن'], ['radio', 'تیره'], ['radio', 'مطابق سیستم'],
      ['combobox', 'پالت رنگی'], ['combobox', 'حالت نمایش'], ['combobox', 'جهت چیدمان'], ['combobox', 'فونت فارسی']]) {
      assert.ok(nodes.some((node: {role?: {value: string}; name?: {value: string}}) => node.role?.value === role && node.name?.value === name), name);
    }
    const state = () => evaluate(`(() => {
      const toggle = document.querySelector('${theme}');
      const checked = toggle.querySelector('input:checked');
      return [checked.value, checked.nextElementSibling.querySelector('path').getAttribute('d'), document.querySelector('select[name=theme]').value];
    })()`);
    assert.deepEqual(await state(), ['dark', icons.moon, 'dark']);
    await evaluate(`document.querySelector('${theme} input:checked').focus()`);
    await pressReferenceKey(send, 'ArrowDown');
    assert.deepEqual(await state(), ['system', icons.display, 'system']);
    assert.equal(await evaluate(`document.activeElement.matches('${theme} input:checked')`), true);
    await send('Page.reload');
    await waitFor('persisted appearance on the reloaded document', async () => await evaluate(`
      performance.getEntriesByType('navigation')[0]?.type === 'reload' &&
      !!document.querySelector('.settings select')`) || undefined);
    assert.deepEqual(await state(), ['system', icons.display, 'system']);
    await evaluate(`document.querySelector('${theme} input:checked').focus()`);
    await pressReferenceKey(send, 'ArrowDown');
    assert.deepEqual(await state(), ['light', icons.sun, 'light']);
    await evaluate(`for (const [name, value] of [['theme', 'dark'], ['direction', 'ltr']]) {
      const select = document.querySelector('select[name=' + name + ']');
      select.value = value;
      select.dispatchEvent(new Event('change', {bubbles: true}));
    }`);
    assert.deepEqual(await state(), ['dark', icons.moon, 'dark']);
    assert.equal((await evaluate(`(${names.toString()})()`))[3].glyph, icons.textLtr);
    assert.equal(await evaluate('document.documentElement.scrollWidth'), 390);
  }));
