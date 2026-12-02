import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const css = readFileSync(new URL('../styles/layout.css', import.meta.url), 'utf8');
const options = {skip: !browser && 'Set CHROME_BIN to run'};

test('switcher changes all three items together at its container threshold in either direction', options,
  () => withChromiumBrowser(async ({send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 1024, height: 768, deviceScaleFactor: 1, mobile: false});
    const fixture = `<style>${css}\nhtml { font-size: 16px; } body { --ui-space-4: 16px; }</style>
      <main id="host"><div class="bf-switcher"><div>${'SKU'.repeat(100)}</div><div>B</div><div>Third</div></div></main>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    for (const dir of ['ltr', 'rtl']) {
      for (const [width, threshold, row] of [
        [575, '', false], [575.984375, '', false], [576, '', true], [577, '', true], // include subpixel widths near 36rem
        [575, '30rem', true], [577, '42rem', false],
      ] as const) {
        const label = `${dir}, ${width}px container, ${threshold || 'default'} threshold`;
        const box = await evaluate(`(() => {
          const host = document.querySelector('#host'), layout = host.firstElementChild;
          host.dir = '${dir}'; host.style.inlineSize = '${width}px';
          layout.style.setProperty('--bf-switch-at', '${threshold}');
          const items = [...layout.children], rect = layout.getBoundingClientRect();
          const range = document.createRange(); range.selectNodeContents(items[0]);
          return {left: rect.left, right: rect.right, items: items.map(el => el.getBoundingClientRect().toJSON()),
            lines: range.getClientRects().length, overflow: [layout, ...items].some(el => el.scrollWidth > el.clientWidth)};
        })()`);
        const [a, b, c] = box.items;
        if (row) {
          assert.deepEqual([b.top, c.top], [a.top, a.top], label);
          const [left, middle, right] = dir === 'ltr' ? [a, b, c] : [c, b, a];
          assert.ok(left.right <= middle.left && middle.right <= right.left, label);
          assert.equal(left.left, box.left, label);
          assert.equal(right.right, box.right, label);
          assert.ok(Math.max(a.width, b.width, c.width) - Math.min(a.width, b.width, c.width) < 0.1, label);
        } else {
          assert.ok(a.bottom <= b.top && b.bottom <= c.top, label);
          assert.deepEqual([a.width, b.width, c.width], [width, width, width], label);
        }
        assert.ok(box.lines > 1, `long word wraps: ${label}`);
        assert.equal(box.overflow, false, `no horizontal overflow: ${label}`);
      }
    }
  }));

test('layout primitives preserve native hidden and hidden-until-found rendering', options,
  () => withChromiumBrowser(async ({evaluate}) => {
    const classes = ['bf-stack', 'bf-cluster', 'bf-auto-grid', 'bf-switcher', 'bf-sidebar-layout'];
    const fixture = `<style>${css}</style>` + ['', ...classes].map(name =>
      `<div class="${name}" hidden>Hidden</div><div class="${name}" hidden="until-found">Find me</div>`).join('');
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    const [native, ...layouts] = await evaluate(`[...document.querySelectorAll('div[hidden]:not([hidden=until-found])')].map(el => {
      const untilFound = el.nextElementSibling, style = getComputedStyle(untilFound);
      return {hiddenBoxes: el.getClientRects().length, untilFound: [style.display, style.contentVisibility, untilFound.getClientRects().length]};
    })`);
    for (const [i, layout] of layouts.entries()) {
      assert.equal(layout.hiddenBoxes, 0, `${classes[i]}[hidden] must not generate a box`);
      assert.deepEqual(layout.untilFound, native.untilFound, `${classes[i]}[hidden=until-found] must match a native div`);
    }
  }));
