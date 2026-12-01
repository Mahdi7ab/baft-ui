import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const css = ['tokens', 'print'].map(name => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')).join('\n');
const options = {skip: !browser && 'Set CHROME_BIN to run'};

test('print helpers switch media without forcing display or revealing hidden content', options, () =>
  withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>${css}</style><article class="bf-print-document">
      <nav class="bf-no-print">Toolbar</nav><div class="bf-print-keep">Summary</div>
      <span class="bf-print-only">Reference</span>
      <table><tbody><tr class="bf-print-only"><td>Details</td></tr></tbody></table>
      <div class="bf-print-only" style="display:grid">Signature</div>
      <div class="bf-print-only" hidden style="display:grid">Draft</div></article>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const state = () => evaluate(`({
      displays: [...document.querySelectorAll('.bf-no-print,.bf-print-only')].map(el => getComputedStyle(el).display),
      keep: getComputedStyle(document.querySelector('.bf-print-keep')).breakInside
    })`);
    const screen = {displays: ['block', 'none', 'none', 'none', 'none'], keep: 'auto'};
    assert.deepEqual(await state(), screen);
    await send('Emulation.setEmulatedMedia', {media: 'print'});
    assert.deepEqual(await state(), {displays: ['none', 'inline', 'table-row', 'grid', 'none'], keep: 'avoid'});
    await send('Emulation.setEmulatedMedia', {media: 'screen'});
    assert.deepEqual(await state(), screen);
  }));

test('printing a document uses paper colors without changing the enclosing theme or siblings', options, () =>
  withChromiumBrowser(async ({send, evaluate}) => {
    const fixture = `<style>${css}
      body, .panel { color: var(--ui-text); background: var(--ui-surface); }
      </style><article class="bf-print-document panel" data-palette="jade" data-theme="dark" dir="rtl">
        <section class="panel dark" data-palette="plum">Nested palette</section></article>
      <aside class="panel dark" data-palette="plum">Outside document</aside>`;
    await evaluate(`document.documentElement.dataset.theme = 'dark'; document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const colors = (selector: string) => evaluate(`(() => {
      const s = getComputedStyle(document.querySelector('${selector}'));
      return [s.backgroundColor, s.color, s.colorScheme];
    })()`);
    const host = await colors('body'), outside = await colors('aside');
    assert.equal((await colors('article'))[2], 'dark');
    assert.deepEqual(await colors('section'), outside);
    await send('Emulation.setEmulatedMedia', {media: 'print'});
    const paper = ['rgb(255, 255, 255)', 'rgb(23, 32, 51)', 'light'];
    assert.deepEqual(await colors('article'), paper);
    assert.deepEqual(await colors('section'), paper);
    assert.deepEqual(await colors('body'), host);
    assert.deepEqual(await colors('aside'), outside);
  }));
