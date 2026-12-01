import assert from 'node:assert/strict';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {pathToFileURL} from 'node:url';
import {browser, waitFor, withChromiumBrowser} from './helpers/reference-browser';

// Load the public aggregate, not layout.css directly, to exercise the shipped import.
const links = ['tokens', 'components'].map(name =>
  `<link rel="stylesheet" href="${new URL(`../styles/${name}.css`, import.meta.url)}">`).join('');

test('layout foundations follow direction, container width and instance-local overrides',
  {skip: !browser && 'Set CHROME_BIN to run'}, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'baft-layout-'));
    try {
      const page = join(dir, 'index.html');
      await writeFile(page, `<!doctype html>${links}<style>
        main { inline-size: 800px; --ui-space-2: 8px; --ui-space-4: 16px; }
        #stack { --bf-layout-gap: 24px; }
        #cluster { inline-size: 210px; }
        #cluster > span { inline-size: 100px; }
      </style><main><div id="stack" class="bf-stack">
        <div id="cluster" class="bf-cluster"><span>A</span><span>B</span><span>C</span></div>
        <div id="grid" class="bf-auto-grid"><span>${'SKU'.repeat(100)}</span><span>B</span><span>C</span></div>
      </div><div id="plain"><span>Plain</span></div></main>`);
      await withChromiumBrowser(async ({send, evaluate}) => {
        const url = pathToFileURL(page).href;
        await send('Page.navigate', {url});
        await waitFor('layout fixture', async () => await evaluate(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`) || undefined);
        for (const dir of ['ltr', 'rtl']) {
          await evaluate(`document.documentElement.dir = '${dir}'`);
          const layout = await evaluate(`(() => {
            const stack = document.querySelector('#stack'), cluster = stack.firstElementChild, grid = stack.lastElementChild;
            const [a, b, c] = [...cluster.children].map(el => el.getBoundingClientRect());
            return {stackDirection: getComputedStyle(stack).flexDirection,
              blockGap: grid.getBoundingClientRect().top - cluster.getBoundingClientRect().bottom,
              inlineGap: ${dir === 'ltr' ? 'b.left - a.right' : 'a.left - b.right'},
              nextRowGap: c.top - a.bottom, aligned: a.left === c.left && a.top === b.top,
              plain: getComputedStyle(document.querySelector('#plain')).display};
          })()`);
          assert.deepEqual(layout, {stackDirection: 'column', blockGap: 24, inlineGap: 8,
            nextRowGap: 8, aligned: true, plain: 'block'}, dir);

          for (const [width, min, columns, itemWidth] of [
            [800, '', 3, 256], [600, '', 2, 292], [120, '', 1, 120], [600, '10rem', 3, 568 / 3],
          ] as const) {
            const grid = await evaluate(`(() => {
              const el = document.getElementById('grid');
              el.style.inlineSize = '${width}px'; el.style.setProperty('--bf-grid-min', '${min}');
              const items = [...el.children].map(child => child.getBoundingClientRect());
              return {gap: getComputedStyle(el).columnGap, widths: items.map(r => r.width),
                columns: items.filter(r => r.top === items[0].top).length, overflow: el.scrollWidth > el.clientWidth,
                firstEdge: Math.abs(${dir === 'ltr' ? 'items[0].left - el.getBoundingClientRect().left' : 'items[0].right - el.getBoundingClientRect().right'})};
            })()`);
            assert.equal(grid.gap, '16px');
            assert.equal(grid.columns, columns, `${dir}: ${width}px, min ${min || 'default'}`);
            assert.ok(grid.widths.every((w: number) => Math.abs(w - itemWidth) < 0.1));
            assert.ok(grid.firstEdge < 0.1);
            assert.equal(grid.overflow, false);
          }
        }
        const narrow = await evaluate(`(() => {
          const stack = document.querySelector('#stack'), cluster = stack.firstElementChild, grid = stack.lastElementChild;
          stack.style.inlineSize = '96px'; cluster.firstElementChild.textContent = 'SKU'.repeat(100);
          return [stack, cluster, cluster.firstElementChild, grid].map(el => [el.clientWidth, el.scrollWidth]);
        })()`);
        assert.deepEqual(narrow, Array(4).fill([96, 96]), 'oversized items and unbroken text stay inside a narrow parent');
      });
    } finally {
      await rm(dir, {recursive: true, force: true});
    }
  });
