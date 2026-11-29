import assert from 'node:assert/strict';
import test from 'node:test';
import {browser, chooseDocsFramework, pressReferenceKey, waitFor, withReferenceBrowser} from './helpers/reference-browser';

test('Material Icons is reachable from Docs, renders ligatures, and supports search, paging and keyboard copying',
  {skip: !browser && 'Set CHROME_BIN to run', timeout: 45_000}, () => withReferenceBrowser(async ({base, send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: true});
    await send('Page.navigate', {url: base + '#/docs'});
    const docsLink = 'main a[href="#/docs/icons"]';
    await waitFor('the icon library link', async () => await evaluate(`document.querySelector('${docsLink}')?.checkVisibility()`) || undefined);
    await evaluate(`document.querySelector('${docsLink}').click()`);
    const input = 'input[name="material-icon-search"]';
    const tile = '.ref-icon-tile';
    const names = () => evaluate(`[...document.querySelectorAll('${tile}')].map(button => button.dataset.iconName)`);
    await waitFor('the first icon page', async () => (await names())?.length === 24 || undefined);
    assert.equal(await evaluate('location.hash'), '#/docs/icons');
    assert.equal(await evaluate(`document.querySelector('input[name="docs-search"]') === null &&
      !!document.querySelector('main ${input}')`), true);
    assert.equal(await evaluate(`document.activeElement === document.querySelector('main h1')`), true);
    const first = await names();
    assert.equal(first[0], 'search');
    assert.equal(new Set(first).size, first.length);
    assert.equal(await evaluate(`document.documentElement.scrollWidth === document.documentElement.clientWidth`), true);
    await waitFor('the bundled Material Icons font', async () => await evaluate(`[...document.fonts].some(font =>
      font.family === 'Material Icons' && font.status === 'loaded')`) || undefined);
    assert.deepEqual(await evaluate(`(() => {
      const canvas = document.createElement('canvas').getContext('2d');
      canvas.font = '24px "Material Icons"';
      return ['search', 'content_copy', 'calendar_today'].map(name => canvas.measureText(name).width);
    })()`), [24, 24, 24]);
    const refresh = async (query: string) => {
      await evaluate(`document.querySelector('${input}').focus()`);
      await pressReferenceKey(send, 'a', {accelerator: true});
      await send('Input.insertText', {text: query});
    };
    const pager = '.ref-icon-pagination button';
    assert.equal(await evaluate(`document.querySelector('${pager}:first-child').disabled`), true);
    await evaluate(`document.querySelector('${pager}:last-child').click()`);
    assert.notDeepEqual(await names(), first);
    assert.equal(await evaluate(`document.activeElement.matches('.ref-icon-results')`), true);
    await refresh(' CaLenDaR-TODAY ');
    assert.deepEqual(await names(), ['calendar_today']);
    assert.equal(await evaluate(`document.querySelector('.ref-icon-pagination')`), null);

    await evaluate(`Object.defineProperty(navigator, 'clipboard', {configurable: true, value: {
      async writeText(text) { window.lastIconCopy = text; },
    }}); document.querySelector('${tile}').focus()`);
    await pressReferenceKey(send, 'Enter');
    await waitFor('the copied icon name', async () => await evaluate(`window.lastIconCopy === 'calendar_today'`) || undefined);
    assert.equal(await evaluate(`document.querySelector('${tile} .material-icons').getAttribute('aria-hidden')`), 'true');
    const codes = [
      '<span className="material-icons" aria-hidden="true">calendar_today</span>',
      '<span class="material-icons" aria-hidden="true">calendar_today</span>',
      '<!-- در فایل Vue -->\n<template>\n  <span class="material-icons" aria-hidden="true">calendar_today</span>\n</template>',
    ];
    for (const [index, framework] of ['React', 'Angular', 'Vue'].entries()) {
      await chooseDocsFramework(evaluate, framework);
      assert.deepEqual(await evaluate(`[...document.querySelectorAll('.ref-icon-snippets pre code')].map(code => code.textContent)`), [codes[index]]);
    }
    await evaluate(`navigator.clipboard.writeText = () => Promise.reject(Error('denied'))`);
    await pressReferenceKey(send, ' ');
    await waitFor('the manual copy fallback', async () => await evaluate(`(() => {
      const field = document.activeElement;
      return field.matches('input[readonly]') && field.value === 'calendar_today' && field.selectionEnd === field.value.length;
    })()`) || undefined);
    await refresh('no_such_glyph_here');
    assert.deepEqual(await names(), []);
    assert.match(await evaluate(`document.querySelector('.ref-icon-results').textContent`), /پیدا نشد/);
    await evaluate(`document.querySelector('.ref-icon-docs .ref-docs-search-controls button').click()`);
    assert.deepEqual(await names(), first);
    assert.equal(await evaluate(`document.activeElement.matches('${input}')`), true);
  }));
