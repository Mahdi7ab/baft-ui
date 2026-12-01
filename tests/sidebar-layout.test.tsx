import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {browser, withChromiumBrowser} from './helpers/reference-browser';

const css = ['tokens', 'layout'].map(name => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8')).join('\n');

test('sidebar layout follows available width, direction, instance settings and hidden attributes',
  {skip: !browser && 'Set CHROME_BIN to run'}, () => withChromiumBrowser(async ({send, evaluate}) => {
    await send('Emulation.setDeviceMetricsOverride', {width: 1024, height: 768, deviceScaleFactor: 1, mobile: false});
    const word = 'SKU'.repeat(100);
    const fixture = `<style>${css}\nbody { margin: 0; --ui-space-4: 16px; }</style>
      <section id="host"><div class="bf-sidebar-layout" id="layout">
        <aside id="side">${word}</aside><main id="content">${word}</main>
      </div></section>`;
    await evaluate(`document.body.innerHTML = ${JSON.stringify(fixture)}`);
    for (const dir of ['ltr', 'rtl']) {
      await evaluate(`document.documentElement.dir = '${dir}'`);
      for (const [width, size, gap, expectedSide, expectedGap, stacked] of [
        [800, '', '', 224, 16, false], [320, '', '', 320, 16, true],
        [320, '7rem', '8px', 112, 8, false], [320, '32rem', '24px', 320, 24, true],
      ] as const) {
        const box = await evaluate(`(() => {
          const layout = document.getElementById('layout');
          layout.parentElement.style.inlineSize = '${width}px';
          layout.style.setProperty('--bf-sidebar-size', '${size}');
          layout.style.setProperty('--bf-layout-gap', '${gap}');
          const [side, main] = [...layout.children].map(el => el.getBoundingClientRect());
          const bounds = layout.getBoundingClientRect();
          return {side: side.width, main: main.width, top: side.top === main.top,
            gap: side.top === main.top ? (${dir === 'ltr' ? 'main.left - side.right' : 'side.left - main.right'}) : main.top - side.bottom,
            start: ${dir === 'ltr' ? 'side.left === bounds.left' : 'side.right === bounds.right'},
            overflow: [layout, ...layout.children].some(el => el.scrollWidth > el.clientWidth)};
        })()`);
        assert.deepEqual(box, {side: expectedSide, main: stacked ? width : width - expectedSide - expectedGap,
          top: !stacked, gap: expectedGap, start: true, overflow: false}, `${dir} at ${width}px, size ${size || 'default'}`);
      }
    }

    for (const [hidden, other] of [['side', 'content'], ['content', 'side']]) {
      const widths = await evaluate(`(() => {
        const el = document.getElementById('${hidden}'); el.hidden = true;
        const result = [el.getBoundingClientRect().width, document.getElementById('${other}').getBoundingClientRect().width];
        el.hidden = false; return result;
      })()`);
      assert.deepEqual(widths, [0, 320]);
    }
    assert.equal(await evaluate(`document.getElementById('layout').hidden = true;
      document.getElementById('layout').getClientRects().length`), 0);
  }));
