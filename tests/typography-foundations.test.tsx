import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

// Exercise the public styles without a framework adapter or demo theme.
const links = ['tokens', 'components'].map(name =>
  `<link id="${name}" rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url)}">`).join('');

test('typography utilities are opt-in, respect the cascade and fit the reading container',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-typography-'));
    try {
      const page = join(dir, 'index.html');
      await writeFile(page, `<!doctype html><meta charset="utf-8"><style>:where(.local h3) { font-weight: inherit; }</style>${links}<style>
        .local { font-weight: 600; --ui-font-2xl: 32px; --ui-font-xl: 24px; --ui-font-md: 16px; --ui-font-sm: 12px;
          --ui-line-tight: 1.125; --ui-line-normal: 1.75; --ui-text-muted: #234567; }
        .host-caption { font-size: 19px; color: #123456; }
        #container { font: 16px/20px monospace; }
        #measure { inline-size: 1600px; }
        #ruler { inline-size: 68ch; }
      </style><main><section id="plain"><h1>Title</h1><h2>Heading</h2><p>Body</p><small>Caption</small><span>123</span></section>
      <section class="local"><p class="bf-type-title">Title</p><h3 class="bf-type-heading">Heading</h3>
        <p class="bf-type-body">Body</p><small class="bf-type-caption">Caption</small>
        <small class="bf-type-caption host-caption">Host caption</small></section>
      <div id="container"><span class="bf-type-numeric">123</span><div id="measure" class="bf-reading-measure">${'SKU123'.repeat(100)}</div>
        <div id="ruler" hidden></div></div></main>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        const url = pathToFileURL(page).href;
        await send('Page.navigate', {url});
        await waitFor('typography fixture', async () => await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`) || undefined);

        const plainStyles = `Array.from(document.querySelector('#plain').children, el => {
          const s = getComputedStyle(el);
          return [s.fontSize, s.fontWeight, s.lineHeight, s.color, s.fontVariantNumeric, s.direction, s.maxInlineSize, s.overflowWrap];
        })`;
        await evaluate(`document.getElementById('components').sheet.disabled = true`);
        const baseline = await evaluate(plainStyles);
        await evaluate(`document.getElementById('components').sheet.disabled = false`);
        assert.deepEqual(await evaluate(plainStyles), baseline, 'unclassed semantic elements keep host/browser styles');

        const roles = await evaluate(`Array.from(document.querySelector('.local').children, el => {
          const s = getComputedStyle(el);
          return [el.localName, s.fontSize, s.fontWeight, s.lineHeight, ...(el.matches('small') ? [s.color] : [])];
        })`);
        assert.deepEqual(roles, [
          ['p', '32px', '700', '36px'], ['h3', '24px', '700', '42px'], ['p', '16px', '400', '28px'],
          ['small', '12px', '400', '21px', 'rgb(35, 69, 103)'], ['small', '19px', '400', '33.25px', 'rgb(18, 52, 86)'],
        ], 'semantic elements take their visual roles from scoped tokens and allow later host rules');

        for (const dir of ['rtl', 'ltr']) {
          for (const width of [1200, 96]) {
            const actual = await evaluate(`(() => {
              const parent = document.querySelector('#container'), el = document.querySelector('#measure');
              parent.dir = '${dir}'; parent.style.inlineSize = '${width}px';
              const numeric = getComputedStyle(parent.querySelector('span'));
              const ruler = document.querySelector('#ruler'); ruler.hidden = false;
              const cap = ruler.getBoundingClientRect().width; ruler.hidden = true;
              const range = document.createRange(); range.selectNodeContents(el);
              return {direction: numeric.direction, figures: numeric.fontVariantNumeric, width: el.getBoundingClientRect().width,
                cap, wraps: range.getClientRects().length > 1, overflow: el.scrollWidth > el.clientWidth};
            })()`);
            assert.equal(actual.direction, dir);
            assert.equal(actual.figures, 'tabular-nums');
            assert.equal(actual.width, Math.min(width, actual.cap), `${dir}: cap at the smaller of 100% and 68ch`);
            assert.ok(actual.wraps && !actual.overflow, `${dir}: unbroken text wraps within ${width}px container`);
          }
        }
      });
    } finally {
      await rm(dir, {recursive: true, force: true});
    }
  });
